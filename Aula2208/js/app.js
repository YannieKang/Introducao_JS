//variáveis - let ou const
let nomeUsuario = 'Yannie Kang';
let idUsuario = '563853'
let logado = true;
let salarioUsuario = 100000;
const DATA_CADASTRO = '01/01/2000';

console.log(nomeUsuario, idUsuario);
console.log(logado, salarioUsuario);
console.log(DATA_CADASTRO);

//concatenando com JS - NÃO FAZER NUNCA
console.log('Nome do usuário ' + nomeUsuario + 'usuario logado ' + logado )

// TEMPLATE STRING
// DEVE INICIAR E TERMINAR COM CRASE ``
// DENTRO DELA PODEMOS ESCREVER QUALQUER COISA E USAR UM PLACEHOLDER PARA
// BUSCAR INFORMAÇÕES ${PLACEHOLDER}
console.log(`Usuário: ${nomeUsuario} logado: ${logado}`);

console.log(logado);
logado = false;
console.log(logado);
console.log(DATA_CADASTRO);
DATA_CADASTRO = '01/02/2005';