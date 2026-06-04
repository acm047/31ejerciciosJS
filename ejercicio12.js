function multiplicarArreglo(arreglo) {
    let resultado = 1;
    for (let i = 0; i < arreglo.length; i++) {
        resultado = resultado * arreglo[i];
    }
    return resultado;
}
console.log(multiplicarArreglo([6,8,4]));