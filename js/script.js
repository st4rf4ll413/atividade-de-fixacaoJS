/* ==========================================================================
   SENAI MINAS GERAIS • CURSO TÉCNICO EM PROGRAMAÇÃO PARA INTERNET
   DESENVOLVIMENTO FRONT-END • ATIVIDADE DE FIXAÇÃO (15/12/2026)
   REVISÃO GERAL: AULAS 19 A 26 (OPERADORES ATÉ ES6+ E ASSINCRONISMO)
   ========================================================================== */

// Base de dados inicial fornecida para os exercícios:
const jogosIniciais = [
  {
    titulo: "Hollow Knight",
    genero: "Metroidvania",
    horas: 42,
    nota: 9.5,
    detalhes: { estudio: "Team Cherry", ano: 2017 }
  },
  {
    titulo: "Hades",
    genero: "Roguelike",
    horas: 35,
    nota: 9.2,
    detalhes: { estudio: "Supergiant Games", ano: 2020 }
  },
  {
    titulo: "Stardew Valley",
    genero: "Simulação",
    horas: 18,
    nota: 8.8
    // Nota: propositalmente sem o objeto "detalhes" para testar ?. e ??
  },
  {
    titulo: "Cyberbug Demo",
    genero: "Ação",
    horas: 5,
    nota: 5.4,
    detalhes: { estudio: null, ano: 2023 }
  }
];


/* ==========================================================================
   PARTE A • LÓGICA, FUNÇÕES, ARRAYS, ES6+ & ASSINCRONISMO (CONSOLE F12)
   ==========================================================================

   EXERCÍCIO 1 (Condicionais & Parâmetro Padrão):
   - Crie a função classificarNota(nota, corte = 7) que retorna:
     • "Obra-Prima" se nota >= 9
     • "Recomendado" se nota >= corte
     • "Abaixo da Média" caso contrário
   - Teste no console com as notas 9.5, 7.5 e 5.4.

   EXERCÍCIO 2 (Encadeamento: filter + map):
   - A partir de jogosIniciais, gere um novo array contendo apenas os TÍTULOS
     em letras maiúsculas dos jogos com mais de 20 horas jogadas.
   - Exiba o resultado no console.

   EXERCÍCIO 3 (Arrow Function + reduce):
   - Crie uma arrow function calcularTotalHoras(lista) que usa reduce() para
     somar o total de horas jogadas de qualquer lista de jogos passada.
   - Exiba no console o total de horas de jogosIniciais.

   EXERCÍCIO 4 (find + Optional Chaining ?. + Nullish Coalescing ??):
   - Crie uma função buscarEstudio(lista, tituloBuscado) que usa find() para
     localizar o jogo e retorna o nome do estúdio com acesso seguro (?. e ??),
     devolvendo "Estúdio não informado" caso o jogo, detalhes ou estudio não exista.
   - Teste no console com "Hollow Knight", "Stardew Valley", "Cyberbug Demo" e "GTA VI".

   EXERCÍCIO 5 (Desestruturação + Spread Imutável):
   - Crie a função registrarSessao(jogo, horasExtras) que extrai as horas com
     desestruturação e retorna uma NOVA CÓPIA do objeto jogo com as horas somadas
     (usando spread ...), sem modificar o objeto original.
   - Teste somando 3 horas em jogosIniciais[0] e comprove no console que o
     original continuou com 42h.

   EXERCÍCIO 6 (Operador Rest ...):
   - Crie a função calcularMediaNotas(...notas) que aceita qualquer quantidade
     de notas numéricas e retorna a média com 1 casa decimal.
   - Teste chamando calcularMediaNotas(9.5, 8.0, 7.5, 10).

   EXERCÍCIO 7 (Assincronismo & Event Loop):
   - Crie a função simularBackupNuvem(quantidade) que:
     1. Imprime "1. Iniciando backup na nuvem..."
     2. Agenda com setTimeout (2000ms) a mensagem:
        "2. Backup de [quantidade] jogos concluído com sucesso!"
     3. Imprime logo após (fora do setTimeout):
        "3. Interface liberada enquanto o backup roda em segundo plano."
   - Execute simularBackupNuvem(jogosIniciais.length) e observe a ordem no console.
   ========================================================================== */

// Escreva a resolução da Parte A abaixo:

// A.1:
function classificarNota(nota, corte = 7) {
  if (nota >= 9) {
    return "Obra-Prima";
  }
  else if (nota >= corte) {
    return "Recomendado";
  }
  else {
    return "Abaixo da Média";
  }
}
console.log(classificarNota(9.5))
console.log(classificarNota(7.5))
console.log(classificarNota(5.4))

// A.2:

const jogosFiltrados = jogosIniciais.filter(jogo => jogo.horas >= 20);
const tituloFiltrado = jogosFiltrados.map(jogo => jogo?.titulo.toUpperCase()); 
console.log(tituloFiltrado)

// A.3:
const calcularTotalHoras = (lista) => { 
  return lista.reduce((jogoAnterior, proximoJogo) => jogoAnterior + proximoJogo?.horas, 0);
};  
console.log(calcularTotalHoras(jogosFiltrados));
// A.4:
function buscarEstudio(lista, tituloBuscado) {
  const item = lista.find(titulo => titulo?.titulo === tituloBuscado);
  return item?.detalhes?.estudio ?? "Estúdio não informado";
}
console.log(buscarEstudio(jogosIniciais,"Hollow Knight"))
console.log(buscarEstudio(jogosIniciais,"Stardew Valley"))
console.log(buscarEstudio(jogosIniciais,"Cyberbug Demo"))
console.log(buscarEstudio(jogosIniciais,"GTA IV"))

// A.5:
function registrarSessao(jogo, horasExtras) {
  const jogoEncontrado = jogosIniciais?.[jogo] ?? "Jogo não Encontrado";
  if (jogoEncontrado ==="Jogo não Encontrado") {
    return jogoEncontrado
  }
  let { horas } = jogoEncontrado;
  horas += horasExtras
    const novaSessao = {
    ...jogoEncontrado,
    horas : horas
  };
    return novaSessao;
}
console.log(registrarSessao(3, 3));

// A.6:
function calcularMediaNotas(...notas) {
  return (notas.reduce((notaAnterior, proximaNota) => notaAnterior + proximaNota, 0) / notas.length).toFixed(1);
}
console.log(calcularMediaNotas(9.5, 8.0, 7.5, 10))

// A.7: 
function simularBackupNuvem(quantidade){
  console.log("1. Iniciando backup na nuvem...");
  setTimeout(() => {
  console.log(`2. Backup de ${quantidade} jogo${quantidade> 1 ? 's' : ''} concluído com sucesso!`);
}, 2000);
  console.log("3. Interface liberada enquanto o backup roda em segundo plano.")
}
simularBackupNuvem(jogosIniciais.length)
//
/* ==========================================================================
   PARTE B • DOM, EVENTOS, FORMULÁRIOS & LOCALSTORAGE (INTERFACE GAMEVAULT)
   ==========================================================================

   EXERCÍCIO 8 (Carregamento com localStorage & Renderização no DOM):
   - Leia a chave "gamevault_jogos" do localStorage com JSON.parse(). Se ainda
     não houver nada salvo, inicie a biblioteca copiando [...jogosIniciais].
   - Crie uma função renderizarBiblioteca(lista) que:
     1. Limpa #lista-jogos e cria um <li class="jogo-item"> para cada jogo,
        exibindo título, gênero, horas jogadas e um <span class="nota"> com a
        nota formatada (adicione classe "alta" se nota >= 8.5, ou "baixa" se nota < 6).
     2. Atualiza os 3 cards de resumo (#total-jogos, #total-horas e #media-notas)
        com base na lista completa da biblioteca.
   - Chame renderizarBiblioteca(biblioteca) ao iniciar a página.

   EXERCÍCIO 9 (Formulário, Validação, preventDefault & Persistência):
   - Escute o evento "submit" de #form-jogo impedindo o recarregamento da página.
   - Leia os campos #input-titulo, #input-genero, #input-horas e #input-nota.
   - Valide: título e gênero não podem estar vazios, horas deve ser >= 0 e nota
     deve estar entre 0 e 10.
   - Se for inválido: exiba mensagem de erro em #mensagem-form (classe "erro")
     e interrompa com return.
   - Se for válido: adicione o novo objeto à biblioteca, salve no localStorage
     com JSON.stringify(), exiba mensagem de sucesso (classe "sucesso"), limpe
     o formulário com reset() e atualize a tela!

   // EXERCÍCIO 10 (Busca em Tempo Real com evento input):
   - Escute o evento "input" no campo #input-busca.
   - Filtre a biblioteca buscando jogos cujo título contenha o texto digitado
     (ignorando maiúsculas/minúsculas) e chame renderizarBiblioteca() passando
     a lista filtrada.

   EXERCÍCIO 11 (Validação de Persistência):
   - Cadastre um jogo novo pelo formulário, recarregue a página (F5) e verifique
     se o jogo continuou salvo e se os totais no topo foram recalculados.
   ========================================================================== */

// Escreva a resolução da Parte B abaixo:

// B.1:
let listaJogos = document.querySelector("#lista-jogos");
const totalJogos = document.querySelector("#total-jogos")
const totalHoras = document.querySelector("#total-horas")
const mediaNotas = document.querySelector("#media-notas")
const calcularMediaNotasJogos = (listaJogos) => {
  return (listaJogos.reduce((jogoAnterior, proximoJogo) => jogoAnterior + proximoJogo?.nota, 0) / listaJogos.length).toFixed(1);
}; 
const jogosGamevault = JSON.parse(localStorage.getItem("gamevault_jogos")) || jogosIniciais;
let jogosLista = jogosGamevault
renderizarBiblioteca(jogosGamevault);
function renderizarBiblioteca(lista) {
  listaJogos.innerHTML = ""
  let jogos = lista.forEach(jogo => {
    let li = document.createElement('li');
    li.classList.add("jogo-item")
    li.innerHTML = `<h3>Jogo: ${jogo?.titulo}</h3><p>Gênero:${jogo?.genero}</p><p>Horas:${jogo?.horas}</p><span class="nota${jogo?.nota >= 8.5 ?' alta' : ''}${jogo?.nota < 6 ?' baixa' : ''}">Nota: ${classificarNota(jogo?.nota)}`
    listaJogos.appendChild(li)
  });
  totalJogos.textContent = jogosGamevault.length;
  totalHoras.textContent = `${calcularTotalHoras(jogosGamevault)}h`;
  mediaNotas.textContent = calcularMediaNotasJogos(jogosGamevault);
};
// B.2:
const form = document.querySelector("#form-jogo"); 
const inputTitulo = document.querySelector("#input-titulo");
const inputGenero = document.querySelector("#input-genero")
const inputHoras = document.querySelector("#input-horas")
const inputNota = document.querySelector("#input-nota")
const mensagemForm = document.querySelector("#mensagem-form");

form.addEventListener("submit", () => {
  event.preventDefault();
  const tituloCadastrado = inputTitulo.value.trim()
  const generoCadastrado = inputGenero.value.trim()
  if (tituloCadastrado === "" || generoCadastrado === "" || inputHoras.value <= 0 || inputNota.value < 0 || inputNota.value > 10) {
    mensagemForm.classList.add('erro')
    mensagemForm.textContent = "Preencha todos os campos corretamente";
    return;
  }
  const jogoCadastrado =   {
    titulo: tituloCadastrado,
    genero: generoCadastrado,
    horas: parseFloat(inputHoras.value),
    nota: parseFloat(inputNota.value)
  }
  if (jogosLista === []) {
    jogosLista.push(JSON.parse(jogosIniciais))
  }
  jogosLista.push(jogoCadastrado);
  const jogosSalvos = JSON.stringify(jogosLista);
  localStorage.setItem("gamevault_jogos", jogosSalvos);
  renderizarBiblioteca(jogosGamevault)
  mensagemForm.classList.add('sucesso')
  mensagemForm.textContent = "Jogo adicionado com sucesso!";
  form.reset();
})

// B.3:
const inputBusca = document.querySelector("#input-busca")
inputBusca.addEventListener("input", (event) => {
  const queryPesquisa = event.target.value;
  const listaFiltrada = jogosGamevault.filter(jogo => jogo?.titulo.toLowerCase().includes(queryPesquisa.toLowerCase()))
  renderizarBiblioteca(listaFiltrada)
});