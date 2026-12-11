// Llista de videojocs de GameZone

const jocs = [
    {
        nom: "Aventures a la muntanya",
        categoria: "aventura",
        tipus: "Aventura",
        dibuix: "🏔️",
        descripcio: "Explora nous llocs i supera diferents reptes.",
        preu: 24.99
    },
    {
        nom: "Carreres al límit",
        categoria: "esports",
        tipus: "Esports",
        dibuix: "🏎️",
        descripcio: "Participa en carreres i intenta arribar el primer.",
        preu: 39.99
    },
    {
        nom: "Defensa galàctica",
        categoria: "accio",
        tipus: "Acció",
        dibuix: "🚀",
        descripcio: "Protegeix la galàxia d'una invasió espacial.",
        preu: 29.99
    },
    {
        nom: "El regne perdut",
        categoria: "aventura",
        tipus: "Aventura",
        dibuix: "🏰",
        descripcio: "Descobreix els secrets d'un regne desconegut.",
        preu: 34.99
    },
    {
        nom: "Imperi antic",
        categoria: "estrategia",
        tipus: "Estratègia",
        dibuix: "🏛️",
        descripcio: "Construeix un imperi i administra els teus recursos.",
        preu: 19.99
    },
    {
        nom: "Campions del futbol",
        categoria: "esports",
        tipus: "Esports",
        dibuix: "⚽",
        descripcio: "Forma el teu equip i competeix per la victòria.",
        preu: 44.99
    },
    {
        nom: "Ciutat en perill",
        categoria: "accio",
        tipus: "Acció",
        dibuix: "💥",
        descripcio: "Completa missions i protegeix la ciutat.",
        preu: 27.99
    },
    {
        nom: "Granja tranquil·la",
        categoria: "estrategia",
        tipus: "Estratègia",
        dibuix: "🌾",
        descripcio: "Organitza una granja i fes créixer el teu negoci.",
        preu: 14.99
    }
];


// Elements de la pàgina

const buscador = document.getElementById("buscador");
const llistaJocs = document.getElementById("llista-jocs");
const recompteJocs = document.getElementById("recompte-jocs");
const senseResultats = document.getElementById("sense-resultats");
const filtres = document.querySelectorAll(".filtre");

let categoriaActual = "tots";


// Mostrar els videojocs segons la cerca i la categoria

function mostrarJocs() {
    const text = buscador.value.trim().toLowerCase();

    const jocsFiltrats = jocs.filter(function(joc) {
        const coincideixNom = joc.nom.toLowerCase().includes(text);
        const coincideixCategoria =
            categoriaActual === "tots" ||
            joc.categoria === categoriaActual;

        return coincideixNom && coincideixCategoria;
    });

    llistaJocs.innerHTML = "";

    jocsFiltrats.forEach(function(joc) {
        const targeta = document.createElement("article");
        targeta.className = "targeta-joc";

        targeta.innerHTML = `
            <div class="imatge-joc">${joc.dibuix}</div>

            <div class="informacio-joc">
                <h3>${joc.nom}</h3>
                <p class="categoria-joc">${joc.tipus}</p>
                <p class="descripcio-joc">${joc.descripcio}</p>
                <p class="preu-joc">${joc.preu.toFixed(2).replace(".", ",")} €</p>
            </div>
        `;

        llistaJocs.appendChild(targeta);
    });

    recompteJocs.textContent =
        jocsFiltrats.length + " videojocs";

    senseResultats.hidden = jocsFiltrats.length > 0;
}


// Buscar videojocs

buscador.addEventListener("input", mostrarJocs);


// Filtrar per categoria

filtres.forEach(function(boto) {
    boto.addEventListener("click", function() {

        categoriaActual = boto.dataset.categoria;

        filtres.forEach(function(filtre) {
            filtre.classList.remove("actiu");
        });

        boto.classList.add("actiu");

        mostrarJocs();
    });
});


// Mostrar tots els videojocs en obrir la pàgina

mostrarJocs();
