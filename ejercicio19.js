function min(arreglo){
    let menor = arreglo[0];
    for(let i=1;i<arreglo.length;i++){
        if(arreglo[i] < menor){
            menor = arreglo[i];
        }
    }
    return menor;
}
console.log(min([4,8,1,70,5]));