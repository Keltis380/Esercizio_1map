function analizzaArray() {
    const input = document.getElementById("inputNumeri").value;
    const numeri = input.split(",").map(n => Number(n.trim()));
    let sommaPari = 0;
    for (let valore of numeri) {
        if (valore % 2 === 0) {
            sommaPari += valore;
        }
    }

    let prodottoDispari = 1;
    for (let indice in numeri) {
        if (indice % 2 !== 0) {
            prodottoDispari *= numeri[indice];
        }
    }

    document.getElementById("sommaPari").textContent =
        "Somma dei numeri pari: " + sommaPari;

    document.getElementById("prodottoDispari").textContent =
        "Prodotto degli elementi in posizione dispari: " + prodottoDispari;
}
