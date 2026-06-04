function calcularImpuestos(edad, ingresos) {
    if (edad >= 18 && ingresos >= 1000) {
        return ingresos * 0.4;
    }
    return 0;
}
console.log(calcularImpuestos(20, 1500));
console.log(calcularImpuestos(16, 1500));