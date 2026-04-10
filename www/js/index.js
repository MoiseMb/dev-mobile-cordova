function calculerIMC(){
    var masse = parseFloat(document.getElementById("masse").value);
    var taille = parseFloat(document.getElementById("taille").value);

    if (!masse || !taille || taille <= 0) {
        document.getElementById("resultat").textContent = "Veuillez entrer des valeurs valides.";
        return false;
    }

    var imc = masse / Math.pow(taille, 2);
    var categorie;

    if (imc < 18.5) categorie = "Insuffisance pondérale";
    else if (imc < 25) categorie = "Poids normal";
    else if (imc < 30) categorie = "Surpoids";
    else categorie = "Obésité";

    document.getElementById("resultat").textContent =
        "IMC : " + imc.toFixed(2) + " — " + categorie;

    return false;
}