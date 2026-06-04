function bmi(peso, altura) {
    let imc = peso / (altura * altura);
    if (imc < 18.5) {
        return "Bajo de peso";
    } else if (imc < 25) {
        return "Normal";
    } else if (imc < 30) {
        return "Sobrepeso";
    } else {
        return "Obeso";
    }
}
console.log(bmi(68, 1.70));