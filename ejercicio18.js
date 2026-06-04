function max(arreglo){
    let mayor = arreglo[0];
    for(let i=1;i<arreglo.length;i++){
        if(arreglo[i] > mayor){
            mayor = arreglo[i];
        }
    }
    return mayor;
}
console.log(max([7,8,3,10,5,78]));