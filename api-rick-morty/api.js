const BASE_URL = 'https://rickandmortyapi.com/api/character';
let allCharacters = [];

// Elementos del DOM
const container = document.getElementById('container');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');

// Eventos
searchBtn.addEventListener('click', performSearch);
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        performSearch();
    }
});

// Función principal para obtener personajes
async function fetchCharacters(name = '') {
    try {
        container.innerHTML = '<div class="loading">Cargando personajes...</div>';
        
        let url = BASE_URL;
        if (name.trim()) {
            url += `?name=${encodeURIComponent(name)}`;
        }

        const response = await fetch(url);
        
        if (!response.ok) {
            throw new Error('No se encontraron personajes');
        }

        const data = await response.json();
        allCharacters = data.results || [];
        renderCharacters(allCharacters);
    } catch (error) {
        container.innerHTML = `<div class="no-results">No se encontraron personajes. ${error.message}</div>`;
        console.error('Error:', error);
    }
}

// Función para renderizar personajes
function renderCharacters(characters) {
    if (characters.length === 0) {
        container.innerHTML = '<div class="no-results">No hay personajes que coincidan con tu búsqueda</div>';
        return;
    }

    container.innerHTML = characters.map(character => createCard(character)).join('');
}

// Función para crear tarjeta de personaje
function createCard(character) {
    const statusClass = getStatusClass(character.status);
    const statusColor = getStatusColor(character.status);

    return `
        <div class="card">
            <img src="${character.image}" alt="${character.name}" loading="lazy">
            <div class="card-info">
                <div class="card-name">${character.name}</div>
                <div class="card-status">
                    <span class="status-badge status-${statusColor}"></span>
                    <span>${character.status}</span>
                </div>
                <div class="card-species">
                    <span class="card-label">Especie:</span> ${character.species}
                </div>
                <div class="card-location">
                    <span class="card-label">Ubicación:</span> ${character.location.name}
                </div>
            </div>
        </div>
    `;
}

// Función para obtener clase de estado
function getStatusClass(status) {
    return status.toLowerCase();
}

// Función para obtener color de estado
function getStatusColor(status) {
    switch (status.toLowerCase()) {
        case 'alive':
            return 'alive';
        case 'dead':
            return 'dead';
        default:
            return 'unknown';
    }
}

// Función de búsqueda
function performSearch() {
    const searchTerm = searchInput.value.trim();
    fetchCharacters(searchTerm);
}

// Cargar personajes al iniciar la página
window.addEventListener('load', () => {
    fetchCharacters();
});
