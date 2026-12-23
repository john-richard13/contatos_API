// ============================================================
// 1. IMPORTAÇÃO E CONFIGURAÇÃO DO EXPRESS
// ============================================================

// Importa o framework Express para o projeto.
// O Express é uma biblioteca do Node.js que facilita a criação
// de servidores web e APIs.
//
// O comando require() é utilizado para importar módulos
// e bibliotecas no sistema CommonJS do Node.js.

const express = require('express');

// Inicializa uma aplicação Express.
// A variável app será utilizada para configurar o servidor,
// criar as rotas e definir o comportamento da nossa API.

const app = express();

// Configura o middleware express.json().
//
// Middleware é uma função intermediária que participa do
// processamento das requisições recebidas pelo servidor.
//
// Neste caso, express.json() interpreta os dados enviados
// pelo cliente no formato JSON.
//
// Após essa interpretação, os dados ficam disponíveis
// através de req.body.
//
// Exemplo de JSON recebido:
// {
//   "nome": "Ana Souza",
//   "telefone": "(11) 98765-4321",
//   "email": "ana@email.com"
// }

app.use(express.json());


// ============================================================
// 2. CRIAÇÃO E ARMAZENAMENTO DOS CONTATOS
// ============================================================

// Declara a variável proximoId, responsável por controlar
// o identificador dos próximos contatos cadastrados.
//
// Utilizamos let porque seu valor será alterado durante
// a execução do programa.
//
// Como já existem três contatos iniciais, começamos pelo ID 4.

let proximoId = 4;

// Cria um array chamado contatos.
//
// Um array é uma estrutura de dados que permite armazenar
// vários elementos dentro de uma única variável.
//
// Neste exemplo, cada elemento do array é um objeto JavaScript
// que representa um contato.
//
// Cada objeto possui quatro propriedades:
// id: identificador único do contato.
// nome: nome da pessoa.
// telefone: número de telefone.
// email: endereço de e-mail.
//
// IMPORTANTE:
// Os contatos ficam armazenados somente na memória do programa.
// Não estamos utilizando um banco de dados nesta implementação.
//
// Quando o servidor é encerrado ou reiniciado, os dados
// cadastrados durante a execução são perdidos.
// Os três contatos abaixo são recriados quando o programa inicia.

const contatos = [
  {
    id: 1,
    nome: 'Ana Souza',
    telefone: '(11) 98765-4321',
    email: 'ana.souza@email.com'
  },
  {
    id: 2,
    nome: 'Bruno Lima',
    telefone: '(21) 91234-5678',
    email: 'bruno.lima@email.com'
  },
  {
    id: 3,
    nome: 'Carla Mendes',
    telefone: '(31) 99876-5432',
    email: 'carla.mendes@email.com'
  }
];


// ============================================================
// 3. FUNÇÃO DE VALIDAÇÃO DOS DADOS
// ============================================================

// Declara a função validarContato().
//
// Uma função é um bloco de código que executa determinada tarefa
// e pode ser reutilizado em diferentes partes do programa.
//
// Neste caso, sua responsabilidade é verificar se os dados
// obrigatórios de um contato foram preenchidos.
//
// O parâmetro dados receberá o objeto enviado pelo cliente
// através do corpo (Body) da requisição HTTP.
//
// Exemplo:
// validarContato({
//   nome: 'Ana Souza',
//   telefone: '(11) 98765-4321',
//   email: 'ana@email.com'
// })

function validarContato(dados) {

  // Utiliza a desestruturação de objetos (destructuring).
  //
  // Extraímos as propriedades nome, telefone e email
  // do objeto dados e criamos constantes com esses valores.
  //
  // Assim, podemos utilizar nome, telefone e email diretamente,
  // sem precisar escrever dados.nome, dados.telefone etc.

  const { nome, telefone, email } = dados;

  // PRIMEIRA VALIDAÇÃO: NOME
  //
  // O operador || significa OU.
  // O operador ! significa negação lógica.
  //
  // A primeira condição verifica se o nome não foi informado.
  //
  // A segunda condição utiliza String() para garantir que
  // o valor seja convertido para texto e trim() para remover
  // os espaços em branco existentes no início e no final.
  //
  // Exemplo:
  // "   Ana Souza   ".trim() retorna "Ana Souza".
  //
  // Se o campo estiver vazio ou contiver somente espaços,
  // a função retorna uma mensagem de erro.

  if (!nome || !String(nome).trim()) {
    return 'O campo "nome" é obrigatório.';
  }

  // SEGUNDA VALIDAÇÃO: TELEFONE
  //
  // Verifica se o telefone foi informado.
  // Também verifica se o conteúdo não é composto somente
  // por espaços em branco.
  //
  // Caso o telefone esteja ausente ou vazio, retorna uma
  // mensagem informando que o preenchimento é obrigatório.

  if (!telefone || !String(telefone).trim()) {
    return 'O campo "telefone" é obrigatório.';
  }

  // TERCEIRA VALIDAÇÃO: E-MAIL
  //
  // Verifica se o endereço de e-mail foi informado.
  //
  // A mesma lógica utilizada nos campos anteriores
  // é aplicada aqui.
  //
  // Caso esteja vazio, a função retorna uma mensagem de erro.

  if (!email || !String(email).trim()) {
    return 'O campo "email" é obrigatório.';
  }

  // Se o programa chegou até esta linha, significa que
  // todos os campos obrigatórios foram preenchidos.
  //
  // Retornamos null para indicar que não existe erro.
  //
  // O valor null representa a ausência intencional de um valor.

  return null;
}


// ============================================================
// 4. ROTA PRINCIPAL DA API
// ============================================================

// Cria uma rota utilizando o método HTTP GET.
//
// O endereço desta rota é a raiz da aplicação: '/'.
//
// Quando alguém acessar:
// http://localhost:3000/
//
// O Express executará a função definida abaixo.
//
// req significa Request (requisição).
// res significa Response (resposta).
//
// Esses dois objetos são fornecidos automaticamente
// pelo Express durante o processamento da requisição.

app.get('/', (req, res) => {

  // res.status(200) define o código HTTP da resposta.
  //
  // O código 200 significa OK, indicando que a solicitação
  // foi processada com sucesso.
  //
  // O método json() envia um objeto JavaScript ao cliente
  // no formato JSON.

  res.status(200).json({

    // Apresenta uma mensagem informando que a API está funcionando.

    mensagem: 'API de contatos em execução.',

    // Apresenta uma lista com os endereços disponíveis na API.
    //
    // Cada item informa o método HTTP e o caminho da rota.
    //
    // Essa lista funciona como uma apresentação simplificada
    // das funcionalidades disponibilizadas pelo servidor.

    endpoints: [
      'GET /contatos',
      'GET /contatos/:id',
      'POST /contatos',
      'PUT /contatos/:id',
      'DELETE /contatos/:id'
    ]
  });
});


// ============================================================
// 5. GET - LISTAR TODOS OS CONTATOS
// ============================================================

// Cria uma rota GET no endereço /contatos.
//
// Quando o cliente acessar:
// http://localhost:3000/contatos
//
// O servidor executará esta função e devolverá todos
// os contatos armazenados no array contatos.
//
// GET é o método HTTP utilizado para consultar informações.

app.get('/contatos', (req, res) => {

  // Envia o código HTTP 200, indicando sucesso.
  //
  // json(contatos) transforma o array de objetos em uma resposta
  // JSON e envia todos os registros ao cliente.
  //
  // Não precisamos percorrer o array manualmente porque
  // o Express consegue converter a estrutura para JSON.

  res.status(200).json(contatos);
});


// ============================================================
// 6. GET - CONSULTAR UM CONTATO ESPECÍFICO
// ============================================================

// Cria uma rota GET para consultar um único contato.
//
// Observe o trecho '/contatos/:id'.
//
// Os dois-pontos indicam que id é um parâmetro dinâmico da rota.
//
// Isso significa que podemos utilizar o mesmo endereço
// para consultar diferentes contatos.
//
// Exemplos:
// GET /contatos/1
// GET /contatos/2
// GET /contatos/3
//
// O número informado na URL será disponibilizado
// através de req.params.id.

app.get('/contatos/:id', (req, res) => {

  // Recupera o ID informado pelo cliente na URL.
  //
  // req.params.id recebe inicialmente esse valor como texto.
  //
  // Number() converte o texto em um número.
  //
  // Exemplo:
  // Number("2") retorna o número 2.
  //
  // Essa conversão permite comparar o ID recebido
  // com os identificadores numéricos dos contatos.

  const id = Number(req.params.id);

  // Utiliza o método find() para procurar um contato
  // dentro do array contatos.
  //
  // O método find() percorre os elementos do array
  // até encontrar o primeiro que satisfaça a condição.
  //
  // item representa cada objeto analisado durante a busca.
  //
  // item.id === id verifica se o identificador do contato
  // é exatamente igual ao ID solicitado pelo cliente.
  //
  // O operador === realiza uma comparação estrita,
  // verificando tanto o valor quanto o tipo dos dados.
  //
  // Se encontrar o contato, find() retorna o objeto.
  // Se não encontrar, retorna undefined.

  const contato = contatos.find((item) => item.id === id);

  // Verifica se o contato foi encontrado.
  //
  // Se contato não possuir um objeto correspondente,
  // retornamos o código HTTP 404.
  //
  // O código 404 significa Not Found (não encontrado).
  //
  // O return interrompe a execução da função.
  // Isso é importante para impedir que o servidor tente
  // enviar outra resposta para a mesma requisição.

  if (!contato) {
    return res.status(404).json({ mensagem: 'Contato não encontrado.' });
  }

  // Se o contato foi encontrado, enviamos seus dados ao cliente.
  //
  // O código 200 indica que a consulta foi realizada com sucesso.
  //
  // O json(contato) transforma o objeto JavaScript em JSON.

  res.status(200).json(contato);
});


// ============================================================
// 7. POST - CADASTRAR UM NOVO CONTATO
// ============================================================

// Cria uma rota utilizando o método HTTP POST.
//
// O endereço é /contatos.
//
// POST é utilizado, neste contexto, para criar um novo recurso.
//
// Quando o cliente envia uma requisição POST contendo os dados
// de um contato no Body, o Express disponibiliza esses dados
// através de req.body.

app.post('/contatos', (req, res) => {

  // Chama a função validarContato() para verificar
  // se os dados recebidos estão preenchidos corretamente.
  //
  // req.body representa o objeto contendo as informações
  // enviadas pelo cliente no formato JSON.
  //
  // O resultado da validação será armazenado na variável erro.
  //
  // Se existir algum problema, erro receberá uma mensagem.
  // Caso contrário, receberá null.

  const erro = validarContato(req.body);

  // Verifica se a variável erro contém uma mensagem.
  //
  // Se houver um erro de validação, retornamos HTTP 400.
  //
  // O código 400 significa Bad Request (requisição inválida).
  //
  // Nesse caso, o servidor informa que os dados enviados
  // não atendem aos requisitos necessários.
  //
  // O return interrompe a função e impede que um contato
  // com campos obrigatórios vazios seja cadastrado.

  if (erro) {
    return res.status(400).json({ mensagem: erro });
  }

  // Cria um novo objeto chamado contato.
  //
  // Esse objeto representa o registro que será inserido
  // no array contatos.
  //
  // Cada propriedade recebe um valor correspondente
  // às informações enviadas pelo cliente.

  const contato = {

    // Utiliza proximoId++ para atribuir um identificador
    // ao novo contato.
    //
    // O operador ++ incrementa uma variável em uma unidade.
    //
    // Como utilizamos o pós-incremento, primeiro o valor atual
    // é atribuído ao ID do contato.
    // Em seguida, proximoId é incrementado.
    //
    // Exemplo:
    // proximoId começa em 4.
    // O novo contato recebe ID 4.
    // Depois, proximoId passa a valer 5.

    id: proximoId++,

    // Recupera o nome enviado em req.body.nome.
    //
    // String() converte o conteúdo para texto.
    // trim() remove os espaços em branco das extremidades.
    //
    // O mesmo procedimento é aplicado aos demais campos.

    nome: String(req.body.nome).trim(),

    // Recupera e prepara o telefone enviado pelo cliente.

    telefone: String(req.body.telefone).trim(),

    // Recupera e prepara o e-mail enviado pelo cliente.

    email: String(req.body.email).trim()
  };

  // Insere o novo contato no array contatos.
  //
  // O método push() adiciona um elemento ao final do array.
  //
  // Dessa forma, o novo contato passa a fazer parte da lista
  // disponível para as operações de consulta, atualização
  // e exclusão.

  contatos.push(contato);

  // Envia a resposta ao cliente após a realização do cadastro.
  //
  // O código HTTP 201 significa Created (criado).
  //
  // Esse código é utilizado porque um novo recurso foi criado.
  //
  // A resposta contém:
  // 1. Uma mensagem de confirmação.
  // 2. O objeto do contato que acabou de ser cadastrado.
  //
  // Dessa maneira, o cliente também recebe o ID atribuído
  // automaticamente pelo servidor.

  res.status(201).json({
    mensagem: 'Contato cadastrado com sucesso.',
    contato
  });
});


// ============================================================
// 8. PUT - ATUALIZAR UM CONTATO EXISTENTE
// ============================================================

// Cria uma rota utilizando o método HTTP PUT.
//
// O endereço recebe um parâmetro dinâmico chamado id.
//
// Exemplo:
// PUT /contatos/1
//
// PUT é utilizado para atualizar a representação de um recurso.
// Nesta implementação, os três campos do contato devem ser
// enviados novamente no Body da requisição.
//
// Portanto, não estamos criando um novo contato.
// Estamos substituindo os dados de um registro existente.

app.put('/contatos/:id', (req, res) => {

  // Recupera o ID informado na URL.
  //
  // Como req.params.id é recebido como texto,
  // utilizamos Number() para transformá-lo em número.

  const id = Number(req.params.id);

  // Utiliza findIndex() para localizar a posição do contato
  // dentro do array contatos.
  //
  // A diferença entre find() e findIndex() é importante:
  //
  // find() retorna o próprio objeto encontrado.
  // findIndex() retorna a posição desse objeto no array.
  //
  // Os índices de um array começam em zero:
  // primeiro elemento: índice 0.
  // segundo elemento: índice 1.
  // terceiro elemento: índice 2.
  //
  // Se o contato não for encontrado, findIndex() retorna -1.

  const indice = contatos.findIndex((item) => item.id === id);

  // Verifica se o contato foi encontrado.
  //
  // Se indice for igual a -1, significa que não existe
  // um contato com o identificador solicitado.
  //
  // Nesse caso, enviamos HTTP 404 e interrompemos a execução.

  if (indice === -1) {
    return res.status(404).json({ mensagem: 'Contato não encontrado.' });
  }

  // Verifica se os novos dados enviados pelo cliente
  // atendem aos requisitos obrigatórios.
  //
  // Reutilizamos a função validarContato() criada anteriormente.
  //
  // Isso evita repetir toda a lógica de validação dentro
  // desta rota e torna o código mais organizado.

  const erro = validarContato(req.body);

  // Caso algum campo obrigatório não tenha sido informado,
  // retornamos HTTP 400 (Bad Request).
  //
  // Dessa forma, impedimos que um contato existente seja
  // atualizado com informações incompletas.

  if (erro) {
    return res.status(400).json({ mensagem: erro });
  }

  // Cria um novo objeto contendo as informações atualizadas.
  //
  // O ID recebido na URL é mantido.
  // Isso é importante porque estamos modificando um registro
  // existente, e não cadastrando um novo contato.
  //
  // Os demais campos recebem os valores enviados no Body.
  //
  // String() converte os valores para texto e trim()
  // remove os espaços em branco das extremidades.

  const contatoAtualizado = {
    id,
    nome: String(req.body.nome).trim(),
    telefone: String(req.body.telefone).trim(),
    email: String(req.body.email).trim()
  };

  // Substitui o objeto antigo pelo objeto atualizado.
  //
  // contatos[indice] acessa diretamente a posição do contato
  // que localizamos anteriormente com findIndex().
  //
  // A atribuição substitui todos os dados anteriores
  // pelos novos valores recebidos.
  //
  // O identificador permanece o mesmo.

  contatos[indice] = contatoAtualizado;

  // Envia a resposta HTTP 200 (OK).
  //
  // A atualização foi realizada com sucesso.
  //
  // A resposta apresenta uma mensagem de confirmação
  // e o objeto contendo os dados atualizados.

  res.status(200).json({
    mensagem: 'Contato atualizado com sucesso.',
    contato: contatoAtualizado
  });
});


// ============================================================
// 9. DELETE - EXCLUIR UM CONTATO
// ============================================================

// Cria uma rota utilizando o método HTTP DELETE.
//
// O endereço recebe o ID do contato que deverá ser excluído.
//
// Exemplo:
// DELETE /contatos/2
//
// DELETE é o método HTTP utilizado para solicitar
// a remoção de um recurso.

app.delete('/contatos/:id', (req, res) => {

  // Recupera o identificador informado na URL.
  //
  // Number() converte o parâmetro de texto para número,
  // permitindo compará-lo com os IDs armazenados no array.

  const id = Number(req.params.id);

  // Utiliza findIndex() para localizar a posição do contato
  // que deverá ser removido.
  //
  // O método percorre o array comparando os IDs.
  //
  // Se encontrar o contato, retorna sua posição.
  // Caso contrário, retorna -1.

  const indice = contatos.findIndex((item) => item.id === id);

  // Verifica se a posição retornada é -1.
  //
  // Se for, significa que o contato solicitado não existe.
  //
  // Retornamos HTTP 404 para informar que o recurso
  // não foi encontrado.

  if (indice === -1) {
    return res.status(404).json({ mensagem: 'Contato não encontrado.' });
  }

  // Remove o contato do array utilizando o método splice().
  //
  // O splice() modifica diretamente o array original.
  //
  // Primeiro argumento: índice em que a remoção começará.
  // Segundo argumento: quantidade de elementos que serão removidos.
  //
  // splice(indice, 1) significa:
  // Remover um elemento a partir da posição indicada.
  //
  // O método splice() retorna um array contendo os elementos
  // removidos. Como removemos apenas um contato, utilizamos [0]
  // para recuperar diretamente o objeto excluído.
  //
  // Armazenamos esse objeto em contatoRemovido para poder
  // apresentá-lo na resposta enviada ao cliente.

  const contatoRemovido = contatos.splice(indice, 1)[0];

  // Envia a resposta HTTP 200 (OK).
  //
  // O servidor informa que a exclusão foi realizada com sucesso.
  //
  // A resposta contém:
  // 1. Uma mensagem confirmando a exclusão.
  // 2. Os dados do contato que acabou de ser removido.
  //
  // Dessa forma, o cliente consegue identificar qual registro
  // foi excluído da lista.

  res.status(200).json({
    mensagem: 'Contato excluído com sucesso.',
    contato: contatoRemovido
  });
});


// ============================================================
// 10. CONFIGURAÇÃO E INICIALIZAÇÃO DO SERVIDOR
// ============================================================

// Declara a constante PORTA e atribui o valor 3000.
//
// Uma porta é um canal de comunicação utilizado pelo sistema
// operacional para direcionar conexões de rede a uma aplicação.
//
// Neste projeto, nosso servidor receberá requisições
// através da porta 3000.

const PORTA = 3000;

// Utiliza app.listen() para iniciar o servidor Express.
//
// O método listen() recebe dois argumentos:
//
// 1. PORTA:
//    Indica em qual porta o servidor deverá funcionar.
//
// 2. Função de callback:
//    É executada quando o servidor começa a aceitar conexões.
//
// A expressão () => {} representa uma arrow function,
// ou seja, uma função de seta do JavaScript.
//
// Quando o servidor iniciar, o console.log() apresentará
// uma mensagem no terminal informando o endereço de acesso.

app.listen(PORTA, () => {

  // Exibe no terminal o endereço em que a API está funcionando.
  //
  // Utilizamos template string (crase) para inserir o valor
  // da constante PORTA diretamente no texto.
  //
  // O ${PORTA} é uma interpolação de variável.
  //
  // Como PORTA vale 3000, será exibido:
  // Servidor disponível em http://localhost:3000

  console.log(`Servidor disponível em http://localhost:${PORTA}`);

});