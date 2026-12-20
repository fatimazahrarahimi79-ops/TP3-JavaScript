console.log("Exercice 1");

const produits = [
    { nom: "Clavier", prix: 250, stock: 10 },
    { nom: "Souris", prix: 120, stock: 0 },
    { nom: "Écran", prix: 1800, stock: 5 },
    { nom: "Casque", prix: 350, stock: 8 },
    { nom: "Webcam", prix: 450, stock: 0 }
];

console.log("Question 1");

function afficherProduit(produit) {
    console.log(produit);
}

function afficherSiDisponible(produit) {
    if (produit.stock > 0)
        console.log(produit);
}

function afficherAvecReduction(produit) {
    console.log(produit.nom, produit.prix * 0.9);
}

function parcourirProduits(produits, callback) {
    for (let produit of produits) {
        callback(produit);
    }
}

parcourirProduits(produits, afficherProduit);
parcourirProduits(produits, afficherSiDisponible);
parcourirProduits(produits, afficherAvecReduction);


console.log("Question 2");

function filtrerProduits(produits, condition) {
    let resultat = [];

    for (let produit of produits) {
        if (condition(produit))
            resultat.push(produit);
    }

    return resultat;
}

console.log(filtrerProduits(produits, p => p.stock > 0));
console.log(filtrerProduits(produits, p => p.prix < 500));
console.log(filtrerProduits(produits, p => p.stock === 0));


console.log("Question 3");

function transformerProduits(produits, callback) {
    let resultat = [];

    for (let produit of produits) {
        resultat.push(callback(produit));
    }

    return resultat;
}

console.log(transformerProduits(produits, p => p.nom));
console.log(transformerProduits(produits, p => p.prix * 0.8));
console.log(transformerProduits(produits, p => p.prix * p.stock));


console.log("Question 4");

function estDisponible(produit) {
    return produit.stock > 0;
}

console.log(filtrerProduits(produits, estDisponible));

console.log(filtrerProduits(produits, function(p) {
    return p.stock > 0;
}));

console.log(filtrerProduits(produits, p => p.stock > 0));


console.log("Question 5");

produits.forEach(afficherProduit);
produits.forEach(afficherSiDisponible);
produits.forEach(afficherAvecReduction);

console.log(produits.filter(p => p.stock > 0));
console.log(produits.filter(p => p.prix < 500));
console.log(produits.filter(p => p.stock === 0));

console.log(produits.map(p => p.nom));
console.log(produits.map(p => p.prix * 0.8));
console.log(produits.map(p => p.prix * p.stock));

console.log(
    produits.filter(p => p.stock > 0 && p.prix < 500)
            .map(p => p.nom)
);


console.log("Exercice 2");

function fraisCarte(montant) {
    return montant * 0.02;
}

function fraisWallet(montant) {
    return montant * 0.01;
}

function fraisLivraison(montant) {
    return 20;
}

function effectuerPaiement(montant, calculerFrais, confirmation) {
    if (montant <= 0) {
        console.log("Erreur : montant invalide");
        return;
    }

    let frais = calculerFrais(montant);
    let total = montant + frais;

    console.log("Montant initial :", montant, "DH");
    console.log("Frais :", frais, "DH");
    console.log("Total :", total, "DH");

    if (confirmation)
        confirmation(total);
}

console.log("Paiement par carte");
effectuerPaiement(1000, fraisCarte);

console.log("Paiement par Wallet");
effectuerPaiement(1000, fraisWallet);

console.log("Paiement à la livraison");
effectuerPaiement(1000, fraisLivraison);

console.log("Test montant invalide");
effectuerPaiement(-100, fraisCarte);


function fraisVirement(montant) {
    return 0;
}

console.log("Paiement par virement");
effectuerPaiement(1000, fraisVirement);


function confirmerEmail(total) {
    console.log("Email : paiement confirmé de", total, "DH");
}

function confirmerSMS(total) {
    console.log("SMS : paiement confirmé de", total, "DH");
}

effectuerPaiement(1000, fraisCarte, confirmerEmail);
effectuerPaiement(500, fraisWallet, confirmerSMS);


effectuerPaiement(
    1000,
    function(montant) {
        return montant * 0.02;
    },
    total => console.log("Paiement confirmé :", total, "DH")
);