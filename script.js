let teteTravis = document.getElementById("teteTravis");
let compteur = document.getElementById("compteur");
let valeurCompteur = parseInt(compteur.innerText);

teteTravis.addEventListener("click", function() {
    valeurCompteur += niveauSouris;
    compteur.innerText = valeurCompteur;

    siAchatCurseurPossible();
    siAchatSourisPossible();

});

/*===== Achat curseur =====*/

let prixCurseur = document.getElementById("prixCurseur");
let prixCurseurValeur = 10
let nombreCurseur = 0;
let achatCurseur = document.getElementById("ajoutCurseur");
let nombreParSeconde = document.getElementById("parSeconde");
let nombreCurseurAffichage = document.getElementById("nombreCurseur");
nombreCurseurAffichage.innerText = nombreCurseur;

achatCurseur.addEventListener("click", function()  {
    if (valeurCompteur >= prixCurseurValeur) {
        valeurCompteur -= prixCurseurValeur;
        compteur.innerText = valeurCompteur;
        prixCurseurValeur = Math.round(prixCurseurValeur * 1.2);
        prixCurseur.innerText = prixCurseurValeur;
        nombreCurseur += 1;
        nombreParSeconde.innerText = "par seconde : " + nombreCurseur;
        nombreCurseurAffichage.innerText = nombreCurseur;
        siAchatCurseurPossible();
        siAchatSourisPossible();

    }
});

function siAchatCurseurPossible() {
    if (valeurCompteur >= prixCurseurValeur) {
        achatCurseur.classList.add("shopDisponible");
        

    } else {
        achatCurseur.classList.remove("shopDisponible");
    }
};

function curseur() {
    valeurCompteur += nombreCurseur;
    compteur.innerText = valeurCompteur;
    siAchatCurseurPossible();
    siAchatSourisPossible();
}

setInterval(curseur, 1000);

/*===== Amélioration clic =====*/

let prixSouris = document.getElementById("prixSouris");
let prixSourisValeur = 10;
let niveauSouris = 1;
let achatSouris = document.getElementById("ameliorationClic");
let nombreParClic = document.getElementById("parClic");
let nombreNiveauSouris = document.getElementById("niveauSouris");
nombreNiveauSouris.innerText = niveauSouris;

achatSouris.addEventListener("click", function()  {
    if (valeurCompteur >= prixSourisValeur) {
        valeurCompteur -= prixSourisValeur;
        compteur.innerText = valeurCompteur;
        prixSourisValeur = Math.round(prixSourisValeur * 1.2);
        prixSouris.innerText = prixSourisValeur;
        niveauSouris += 1;
        nombreParClic.innerText = "par clic : " + niveauSouris;
        nombreNiveauSouris.innerText = niveauSouris;
        siAchatCurseurPossible();
        siAchatSourisPossible();
    }
});


function siAchatSourisPossible() {
    if (valeurCompteur >= prixSourisValeur) {
        ameliorationClic.classList.add("shopDisponible");
        console.log("possible");
        

    } else {
        ameliorationClic.classList.remove("shopDisponible");
    }
};

/*===== tete travis =====*/
const originaltete = "asset/images/Adobe Express - file.png";
const clickedtete = "asset/images/edited-removebg-preview.png";
teteTravis.addEventListener("click", function() {
    teteTravis.src = clickedtete;

    setTimeout(() => {
        teteTravis.src = originaltete;
    }, 200);

});

/*===== Sauvegarde =====*/
let bouttonSauvegarder = document.getElementById("boutton");
bouttonSauvegarder.addEventListener("click", function() {
    localStorage.setItem("valeurCompteur", valeurCompteur);
    localStorage.setItem("prixCurseurValeur", prixCurseurValeur);
    localStorage.setItem("nombreCurseur", nombreCurseur);
    localStorage.setItem("prixSourisValeur", prixSourisValeur);
    localStorage.setItem("niveauSouris", niveauSouris);
    bouttonSauvegarder.classList.add("clicked");
    setTimeout(() => {
        bouttonSauvegarder.classList.remove("clicked");
      }, 100);

    
});
window.onload = function() {
    if (localStorage.getItem("valeurCompteur")) {
        valeurCompteur = parseInt(localStorage.getItem("valeurCompteur"));
        compteur.innerText = valeurCompteur;
    }
    if (localStorage.getItem("prixCurseurValeur")) {
        prixCurseurValeur = parseInt(localStorage.getItem("prixCurseurValeur"));
        prixCurseur.innerText = prixCurseurValeur;
    }
    if (localStorage.getItem("nombreCurseur")) {
        nombreCurseur = parseInt(localStorage.getItem("nombreCurseur"));
        nombreParSeconde.innerText = "par seconde : " + nombreCurseur;
        nombreCurseurAffichage.innerText = nombreCurseur;
    }
    if (localStorage.getItem("prixSourisValeur")) {
        prixSourisValeur = parseInt(localStorage.getItem("prixSourisValeur"));
        prixSouris.innerText = prixSourisValeur;
    }
    if (localStorage.getItem("niveauSouris")) {
        niveauSouris = parseInt(localStorage.getItem("niveauSouris"));
        nombreParClic.innerText = "par clic : " + niveauSouris;
        nombreNiveauSouris.innerText = niveauSouris;
    }
    siAchatCurseurPossible();
    siAchatSourisPossible();
}
