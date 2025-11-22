// --------------------------
// FONCTIONS MATHÉMATIQUES
// --------------------------

// 1️⃣ Factorielle d'un nombre
function fact(n) {
    if (n < 0) return undefined; // pas de factorielle pour nombres négatifs
    let result = 1;
    for (let i = 1; i <= n; i++) {
        result *= i; // multiplication successive
    }
    return result;
}

// 2️⃣ Vérifier si un nombre est premier
function premier(num) {
    if (num < 2) return false; // 0 et 1 ne sont pas premiers
    for (let i = 2; i <= Math.sqrt(num); i++) { // √num suffit
        if (num % i === 0) return false; // divisible → pas premier
    }
    return true;
}

// 3️⃣ Générer la suite de Fibonacci jusqu'à n termes
function fibonacci(n) {
    if (n <= 0) return []; // pas de termes
    if (n === 1) return [0]; // seulement le premier terme
    let seq = [0, 1]; // deux premiers termes
    for (let i = 2; i < n; i++) {
        seq.push(seq[i - 1] + seq[i - 2]); // somme des deux précédents
    }
    return seq;
}

// exemple et verificstion
console.log("Factorielle de 5 :", fact(5)); 


console.log("7 est premier ?", premier(7)); 
console.log("10 est premier ?", premier(10)); 

console.log("Fibonacci 7 termes :", fibonacci(7));
console.log("Fibonacci 5 terme :", fibonacci(5)); 
