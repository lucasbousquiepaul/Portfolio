// Tableau de projets
const projets = [
    {
        nom: 'Star Wars',
        date: `2025`,
        type: 'HTML et CSS',
        image: './image/Star_Wars.png',
    },
    {
        nom: 'Rainbow Photo',
        date: `2025`,
        type: 'HTML et CSS',
        image: './image/Rainbow_Photo.png',
    },
    {
        nom: 'Culture & Co',
        date: `2025`,
        type: 'Design',
        image: './image/Culture_and_Co.png',
    },
    {
        nom: 'Culture & Co',
        date: `2025`,
        type: 'Design',
        image: './image/Culture_and_Co.png',
    },
];

function creationCartes() {
    for (let i=0; i<projets.length; i++) {
    const cartes = document.getElementById("cartes")
    const carte = document.createElement("div");
    carte.classList.add("carte-projet");
    cartes.appendChild(carte);

    const image = document.createElement("img");
    image.src=projets[i].image;
    image.style.width="400px";
    carte.appendChild(image);

    const titre = document.createElement("h3");
    titre.textContent=projets[i].nom;
    carte.appendChild(titre);

    const type = document.createElement("p");  
    type.textContent=projets[i].type;
    carte.appendChild(type);

    const date = document.createElement("p");
    date.textContent=projets[i].date;
    carte.appendChild(date);
}}
console.log(creationCartes());

