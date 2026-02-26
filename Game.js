let animauxImages = document.querySelectorAll(".section img");
let motCorrecte = document.querySelector("span");
let container = document.querySelector(".section");

let animaux = [
  "le chat",
  "le lion",
  "la souris",
  "l'éléphant",
  "le poisson",
  "le chien",
  "le serpent",
  "la tortue",
  "l'aigle",
];
function parler(texte) {
  let voix = new SpeechSynthesisUtterance(texte); 
  voix.lang = "fr-FR"; 
  voix.rate = 0.8; 
  speechSynthesis.speak(voix); 
}

function nouveauTour() {
  let chiffreAleatoire = Math.floor(Math.random() * animaux.length);
  motCorrecte.textContent = animaux[chiffreAleatoire];

  parler("clique sur " + motCorrecte.textContent);
}

animauxImages.forEach((animal) => {
  animal.addEventListener("click", () => {
    if (animal.alt === motCorrecte.textContent) {
      parler("Bravo ! MAINTENANT");
      animal.style.display = "none";
      animaux = animaux.filter((a) => a !== animal.alt);

      if (animaux.length === 0) {
        parler("Jeu terminé !");
        return;
      }

      setTimeout(nouveauTour, 1000);
    } else {
      parler("Essaie encore !");
      let container = document.querySelector(".menu-container");
      let elements = Array.from(container.children);

      elements.sort(() => Math.random() - 0.5);

      elements.forEach((element) => {
        container.appendChild(element);
      });
    }
  });
});

nouveauTour();
