# Match Adoção --- Backend

API REST do sistema **Match Adoção**, uma aplicação para aproximar
instituições de proteção animal e pessoas interessadas em adotar
animais.

O backend é responsável por autenticação, autorização, validação das
informações, regras de negócio e comunicação com o banco de dados.

## Tecnologias utilizadas

-   **Node.js** --- ambiente de execução.
-   **TypeScript** --- linguagem utilizada no desenvolvimento.
-   **Express** --- criação do servidor HTTP e das rotas da API.
-   **PostgreSQL** --- banco de dados relacional.
-   **Prisma ORM** --- acesso ao banco de dados e gerenciamento do
    schema e das migrations.
-   **JWT (JSON Web Token)** --- autenticação baseada em tokens.
-   **bcryptjs** --- geração e verificação de hashes de senhas.
-   **Zod** --- validação dos dados recebidos pela API.
-   **Swagger** --- documentação interativa da API.
-   **Vitest** --- execução dos testes automatizados.

## Funcionalidades

-   Autenticação de usuários.
-   Controle de acesso conforme o perfil do usuário: `ADMIN`,
    `INSTITUICAO` e `ADOTANTE`.
-   Cadastro e gerenciamento de instituições.
-   Cadastro e gerenciamento de animais.
-   Cadastro e gerenciamento de adotantes.
-   Cadastro e gerenciamento de vacinas.
-   Associação de vacinas aos animais.
-   Criação e gerenciamento de solicitações de adoção (*matches*).
-   Controle do status das solicitações.
-   Documentação da API com Swagger.

## Organização do projeto

A estrutura principal do backend é organizada por responsabilidades:

``` text
.
├── prisma/
│   └── migrations/          # Histórico de alterações do banco de dados
├── src/
│   ├── config/              # Configurações da aplicação
│   ├── middlewares/         # Autenticação, autorização e outros middlewares
│   ├── modules/             # Módulos da aplicação
│   │   ├── auth/
│   │   ├── instituicao/
│   │   ├── animal/
│   │   ├── vacina/
│   │   ├── animalVacina/
│   │   ├── adotante/
│   │   └── match/
│   ├── generated/           # Código gerado pelo Prisma
│   ├── app.ts               # Configuração do Express e registro das rotas
│   ├── prisma.ts            # Instância e configuração do Prisma
│   └── server.ts            # Inicialização do servidor
├── tests/                   # Testes automatizados
├── .env.example             # Exemplo das variáveis de ambiente
├── prisma.config.ts         # Configuração do Prisma
├── tsconfig.json            # Configuração do TypeScript
├── tsconfig.build.json      # Configuração específica da compilação
└── package.json             # Dependências e scripts
```

Cada módulo de negócio utiliza, conforme necessário, arquivos separados
para rotas (`routes`), controladores (`controller`), serviços
(`service`), repositórios (`repository`) e validações (`schema`).

### Responsabilidade das camadas

-   **Routes:** definem os endpoints e associam cada rota aos
    middlewares e controladores.
-   **Controller:** recebe a requisição HTTP, chama o serviço
    correspondente e envia a resposta.
-   **Service:** concentra as regras de negócio.
-   **Repository:** organiza as operações de consulta e persistência dos
    dados.
-   **Schema:** valida os dados de entrada com Zod.
-   **Middleware:** executa verificações intermediárias, como
    autenticação e autorização.

Essa divisão ajuda a manter o código organizado e facilita a manutenção.

## Requisitos

Antes de executar o projeto, tenha instalado:

-   Node.js e npm.
-   PostgreSQL.
-   Git (opcional, para clonar o repositório).

## Configuração do ambiente

1.  Clone o repositório e entre na pasta do backend:

    ``` bash
    git clone <URL_DO_REPOSITORIO>
    cd daw2
    ```

2.  Instale as dependências:

    ``` bash
    npm install
    ```

3.  Crie um banco de dados PostgreSQL para a aplicação e, se for
    executar os testes de integração, outro banco para testes.

4.  Crie um arquivo `.env` na raiz do backend, utilizando `.env.example`
    como referência:

    ``` env
    DATABASE_URL="postgresql://USUARIO:SENHA@localhost:5432/match_adocao?schema=public"
    DATABASE_URL_TEST="postgresql://USUARIO:SENHA@localhost:5432/match_adocao_test?schema=public"
    JWT_SECRET="SUBSTITUA_POR_UM_SEGREDO_SEGURO"
    PORT=3000
    ```

    Ajuste usuário, senha, porta e nomes dos bancos conforme a
    configuração local do PostgreSQL. Não compartilhe o arquivo `.env`
    nem envie credenciais reais ao GitHub.

5.  Gere o cliente do Prisma:

    ``` bash
    npm run db:generate
    ```

6.  Execute as migrations para criar/atualizar a estrutura do banco:

    ``` bash
    npm run db:migrate
    ```

## Executando em desenvolvimento

Inicie o servidor com:

``` bash
npm run dev
```

Por padrão, a API utiliza a porta `3000` (ou a porta definida em
`PORT`).

## Scripts disponíveis

  -----------------------------------------------------------------------
  Comando                             Descrição
  ----------------------------------- -----------------------------------
  `npm run dev`                       Inicia o servidor em modo de
                                      desenvolvimento, com
                                      reinicialização automática.

  `npm run build`                     Compila o TypeScript para
                                      JavaScript na pasta `dist`.

  `npm start`                         Executa a versão compilada em
                                      `dist/server.js`.

  `npm run typecheck`                 Verifica os tipos TypeScript sem
                                      gerar arquivos.

  `npm test`                          Executa os testes automatizados com
                                      Vitest.

  `npm run test:coverage`             Executa os testes com relatório de
                                      cobertura.

  `npm run test:watch`                Executa os testes em modo de
                                      observação.

  `npm run db:generate`               Gera o cliente do Prisma.

  `npm run db:migrate`                Executa o fluxo de migrations de
                                      desenvolvimento do Prisma.
  -----------------------------------------------------------------------

## Documentação da API

Com o backend em execução, acesse a documentação interativa do Swagger
em:

<http://localhost:3000/api-docs>

A documentação apresenta os endpoints e permite enviar requisições para
a API.

## Principais recursos da API

As rotas são agrupadas por recurso:

  Prefixo             Recurso
  ------------------- -------------------------------------
  `/auth`             Autenticação e registro de adotante
  `/instituicoes`     Instituições
  `/animais`          Animais
  `/vacinas`          Vacinas
  `/animal-vacinas`   Associação entre animais e vacinas
  `/adotantes`        Adotantes
  `/matches`          Solicitações de adoção

As operações disponíveis em cada recurso dependem das regras de
autorização e dos métodos HTTP definidos nas rotas.

## Perfis de acesso

O sistema possui três perfis principais:

-   **ADMIN:** realiza operações administrativas, conforme as permissões
    implementadas.
-   **INSTITUICAO:** gerencia os recursos vinculados à instituição e
    acompanha solicitações relacionadas aos seus animais.
-   **ADOTANTE:** realiza o cadastro como adotante, consulta animais e
    solicita adoção.

As rotas protegidas utilizam token JWT enviado no cabeçalho HTTP:

``` http
Authorization: Bearer SEU_TOKEN
```

## Testes

Os testes automatizados são executados com Vitest:

``` bash
npm test
```

Para executar com relatório de cobertura:

``` bash
npm run test:coverage
```

Os testes de integração dependem de um banco de dados de testes
configurado em `DATABASE_URL_TEST`. Utilize um banco separado do banco
de desenvolvimento para evitar alterações acidentais nos dados da
aplicação.

## Compilação para execução

Para gerar a versão JavaScript:

``` bash
npm run build
```

Depois, execute:

``` bash
npm start
```

A compilação utiliza `tsconfig.build.json` e gera os arquivos na pasta
`dist/`. Essa pasta é um artefato gerado e não precisa ser versionada.

## Observações

-   Mantenha as credenciais e os segredos apenas no arquivo `.env`.
-   Não versione `node_modules/`, `dist/` ou arquivos de cobertura.
-   Ao alterar o schema do Prisma, gere e aplique a migration
    correspondente e atualize o cliente quando necessário.
-   O frontend deve apontar para a URL em que a API está sendo
    executada.