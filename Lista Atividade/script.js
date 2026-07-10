// Calculadora de madia 
const numerosMedia = [10,10,9,10];
let acc = 0
// Calcuar media 
const calcularMedia = (notas) => {
   const soma = notas.reduce((acc, numero)=> acc + numero, 0)
   return soma / notas.length
};

const media = calcularMedia (numerosMedia);

// Avaliar o resultado
if (media >= 7) {
    console.log("Aprovado");
} else if (media >= 5) {
    console.log("Está em recuperação");
} else {
    console.log("Reprovado");
}

// Bonus
media > 9 ? console.log("Excelente! nota acima de 9"): null

console.log("Média: " + media);