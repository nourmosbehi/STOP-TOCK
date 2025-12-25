// ÉLÉMENTS DU DOM
const chronometre = document.getElementById('chronometre');
const boutonAction = document.getElementById('boutonAction');
const messagePrincipal = document.getElementById('messagePrincipal');
const score = document.getElementById('score');
const messageResultat = document.getElementById('messageResultat');
const tentatives = document.getElementById('tentatives');
const meilleurScore = document.getElementById('meilleurScore');
const boutonCreateur = document.getElementById('boutonCreateur');
const modalOverlay = document.getElementById('modalOverlay');
const btnFermer = document.getElementById('btnFermer');


let tempsDebut = 0;
let intervalleChrono = null;
let enCours = false;
let tempsActuel = 0;
let nombreTentatives = 0;
let scoreRecord = Infinity;


function formaterTemps(secondes) {
    return secondes.toFixed(2);
}


function demarrerChrono() {
    if (enCours) return;
    
    enCours = true;
    tempsDebut = Date.now();
    boutonAction.textContent = "ARRÊTER !";
    messagePrincipal.textContent = "Attendez 10 secondes, puis cliquez !";
    messagePrincipal.style.color = "#60a5fa";
    
    intervalleChrono = setInterval(() => {
        tempsActuel = (Date.now() - tempsDebut) / 1000;
        chronometre.textContent = formaterTemps(tempsActuel);
        
        if (tempsActuel >= 9.5 && tempsActuel <= 10.5) {
            const intensite = Math.min(1, Math.abs(10 - tempsActuel) * 2);
            const rouge = Math.floor(255 * intensite);
            const vert = Math.floor(255 * (1 - intensite));
            chronometre.style.color = `rgb(${rouge}, ${vert}, 240)`;
            
            if (tempsActuel >= 9.8 && tempsActuel <= 10.2) {
                const pulsation = 1 + 0.1 * Math.sin(Date.now() / 50);
                chronometre.style.transform = `scale(${pulsation})`;
            }
        } else {
            chronometre.style.color = "#60a5fa";
            chronometre.style.transform = "scale(1)";
        }
    }, 10);
}

// ARRÊTER LE CHRONOMÈTRE
function arreterChrono() {
    if (!enCours) return;
    
    clearInterval(intervalleChrono);
    enCours = false;
    nombreTentatives++;
    
    const difference = Math.abs(10 - tempsActuel);
    const scoreJeu = difference;
    
    score.textContent = formaterTemps(scoreJeu);
    tentatives.textContent = nombreTentatives;
    
    let message = "";
    let couleur = "#fbbf24";
    
    if (scoreJeu === 0) {
        message = "PARFAIT ! Exactement 10.00 ! 🎯";
        couleur = "#4ade80";
    } else if (scoreJeu < 0.05) {
        message = "EXCEPTIONNEL ! Très précis ! ⭐";
        couleur = "#4ade80";
    } else if (scoreJeu < 0.1) {
        message = "EXCELLENT ! Super timing ! 🏆";
        couleur = "#60a5fa";
    } else if (scoreJeu < 0.2) {
        message = "BIEN JOUÉ ! Bonne précision ! 👍";
        couleur = "#38bdf8";
    } else if (scoreJeu < 0.5) {
        message = "PAS MAL ! Essayez de faire mieux !";
    } else if (scoreJeu < 1) {
        message = "CONTINUEZ ! Vous pouvez faire mieux !";
        couleur = "#f472b6";
    } else {
        message = "TROP LOIN ! Réessayez !";
        couleur = "#f472b6";
    }
    
    messageResultat.textContent = message;
    messageResultat.style.color = couleur;
    
    if (scoreJeu < scoreRecord) {
        scoreRecord = scoreJeu;
        meilleurScore.textContent = formaterTemps(scoreRecord);
        if (scoreJeu < 0.1) {
            messagePrincipal.textContent = "NOUVEAU RECORD ! 🎉";
        } else {
            messagePrincipal.textContent = "Nouveau meilleur score !";
        }
        messagePrincipal.style.color = "#fbbf24";
    } else {
        const direction = tempsActuel < 10 ? 'tôt' : 'tard';
        messagePrincipal.textContent = `Vous avez arrêté ${formaterTemps(difference)} secondes trop ${direction}`;
        messagePrincipal.style.color = couleur;
    }
    
    boutonAction.textContent = "REJOUER";
    
    if (scoreJeu < 0.1) {
        chronometre.style.color = "#fbbf24";
        chronometre.style.textShadow = "0 0 40px #fbbf24";
        setTimeout(() => {
            chronometre.style.textShadow = "0 0 30px rgba(96, 165, 250, 0.5)";
        }, 1200);
    }
}


function ouvrirModal() {
    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function fermerModal() {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = 'auto';
}


boutonAction.addEventListener('click', function() {
    if (!enCours) {
        chronometre.style.color = "#60a5fa";
        chronometre.style.transform = "scale(1)";
        chronometre.textContent = "0.00";
        messageResultat.textContent = "En attente de votre clic...";
        messageResultat.style.color = "#fff";
        demarrerChrono();
    } else {
        arreterChrono();
    }
});

boutonCreateur.addEventListener('click', ouvrirModal);
btnFermer.addEventListener('click', fermerModal);

modalOverlay.addEventListener('click', function(e) {
    if (e.target === modalOverlay) {
        fermerModal();
    }
});


document.addEventListener('keydown', function(event) {
    if (event.code === 'Space') {
        event.preventDefault();
        boutonAction.click();
        boutonAction.style.transform = 'scale(0.95)';
        setTimeout(() => {
            boutonAction.style.transform = '';
        }, 150);
    }
    
    if (event.code === 'Escape') {
        fermerModal();
    }
});


modalOverlay.addEventListener('wheel', function(e) {
    if (modalOverlay.classList.contains('active')) {
        e.stopPropagation();
    }
}, { passive: false });


console.log("StopTock chargé avec succès !");

const btnReveler = document.getElementById('btnReveler');
const numeroTelephone = document.getElementById('numeroTelephone');

