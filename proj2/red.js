// ----- fonction de manip -----

function reverseString(str) {
    return str.split("").reverse().join("");
}

function countCharacters(str) {
    return str.length;
}

function capitalizeWords(sentence) {
    return sentence
        .split(" ") // separe la phrase en mots
        .map(word => word.charAt(0).toUpperCase() + word.slice(1)) // majuscule la premiere lettre de chaque mot
        .join(" "); // reconstitue la phrase
}

//  Exemple d'utilisation 
let phrase = "bonjour tout le monde";
console.log(reverseString(phrase)); // "ednom el tuot ruojnob"
console.log(countCharacters(phrase)); // 21
console.log(capitalizeWords(phrase)); // "Bonjour Tout Le Monde"
