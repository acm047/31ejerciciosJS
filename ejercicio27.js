function numerosAPalabras(arreglo){
    let palabras = ["cero","uno","dos","tres"];
    let resultado = [];
    for(let i=0;i<arreglo.length;i++){
        resultado.push(palabras[arreglo[i]]);
    }
    return resultado;
}
console.log(numerosAPalabras([2,3,2,3]));