let movies = JSON.parse(localStorage.getItem('muvi_data')) || [];

let selectedRating = 0;

let editIndex = null;

let indexToDelete = null;

let localImageData = ""; 

const inputSection = document.getElementById('inputSection');

const modalTitle = document.getElementById('modalTitle');

const viewSection = document.getElementById('viewSection');

const deleteModal = document.getElementById('deleteModal');

const moviesGrid = document.getElementById('moviesGrid');

const stars = document.querySelectorAll('.star');

const btnAdd = document.getElementById('addMovie');

function showToast(message) {

    const toast = document.createElement('div');

    toast.className = 'toast';

    toast.innerText = message;

    document.getElementById('toastContainer').appendChild(toast);

    setTimeout(() => toast.remove(), 2500);

}

window.addEventListener('keydown', (e) => {

    if (e.key === "Escape") closeAllModals();

});



document.querySelectorAll('.modal-overlay').forEach(overlay => {

    overlay.addEventListener('click', (e) => {

        if (e.target === overlay) closeAllModals();

    });

});

document.getElementById('moviePosterFile').addEventListener('change', function(e) {

    const file = e.target.files[0];

    if (file) {

        document.getElementById('fileName').innerText = "PROCESANDO...";

        const reader = new FileReader();

        reader.onload = (event) => { 

            localImageData = event.target.result; 

            document.getElementById('fileName').innerText = "IMAGEN LISTA ✅";

            document.getElementById('moviePosterUrl').value = "";

        };

        reader.readAsDataURL(file);

    }

});

function openModal(modal) {

    modal.classList.remove('hidden');

    document.body.classList.add('modal-open');

}

function closeAllModals() {

    [inputSection, viewSection, deleteModal].forEach(m => m.classList.add('hidden'));

    document.body.classList.remove('modal-open');

    resetForm();

}

document.getElementById('toggleFormBtn').addEventListener('click', () => {

    editIndex = null;

    resetForm();

    modalTitle.innerText = "NUEVA PELÍCULA";

    openModal(inputSection);

});

document.getElementById('cancel').onclick = closeAllModals;

document.getElementById('closeView').onclick = closeAllModals;

document.getElementById('cancelDelete').onclick = closeAllModals;

stars.forEach(star => {

    star.addEventListener('click', () => {

        selectedRating = parseInt(star.getAttribute('data-value'));

        updateStars(selectedRating);

    });

});

function updateStars(rating) {

    stars.forEach(star => {

        star.classList.toggle('active', parseInt(star.getAttribute('data-value')) <= rating);

    });

}

btnAdd.addEventListener('click', () => {

    const title = document.getElementById('movieTitle').value;

    const quote = document.getElementById('movieQuote').value;

    const year = document.getElementById('movieYear').value;

    const director = document.getElementById('movieDirector').value;

    const urlPoster = document.getElementById('moviePosterUrl').value;

    if (title.trim() && selectedRating > 0) {

        let finalPoster = "";

        if (editIndex !== null) {

            finalPoster = localImageData || urlPoster || movies[editIndex].poster;

        } else {

            finalPoster = localImageData || urlPoster || "";

        }

        const movieData = { 

            titulo: title, quote: quote, 

            year: year, director: director, 

            poster: finalPoster, puntuacion: selectedRating 

        };

        if (editIndex !== null) movies[editIndex] = movieData;

        else movies.unshift(movieData);

        localStorage.setItem('muvi_data', JSON.stringify(movies));

        renderMovies();

        closeAllModals();

    } else {

        showToast("TÍTULO Y CALIFICACIÓN REQUERIDOS");

    }

});

function renderMovies() {

    moviesGrid.innerHTML = '';

    movies.forEach((m, i) => {

        const div = document.createElement('div');

        div.className = 'movie-card';

        let img = m.poster ? `<img src="${m.poster}">` : `<i class="fa-solid fa-film fa-3x" style="color:#888"></i>`;

        let quoteHtml = m.quote ? `<p>"${m.quote}"</p>` : '';

        let yearHtml = m.year ? `<span class="card-year">${m.year}</span>` : '';

        div.innerHTML = `

            <div class="card-controls">

                <button class="edit-btn" onclick="openEditFormFromCard(${i}); event.stopPropagation();"><i class="fa-solid fa-pen"></i></button>

                <button class="delete-btn" onclick="confirmDeleteMovie(${i}); event.stopPropagation();">X</button>

            </div>

            <div class="card-image">${img}</div>

            <div class="card-body">

                <h3>${m.titulo}</h3>

                ${quoteHtml}

                <div style="color:#ffcc00">${'★'.repeat(m.puntuacion)}</div>

            </div>

            ${yearHtml}`;

        div.onclick = () => showDetail(i);

        moviesGrid.appendChild(div);

    });

    document.getElementById('movieCount').innerText = `${movies.length} Películas`;

    document.getElementById('emptyMessage').classList.toggle('hidden', movies.length > 0);

}

function showDetail(index) {

    const m = movies[index];

    document.getElementById('detailTitle').innerText = m.titulo;

    document.getElementById('detailQuote').innerText = m.quote ? `"${m.quote}"` : '';

    document.getElementById('detailStars').innerText = '★'.repeat(m.puntuacion);

    document.getElementById('detailYear').innerText = m.year ? `Año: ${m.year}` : '';

    document.getElementById('detailDirector').innerText = m.director ? `Dir: ${m.director}` : '';

    const posterDiv = document.getElementById('detailPoster');

    posterDiv.innerHTML = m.poster ? `<img src="${m.poster}">` : `<div style="height:100%; display:flex; align-items:center; justify-content:center; color:#888;"><i class="fa-solid fa-film fa-4x"></i></div>`;

    document.getElementById('editFromView').onclick = () => {

        viewSection.classList.add('hidden');

        openEditForm(index);

    };

    openModal(viewSection);

}

function openEditFormFromCard(index) {

    editIndex = index;

    modalTitle.innerText = "EDITAR INFORMACIÓN";

    fillForm(movies[index]);

    btnAdd.innerText = "ACTUALIZAR OBRA";

    openModal(inputSection);

}

function openEditForm(index) {

    editIndex = index;

    modalTitle.innerText = "EDITAR INFORMACIÓN";

    fillForm(movies[index]);

    btnAdd.innerText = "ACTUALIZAR OBRA";

    openModal(inputSection);

}

function fillForm(m) {

    document.getElementById('movieTitle').value = m.titulo;

    document.getElementById('movieQuote').value = m.quote || '';

    document.getElementById('movieYear').value = m.year || '';

    document.getElementById('movieDirector').value = m.director || '';

    selectedRating = m.puntuacion;

    updateStars(selectedRating);

}

function confirmDeleteMovie(index) {

    indexToDelete = index;

    openModal(deleteModal);

}

document.getElementById('confirmDelete').onclick = () => {

    movies.splice(indexToDelete, 1);

    localStorage.setItem('muvi_data', JSON.stringify(movies));

    renderMovies();

    closeAllModals();

};

function resetForm() {

    document.getElementById('movieTitle').value = '';

    document.getElementById('movieQuote').value = '';

    document.getElementById('movieYear').value = '';

    document.getElementById('movieDirector').value = '';

    document.getElementById('moviePosterUrl').value = '';

    document.getElementById('fileName').innerText = "SUBIR ARCHIVO LOCAL";

    localImageData = "";

    selectedRating = 0;

    updateStars(0);

    btnAdd.innerText = "GUARDAR PELÍCULA";
}

renderMovies();