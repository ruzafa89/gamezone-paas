// Videojocs inclosos en el catàleg

const jocs = [
    {
        nom: "Minecraft",
        categoria: "aventura",
        tipus: "Aventura",
        portada: "MC",
        descripcio: "Explora, construeix i crea el teu propi món.",
        preu: 19.99
    },
    {
        nom: "Fortnite",
        categoria: "accio",
        tipus: "Acció",
        portada: "FN",
        descripcio: "Competeix contra altres jugadors i intenta ser l'últim.",
        preu: 0.00
    },
    {
        nom: "Rocket League",
        categoria: "esports",
        tipus: "Esports",
        portada: "RL",
        descripcio: "Partides de futbol amb cotxes i molta velocitat.",
        preu: 0.00
    },
    {
        nom: "Forza Horizon 5",
        categoria: "esports",
        tipus: "Carreres",
        portada: "FH5",
        descripcio: "Condueix diferents cotxes i participa en carreres.",
        preu: 29.99
    },
    {
        nom: "Stardew Valley",
        categoria: "estrategia",
        tipus: "Simulació",
        portada: "SV",
        descripcio: "Cuida la teua granja i descobreix la vida del poble.",
        preu: 13.99
    },
    {
        nom: "Hades",
        categoria: "accio",
        tipus: "Acció",
        portada: "H",
        descripcio: "Enfronta't a diferents enemics en el món dels déus.",
        preu: 24.99
    },
    {
        nom: "Civilization VI",
        categoria: "estrategia",
        tipus: "Estratègia",
        portada: "CIV VI",
        descripcio: "Construeix una civilització i fes-la créixer.",
        preu: 29.99
    },
    {
        nom: "The Legend of Zelda: Breath of the Wild",
        categoria: "aventura",
        tipus: "Aventura",
        portada: "ZELDA",
        descripcio: "Explora un món obert ple de llocs per descobrir.",
        preu: 49.99
    }
];


// Elements de la pàgina

const buscador = document.getElementById("buscador");
const llistaJocs = document.getElementById("llista-jocs");
const recompteJocs = document.getElementById("recompte-jocs");
const senseResultats = document.getElementById("sense-resultats");
const filtres = document.querySelectorAll(".filtre");

let categoriaActual = "tots";


// Mostrar els videojocs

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
            <div class="imatge-joc">${joc.portada}</div>

            <div class="informacio-joc">
                <h3>${joc.nom}</h3>
                <p class="categoria-joc">${joc.tipus}</p>
                <p class="descripcio-joc">${joc.descripcio}</p>
                <p class="preu-joc">
                    Preu orientatiu: ${joc.preu.toFixed(2).replace(".", ",")} €
                </p>
            </div>
        `;

        llistaJocs.appendChild(targeta);
    });

    recompteJocs.textContent = jocsFiltrats.length + " videojocs";

    senseResultats.hidden = jocsFiltrats.length > 0;
}


// Buscar per nom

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


// Mostrar tots els jocs en obrir la pàgina

mostrarJocs();
