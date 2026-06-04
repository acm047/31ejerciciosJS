function palabrasANumeros(arreglo){
    let resultado = [];
    for(let i=0;i<arreglo.length;i++){
        if(arreglo[i] === "cero") resultado.push(0);
        if(arreglo[i] === "uno") resultado.push(1);
        if(arreglo[i] === "dos") resultado.push(2);
        if(arreglo[i] === "tres") resultado.push(3);
    }
    return resultado;
}
console.log(palabrasANumeros(["uno","dos","tres"]));