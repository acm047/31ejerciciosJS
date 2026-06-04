function likes(numero) {
    if (numero >= 1000000) {
        return parseInt(numero / 1000000) + "M";
    }
    if (numero >= 1000) {
        return parseInt(numero / 1000) + "K";
    }
    return numero + "";
}
console.log(likes(1400));
console.log(likes(21400));