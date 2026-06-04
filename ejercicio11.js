function sumarArreglo(arreglo) {
    let suma = 0;
    for (let i = 0; i < arreglo.length; i++) {
        suma = suma + arreglo[i];
    }
    return suma;
}
console.log(sumarArreglo([9,8,3,4]));