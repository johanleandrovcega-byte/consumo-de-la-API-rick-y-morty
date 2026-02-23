const API_URL = "https://rickandmortyapi.com/api/character";

document.addEventListener("DOMContentLoaded", () => {
    cargarPersonajes(API_URL);
});

function cargarPersonajes(url) {
    fetch(url)
        .then(response => response.json())
        .then(data => mostrarPersonajes(data.results))
        .catch(error => console.error("Error:", error));
}

function mostrarPersonajes(personajes) {
    const container = document.getElementById("characters");
    container.innerHTML = "";

    personajes.forEach(personaje => {
        const card = document.createElement("div");
        card.classList.add("card");

        let statusClass = "";
        if (personaje.status === "Alive") statusClass = "status-alive";
        else if (personaje.status === "Dead") statusClass = "status-dead";
        else statusClass = "status-unknown";

        card.innerHTML = `
            <img src="${personaje.image}" alt="${personaje.name}">
            <h3>${personaje.name}</h3>
            <p class="${statusClass}">Estado: ${personaje.status}</p>
            <p>Especie: ${personaje.species}</p>
        `;

        container.appendChild(card);
    });
}

function buscarPersonaje() {
    const nombre = document.getElementById("searchInput").value;
    if (nombre.trim() !== "") {
        cargarPersonajes(`${API_URL}/?name=${nombre}`);
    } else {
        cargarPersonajes(API_URL);
    }
}
