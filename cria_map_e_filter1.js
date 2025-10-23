let notas = [5.5, 7.0, 8.2, 4.9, 9.5];
let notas_maior_que_6 = notas.filter(nota => {
    return nota > 6;
});
console.log("\nNotas Maiores que 6: \n")
console.log(notas_maior_que_6);
let notas_arredondadas = notas.map(nota => {
    return Math.round(nota)
});
console.log("\nNotas arredondadas: \n")
console.log(notas_arredondadas);