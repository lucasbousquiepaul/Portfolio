// Tableau de projets
const projets = [
    {
        nom: 'Star Wars',
        description: `Plongez dans ce site qui retrace l'histoire de la première triologie de Star Wars. `,
        image: './image/Star_Wars.png',
    },
    {
        nom: 'Rainbow Photo',
        description: `Lorem ipsum dolor sit, amet consectetur adipisicing elit. Dolores molestiae incidunt omnis magnam eos saepe nemo?`,
        image: './image/Rainbow_Photo.png',
    },
    {
        nom: 'Culture & Co',
        description: `Lorem ipsum dolor sit, amet consectetur adipisicing elit. Dolores molestiae incidunt omnis magnam eos saepe nemo?`,
        image: './image/Culture_and_Co.png',
    },
];

function creationCartes() {
    for (let i=0; i<projets.length; i++) {
    const cartes = document.getElementById("cartes")
    const carte = document.createElement("div");
    cartes.appendChild(carte);

    const image = document.createElement("img");
    image.src=projets[i].image;
    image.style.width="500px";
    carte.appendChild(image);

    const titre = document.createElement("h3");
    titre.textContent=projets[i].nom;
    carte.appendChild(titre);
    
    const texte = document.createElement("p");
    texte.textContent=projets[i].description;
    carte.appendChild(texte);
}}
console.log(creationCartes(projets));

