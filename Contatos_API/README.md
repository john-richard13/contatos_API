# API de Contatos — Node.js e Express

Projeto desenvolvido conforme a atividade: a primeira versão da API utiliza uma lista de contatos armazenada na memória do programa, sem banco de dados.

## Tecnologias

- Node.js
- Express.js
- JavaScript
- Postman para testes

Nenhum banco de dados é utilizado nesta etapa.

## Estrutura de um contato

Cada contato possui os seguintes campos:

```json
{
  "id": 1,
  "nome": "Ana Souza",
  "telefone": "(11) 98765-4321",
  "email": "ana.souza@email.com"
}
```

O campo `id` é gerado automaticamente pela API durante o cadastro.

## Como executar no Visual Studio Code

### 1. Instalar o Node.js

Caso o Node.js ainda não esteja instalado:

1. Acesse `https://nodejs.org`.
2. Baixe a versão LTS.
3. Instale mantendo as opções padrão.
4. Feche e abra novamente o VS Code.

Para confirmar a instalação, abra o terminal do VS Code com ``Ctrl + ` `` e execute:

```bash
node -v
npm -v
```

Se os números das versões aparecerem, o ambiente está pronto.

### 2. Criar e abrir a pasta do projeto

Crie uma pasta chamada `contatos-api` e abra essa pasta no VS Code.

### 3. Criar os arquivos

Copie os arquivos deste projeto para a pasta:

- `package.json`
- `server.js`
- `.gitignore`

### 4. Instalar as dependências

No terminal do VS Code, execute:

```bash
npm install
```

Esse comando baixa o Express e cria a pasta `node_modules`.

### 5. Iniciar o servidor

Execute:

```bash
npm start
```

A seguinte mensagem deve aparecer:

```text
Servidor disponível em http://localhost:3000
```

Deixe o terminal aberto enquanto os testes forem realizados.

Para encerrar o servidor, use `Ctrl + C`.

## Rotas disponíveis

| Verbo HTTP | Rota | Funcionalidade |
|---|---|---|
| GET | `/contatos` | Listar contatos |
| GET | `/contatos/:id` | Consultar um contato |
| POST | `/contatos` | Cadastrar contato |
| PUT | `/contatos/:id` | Atualizar contato |
| DELETE | `/contatos/:id` | Excluir contato |

Também existe a rota auxiliar `GET /`, que apresenta a mensagem inicial da API.

## Guia prático de testes no Postman

Crie uma nova requisição para cada item abaixo. Em todas, utilize a URL `http://localhost:3000` com o servidor em execução.

### 1. Listar contatos — GET `/contatos`

1. Abra o Postman.
2. Crie uma nova requisição `GET`.
3. Informe a URL:

```text
http://localhost:3000/contatos
```

4. Clique em **Send**.
5. Devem aparecer os três contatos iniciais.

**Captura sugerida:** mostre o verbo GET, a URL, o código `200 OK` e a resposta JSON.

### 2. Consultar um contato — GET `/contatos/1`

1. Crie uma nova requisição `GET`.
2. Informe:

```text
http://localhost:3000/contatos/1
```

3. Clique em **Send**.
4. Deve aparecer somente o contato de ID 1.

**Captura sugerida:** mostre o verbo GET, a URL com `/1`, o código `200 OK` e o contato retornado.

### 3. Cadastrar contato — POST `/contatos`

1. Crie uma nova requisição `POST`.
2. Informe:

```text
http://localhost:3000/contatos
```

3. Selecione a guia **Body**.
4. Selecione **raw**.
5. No menu ao lado de `raw`, escolha **JSON**.
6. Cole o seguinte conteúdo:

```json
{
  "nome": "Mariana Oliveira",
  "telefone": "(41) 99876-1234",
  "email": "mariana.oliveira@email.com"
}
```

7. Clique em **Send**.
8. Deve aparecer o código `201 Created` e o novo contato com um ID gerado.

**Captura sugerida:** mostre o verbo POST, a URL, a guia Body com o JSON, o código `201 Created` e o contato cadastrado.

### 4. Atualizar contato — PUT `/contatos/1`

1. Crie uma nova requisição `PUT`.
2. Informe:

```text
http://localhost:3000/contatos/1
```

3. Na guia **Body**, selecione **raw** e o formato **JSON**.
4. Cole:

```json
{
  "nome": "Ana Souza Atualizada",
  "telefone": "(11) 91234-0000",
  "email": "ana.atualizada@email.com"
}
```

5. Clique em **Send**.
6. Deve aparecer o código `200 OK` e os novos dados do contato.

**Captura sugerida:** mostre o verbo PUT, a URL com `/1`, o JSON do Body e a resposta atualizada.

### 5. Excluir contato — DELETE `/contatos/2`

1. Crie uma nova requisição `DELETE`.
2. Informe:

```text
http://localhost:3000/contatos/2
```

3. Clique em **Send**.
4. Deve aparecer o código `200 OK` e uma mensagem de exclusão.

**Captura sugerida:** mostre o verbo DELETE, a URL com `/2`, o código `200 OK` e a mensagem de sucesso.

### 6. Confirmar a exclusão

Repita a requisição:

```text
GET http://localhost:3000/contatos
```

O contato de ID 2 não deve mais aparecer na lista.

**Captura sugerida:** mostre a lista final, sem o contato excluído.

## Teste de rota inexistente

Para demonstrar o tratamento de erro:

```text
GET http://localhost:3000/contatos/999
```

O resultado esperado é:

```json
{
  "mensagem": "Contato não encontrado."
}
```

## Nomes sugeridos para os arquivos de captura

- `01-get-listar-contatos.png`
- `02-get-consultar-contato.png`
- `03-post-cadastrar-contato.png`
- `04-put-atualizar-contato.png`
- `05-delete-excluir-contato.png`
- `06-get-lista-final.png`

## Resumo para explicar o funcionamento da API

Esta API foi desenvolvida com Node.js e Express. O Express cria o servidor HTTP, recebe as requisições e direciona cada uma para a rota correspondente. As informações ficam armazenadas em uma lista na memória do programa. Por isso, todos os dados são temporários: quando o servidor é encerrado, as alterações feitas são perdidas. As rotas GET listam e consultam contatos, POST cadastra, PUT atualiza e DELETE remove um contato pelo seu ID. O Postman é utilizado para enviar essas requisições e visualizar as respostas em JSON.

## Observações importantes

- A porta configurada é `3000`.
- Não altere manualmente o campo `id` no cadastro.
- Não envie a pasta `node_modules` no material final.
- Se o arquivo for compactado, mantenha `package.json`, `server.js`, `.gitignore`, `package-lock.json`, as capturas e a documentação.
- Quem receber o projeto pode executar `npm install` e depois `npm start` para recriar o ambiente.

## Erro de porta ocupada

Se aparecer `EADDRINUSE: address already in use :::3000`, significa que outro processo está utilizando a porta.

No terminal do VS Code:

```bash
Ctrl + C
```

Tente iniciar novamente. Se persistir, encerre o processo que está usando a porta ou reinicie o computador.

## Explicação sobre a ausência de banco de dados

Esta implementação segue exatamente a primeira etapa solicitada: a persistência ocorre apenas em memória. Bancos como PostgreSQL ou serviços como o Neon são assuntos teóricos e não fazem parte desta versão. Portanto, não há arquivo de configuração de banco, conexão SQL ou dependência de banco de dados neste projeto.
