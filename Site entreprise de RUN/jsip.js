function calculerTotal() {

    const livraison = document.getElementById("livraison").checked;

    let total = 0;

    document.querySelectorAll(".qty").forEach(input => {

        const quantite = parseInt(input.value) || 0;

        const prixUnitaire = livraison ? 11 : 10;

        total += quantite * prixUnitaire;
    });

    document.getElementById("total").textContent = total;
}