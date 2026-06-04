function capitalizar(frase) {
    let palabras = frase.split(" ");
    for(let i=0;i<palabras.length;i++){
        palabras[i] =
        palabras[i][0].toUpperCase() +
        palabras[i].slice(1);
    }
    return palabras.join(" ");
}
console.log(capitalizar("hola madre como estas"));