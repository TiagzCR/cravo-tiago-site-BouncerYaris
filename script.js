
const yaris = document.getElementById("yaris");
const button = document.getElementById("cookieButton");

let enCours = false;
let terminee = false;

// DURÉES DES ANIMATIONS
const dureeCookie = 1500;
const dureeExplosion = 2500;

function evolution() {

    // SI LA TRANSFORMATION EST TERMINÉE
    // ON REVIENT À LA YARIS GRISE

    if (terminee) {

        yaris.classList.remove("grande");
        yaris.classList.remove("arret");

        yaris.src = "yaris_grise.gif";

        button.textContent = "🍪 Donner un cookie";

        terminee = false;

        return;
    }

    // EMPÊCHER LES CLICS MULTIPLES

    if (enCours) return;

    enCours = true;
    button.disabled = true;

    yaris.classList.add("arret");

    // ÉTAPE 1 : ELLE MANGE LE COOKIE

    yaris.src = "yaris_cookie.gif";

    // ÉTAPE 2 : ELLE RECOMMENCE À MANGER

    setTimeout(() => {

        yaris.src = "yaris_cookie.gif?replay=" + Date.now();

    }, dureeCookie);

    // ÉTAPE 3 : EXPLOSION ET TRANSFORMATION

    setTimeout(() => {

        yaris.src = "yaris_cross_evolution.gif";

        yaris.classList.add("grande");

    }, dureeCookie * 2);

    // ÉTAPE 4 : AFFICHER LA YARIS CROSS FINALE

    setTimeout(() => {

        yaris.src = "yaris_cross.png";

        button.disabled = false;
        button.textContent = "🔄 Recommencer";

        enCours = false;
        terminee = true;

        // La Cross peut rebondir à nouveau
        yaris.classList.remove("arret");

    }, dureeCookie * 2 + dureeExplosion);

}

// CLIC SUR LE BOUTON

button.addEventListener("click", evolution);
