function transcribir(adn) {
    let arn = "";
    for (let i = 0; i < adn.length; i++) {
        if (adn[i] === "A") arn += "U";
        if (adn[i] === "C") arn += "G";
        if (adn[i] === "G") arn += "C";
        if (adn[i] === "T") arn += "A";
    }
    return arn;
}
console.log(transcribir("ACGT"));