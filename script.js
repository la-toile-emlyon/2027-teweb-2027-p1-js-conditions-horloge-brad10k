// Fonction pour changer le fond d'écran en fonction de l'heure
function changeBackgroundByTime() {
   const currentHour = new Date().getHours(); // Récupère l'heure actuelle (0 - 23)
   const body = document.body;

   // Retirer toutes les classes existantes de body
   body.classList.remove('morning', 'afternoon', 'evening', 'night');

   if (currentHour >= 6 && currentHour < 12) {
      body.classList.add('morning');
   } else if (currentHour >= 12 && currentHour < 18) {
      body.classList.add('afternoon');
   } else if (currentHour >= 18 && currentHour < 21) {
      body.classList.add('evening');
   } else {
      body.classList.add('night');
   }

}


// Fonction pour afficher l'heure actuelle
function updateClock() {
   const clockElement = document.getElementById('clock');
   const currentTime = new Date();
   let hours = currentTime.getHours().toString().padStart(2, '0');
   let minutes = currentTime.getMinutes().toString().padStart(2, '0');
   let seconds = currentTime.getSeconds().toString().padStart(2, '0');

   // Format de l'heure (HH:MM:SS)
   clockElement.textContent = `${hours}:${minutes}:${seconds}`;
}

// Appel de la fonction pour initialiser dès le chargement de la page
changeBackgroundByTime();
updateClock();

// Mettre à jour l'heure chaque seconde
setInterval(() => {
   updateClock();
   changeBackgroundByTime();
}, 1000);

