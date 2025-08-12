let alunos = [
    { nome: "Ana", nota: 8 },
    { nome: "Bruno", nota: 7 },
    { nome: "Carlos", nota: 9 }
  ]
  

//Imperativa
let total1 = 0
for(let i = 0; i < alunos.length; i++){
    total1 += alunos[i].nota
}
const media1 = total1 / alunos.length

console.log(`Usando o for: ${media1}`)

//Declarativa com reduce
const totalNotas = alunos.reduce((soma, aluno) => soma + aluno.nota, 0)
const media = totalNotas / alunos.length
console.log(`Usando reduce: ${media}`)

//Segundo ex
const getNota = aluno => aluno.nota
const soma = (total, atual) => total + atual

const total2 = alunos.map(getNota).reduce(soma)
console.log(total2 / alunos.length)