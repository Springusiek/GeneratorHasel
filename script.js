function generuj() {

    let dlugosc = document.getElementById("dlugosc").value;

    let male = "abcdefghijklmnopqrstuvwxyz";
    let duze = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    let cyfry = "0123456789";
    let znaki = "!@#$%^&*()";

    let wszystkie = "";

    if (document.getElementById("male").checked) wszystkie += male;
    if (document.getElementById("duze").checked) wszystkie += duze;
    if (document.getElementById("cyfry").checked) wszystkie += cyfry;
    if (document.getElementById("znaki").checked) wszystkie += znaki;

    if (wszystkie === "") {
        document.getElementById("wynik").textContent = "Zaznacz coś!";
        return;
    }

    let haslo = "";

    for (let i = 0; i < dlugosc; i++) {
        let los = Math.floor(Math.random() * wszystkie.length);
        haslo += wszystkie[los];
    }

    document.getElementById("wynik").textContent = haslo;
}