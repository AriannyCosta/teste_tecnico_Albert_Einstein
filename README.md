# Suíte Conduit — UI e API

Testes de integração entre a interface [Conduit](https://conduit.bondaracademy.com) e a API `https://conduit-api.bondaracademy.com/api`, em Cypress e TypeScript.
Não há `.env`. As URLs ficam no `cypress.config.ts`.

## Pré-requisitos

- Node.js 20 ou superior
- npm

## Instalação

```bash
npm ci
npx cypress install
```

`npm ci` instala o Cypress declarado no projeto. `npx cypress install` baixa o binário usado para abrir o browser, se necessário.

## Execução

```bash
npx cypress run
```

Modo interativo:

```bash
npx cypress open
```

Com o browser visível:

```bash
npx cypress run --headed --browser chrome
```

## Cenários

| Comportamento | Arquivo |
| --- | --- |
| Cadastro, login com JWT e senha inválida | `cypress/e2e/api/auth.cy.ts` |
| Contrato do artigo, título só com espaços e criação sem token | `cypress/e2e/api/articles.cy.ts` |
| Publicação pela interface, feed e erro 500 | `cypress/e2e/ui/editor.cy.ts` |
| Dados únicos e `DELETE` no `afterEach` | `cypress/support/cleanup.ts` |

## Arquitetura

A interface usa Page Object Model. O teste de tela, em `cypress/e2e/ui/editor.cy.ts`, não procura campo nem botão, ele chama os objetos de `cypress/support/pages/`.
A API fica fora dessa estrutura. Os testes em `cypress/e2e/api/` não usam página. Eles chamam `cypress/support/api/client.ts`, que fala com a API por `cy.request`: cadastro, login, criar e apagar artigo. O teste de tela usa esse cliente só para cadastrar o usuário e obter o token.

## Decisões para evitar teste instável

Não há espera fixa: a publicação só continua depois da resposta do `POST`.
Os elementos são achados por `role`, `placeholder` ou texto visível.
O artigo novo é conferido no Global Feed, e o endereço usa o identificador devolvido pela API.
O token entra no navegador antes da página carregar. Cada execução cria usuário e artigo novos e apaga o artigo no fim.
