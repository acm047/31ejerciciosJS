function sumarArreglo(arreglo,inicio,fin) {
    let suma = 0;
    for (let i = inicio; i <= fin; i++) {
        suma = suma + arreglo[i];
    }
    return suma;
}
console.log(sumarArreglo([0,1,2,3,4],1,4));