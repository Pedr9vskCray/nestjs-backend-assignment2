const hoje = new Date();
const inicio = hoje.toISOString().split('T')[0];
const addAno = new Date(hoje);
addAno.setFullYear(hoje.getFullYear() + 1);
const fim = addAno.toISOString().split('T')[0];

console.log(inicio, fim)