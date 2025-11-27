// Ejercicio: Consumo de APIs con Fetch 
// Objetivo: buscar un Pokemon con PokeAPI y mostrar sus datos en una tarjeta

function obtenerPokemonApi(nombrePokemon) {
    const container = document.getElementById('resultado');
    
    // Mostrar estado de carga
    container.innerHTML = '<p class="loading">Buscando Pokémon...</p>';
    
    fetch(`https://pokeapi.co/api/v2/pokemon/${nombrePokemon.toLowerCase()}`)
        .then(response => { 
            if (!response.ok) {
                throw new Error('Pokémon no encontrado');
            }
            return response.json();
        })
        .then(data => {
            mostrarPokemon(data);
            console.log(data);
        })
        .catch(error => {
            container.innerHTML = `<p class="error">Error: ${error.message}</p>`;
            console.error('Error:', error.message);
        });
}

function mostrarPokemon(pokemon) {
    const container = document.getElementById('resultado');
    const tipos = pokemon.types.map(type => type.type.name).join(', ');
    const altura = (pokemon.height / 10).toFixed(1);
    const peso = (pokemon.weight / 10).toFixed(1);
    
    const html = `
        <div class="pokemon-card">
            <h2>${pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}</h2>
            <img src="${pokemon.sprites.other['official-artwork'].front_default}" alt="${pokemon.name}">
            <div class="pokemon-info">
                <p><strong>ID:</strong> #${pokemon.id}</p>
                <p><strong>Tipos:</strong> ${tipos}</p>
                <p><strong>Altura:</strong> ${altura} m</p>
                <p><strong>Peso:</strong> ${peso} kg</p>
                <p><strong>Experiencia Base:</strong> ${pokemon.base_experience}</p>
                <div class="stats">
                    <h3>Estadísticas:</h3>
                    ${pokemon.stats.map(stat => `
                        <div class="stat">
                            <span class="stat-name">${stat.stat.name}:</span>
                            <div class="stat-bar">
                                <div class="stat-value" style="width: ${(stat.base_stat / 150) * 100}%">${stat.base_stat}</div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>
    `;
    
    container.innerHTML = html;
}

// Event listener para el botón de búsqueda
document.addEventListener('DOMContentLoaded', function() {
    const btnBuscar = document.getElementById('buscar');
    const inputPokemon = document.getElementById('pokemon');
    
    if (btnBuscar) {
        btnBuscar.addEventListener('click', function() {
            const nombre = inputPokemon.value.trim();
            if (nombre) {
                obtenerPokemonApi(nombre);
            } else {
                document.getElementById('resultado').innerHTML = '<p class="error">Por favor, ingresa un nombre de Pokémon</p>';
            }
        });
    }
    
    // Buscar al presionar Enter
    if (inputPokemon) {
        inputPokemon.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                btnBuscar.click();
            }
        });
    }
});