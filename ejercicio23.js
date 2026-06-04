function duplicar(arreglo){
    let nuevo = [];
    for(let i=0;i<arreglo.length;i++){
        nuevo.push(arreglo[i] * 2);
    }
    return nuevo;
}
console.log(duplicar([4,8,10]));