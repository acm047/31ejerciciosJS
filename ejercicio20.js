function password(texto){
    texto = texto.toLowerCase();
    texto = texto.replaceAll(" ","");
    texto = texto.replaceAll("a","4");
    texto = texto.replaceAll("e","3");
    texto = texto.replaceAll("i","1");
    texto = texto.replaceAll("o","0");
    return texto;
}
console.log(password("instructor gustavo"));