function removerCeros(arreglo) {
    let nuevo = [];
    for (let i = 0; i < arreglo.length; i++) {
        if (arreglo[i] !== 0) {
            nuevo.push(arreglo[i]);
        }
    }
    return nuevo;
}
console.log(removerCeros([4,1,0,2,5]));