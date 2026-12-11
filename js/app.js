// =====================================
// 1. VARIÁVEIS, TIPOS E OPERADORES
// =====================================

// Variáveis guardam informações.
const nome = "Antonny"; // string: texto
let idade = 19; // number: número
const estudante = false; // boolean: verdadeiro ou falso
const endereco = null; // null: ausência intencional de valor

console.log(nome);

// typeof mostra o tipo de um valor.
console.log(typeof nome); // string
console.log(typeof idade); // number
console.log(typeof estudante); // boolean

// Operadores matemáticos.
const soma = 10 + 5;
const subtracao = 10 - 5;
const multiplicacao = 10 * 5;
const divisao = 10 / 5;

console.log(soma, subtracao, multiplicacao, divisao);

// Operadores de comparação retornam true ou false.
console.log(idade >= 18); // maior ou igual
console.log(idade === 18); // exatamente igual
console.log(idade !== 20); // diferente

// =====================================
// 2. CONDICIONAIS E REPETIÇÃO
// =====================================

// Nota <= 5 ou nota > 9
// Nota >= 5 && nota <= 9

const nota = 10;

if (nota >= 5 || nota > 9) {
    console.log("Aluno aprovado");
} else {
    console.log("Aluno reprovado");
}