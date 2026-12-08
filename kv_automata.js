// Kezdő egyenleg
let egyenleg = 1000;
let ar = 0;

// HTML elemek
const italMezo = document.getElementById("kivalasztott-ital");
const meretMezo = document.getElementById("kivalasztott-meret");
const arMezo = document.getElementById("ar");
const egyenlegMezo = document.getElementById("egyenleg");
const uzenet = document.getElementById("uzenet");

// Ár kiszámítása
function frissites() {
    let ital = document.querySelector('input[name="italKod"]:checked');
    let meret = document.querySelector('input[name="meret"]:checked');

    let italAr = 0;
    let meretAr = 0;

    // Ital kiválasztása
    if (ital == null) {
        italMezo.textContent = "—";
    } else {
        switch (ital.value) {
            case "K1":
                italMezo.textContent = "Espresso";
                italAr = 450;
                break;

            case "K2":
                italMezo.textContent = "Cappuccino";
                italAr = 650;
                break;

            case "T1":
                italMezo.textContent = "Zöld tea";
                italAr = 400;
                break;
        }
    }

    // Méret kiválasztása
    if (meret == null) {
        meretMezo.textContent = "—";
    } else {
        switch (meret.value) {
            case "S":
                meretMezo.textContent = "Kicsi (S)";
                meretAr = 0;
                break;

            case "M":
                meretMezo.textContent = "Közepes (M)";
                meretAr = 150;
                break;

            case "L":
                meretMezo.textContent = "Nagy (L)";
                meretAr = 300;
                break;
        }
    }

    // Végösszeg
    if (ital == null || meret == null) {
        ar = 0;
        arMezo.textContent = "0 Ft";
        uzenet.textContent = "Válassz italt és méretet!";
    } else {
        ar = italAr + meretAr;
        arMezo.textContent = ar + " Ft";
        uzenet.textContent = "Fizetésre kész.";
    }
}

// Választók működése
let valasztok = document.querySelectorAll(
    'input[name="italKod"], input[name="meret"]'
);

for (let i = 0; i < valasztok.length; i++) {
    valasztok[i].addEventListener("change", frissites);
}

// Fizetés gomb
document.getElementById("fizetes").addEventListener("click", function() {

    frissites();

    let ital = document.querySelector('input[name="italKod"]:checked');
    let meret = document.querySelector('input[name="meret"]:checked');

    if (ital == null || meret == null) {
        uzenet.textContent = "Először válassz italt és méretet!";
    }

    else if (egyenleg >= ar) {
        egyenleg = egyenleg - ar;

        egyenlegMezo.textContent = egyenleg + " Ft";

        uzenet.textContent = "Sikeres fizetés! Jó kávézást!";
    }

    else {
        uzenet.textContent = "Nincs elég pénz az egyenlegeden!";
    }
});