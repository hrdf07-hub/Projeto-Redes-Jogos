# Projeto Final — Redes de Comunicação (Módulo 5)

## 1. Tema, aluno e funcionalidades

**Tema:** coleção de jogos favoritos.

**Aluno:** Hugo Nunes Duarte Figueiredo

**Trabalho realizado individualmente.** O enunciado fornecido está organizado para trabalho em pares. A realização individual deve ser confirmada com o professor, porque esta versão não inventa um segundo aluno, commits de outra pessoa nem uma revisão de colega.

**Funcionalidades implementadas:**
- Consultar a coleção de jogos através de `GET /api/jogos`.
- Adicionar um jogo através de `POST /api/jogos`.
- Apagar um jogo através de `DELETE /api/jogos/:id`.
- Pesquisar jogos pelo nome.
- Filtrar jogos pela plataforma.
- Guardar alterações no ficheiro `server/jogos.json`.

## 2. Como executar o projeto

É necessário instalar o Node.js.

Extrair o ZIP e abrir a pasta `Projeto-Redes-Hugo-Nunes-Duarte-Figueiredo` no Visual Studio Code.

### Terminal 1 — servidor Express

Na pasta principal do projeto, abrir um terminal e executar:

```powershell
cd server
npm.cmd install
npm.cmd run dev
```

Quando aparecer `Servidor iniciado em http://localhost:3001`, deixar este terminal aberto.

### Terminal 2 — aplicação React

Abrir um segundo terminal no VS Code (botão `+` na zona Terminal). A partir da pasta principal do projeto, executar:

```powershell
cd client
npm.cmd install
npm.cmd run dev
```

Abrir no navegador o endereço indicado pelo Vite, normalmente `http://localhost:5173`.

**Importante:** manter os dois terminais abertos enquanto se utiliza a aplicação.

## 3. API — contrato

Cada jogo utiliza os seguintes campos:

```json
{
  "id": 1,
  "name": "Minecraft",
  "platform": "PC",
  "hours": 120
}
```

### GET `/api/jogos`
- Não recebe corpo.
- Responde `200` com a lista de jogos.
- Em caso de erro de leitura, responde `500` com um objeto `{ "error": "..." }`.

### POST `/api/jogos`
- Recebe `name` (texto obrigatório), `platform` (opção obrigatória) e `hours` (número igual ou superior a zero).
- Se os dados forem inválidos, responde `400` com `{ "error": "..." }`.
- Se forem válidos, cria um ID novo, guarda o jogo em `server/jogos.json` e responde `201` com o jogo criado.

### DELETE `/api/jogos/:id`
- Recebe o ID do jogo no endereço.
- Se o jogo existir, remove-o, guarda o ficheiro JSON e responde `204`.
- Se não existir, responde `404` com `{ "error": "Jogo não encontrado." }`.

**Campo de escolha:** `platform` — PC, PlayStation, Xbox ou Nintendo Switch.

O servidor lê os cinco jogos iniciais do ficheiro JSON quando arranca. As alterações são gravadas no mesmo ficheiro.

## 4. Revisão e validação

O projeto foi desenvolvido individualmente por Hugo Nunes Duarte Figueiredo. Não existe revisão de um colega, porque não houve segundo elemento no grupo. Esta condição deve ser comunicada ao professor e deve ser seguida a alternativa que ele indicar.

**Autoavaliação técnica a realizar depois dos testes:**
- Confirmar que a lista inicial aparece no browser.
- Confirmar que a criação de um jogo válido responde `201`.
- Confirmar que a criação sem nome ou com horas inválidas responde `400`.
- Confirmar que apagar um jogo existente responde `204`.
- Confirmar que apagar um ID inexistente responde `404`.
- Reiniciar o servidor e confirmar que os jogos adicionados/apagados continuam refletidos no JSON.

## 5. Registo de trabalho

Preencher com as datas e tarefas que realmente foram realizadas. Não inventar datas nem commits.

| Dia/data | Aluno | Trabalho realizado | Bloqueio e resolução |
|---|---|---|---|
| [preencher] | Hugo Nunes Duarte Figueiredo | [descrever o trabalho real] | [descrever se existiu] |
| [preencher] | Hugo Nunes Duarte Figueiredo | [descrever o trabalho real] | [descrever se existiu] |
| [preencher] | Hugo Nunes Duarte Figueiredo | [descrever o trabalho real] | [descrever se existiu] |

**Utilização de IA:** Usei o ChatGPT como apoio para compreender erros, organizar o código e preparar a documentação. Devo conseguir explicar e alterar o código durante a defesa.

## Testes para a demonstração

1. Abrir a aplicação com os dois servidores ligados e confirmar que aparecem os cinco jogos.
2. Adicionar um jogo com nome, plataforma e horas válidas.
3. Tentar adicionar um jogo sem nome e confirmar a mensagem de validação.
4. Reiniciar o servidor e confirmar que o jogo adicionado continua na lista.
5. Pesquisar pelo nome de um jogo.
6. Filtrar a lista por plataforma.
7. Apagar um jogo e confirmar que desaparece.
8. Tentar apagar novamente o mesmo ID e confirmar o erro `404`.
