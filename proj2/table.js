// --------------------------
// FONCTIONS DE TABLEAU
// --------------------------

// 1️⃣ Trouver le maximum dans un tableau
function findMax(arr) {
    let max = arr[0]; // commencer avec le premier élément
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i]; // mettre à jour max si on trouve plus grand
        }
    }
    let min = arr[0]; // commencer avec le premier élément
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] < min) {
            min = arr[i]; // mettre à jour min si on trouve plus petit
        }
    }
    return `le max est ${max} et le min et le min est ${min}`;
}


// Somme de tous les éléments d'un tableau
function sumArray(arr) {
    let sum = 0; // variable pour stocker la somme
    for (let i = 0; i < arr.length; i++) {
        sum += arr[i]; // ajouter chaque élément
    }
    return sum;
}

// Filtrer un tableau selon une condition
// Exemple : garder tous les nombres supérieurs à 5
function filterArray(arr) {
    let result = []; // tableau vide pour stocker les éléments filtrés
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] > 5) { // condition
            result.push(arr[i]); // ajouter à result
        }
    }
    return result;
}

// --------------------------
// EXEMPLES D'UTILISATION
// --------------------------
let numbers = [3, 5, 1, 9, 2, 7];

console.log("Tableau :", numbers);
console.log("Maximum :", findMax(numbers)); // 9
console.log("Somme :", sumArray(numbers));  // 27
console.log("Filtrés (>5) :", filterArray(numbers)); // [9, 7]
