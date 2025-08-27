# @PIPEDRIVE-BLING

## Descrição

Este projeto é um teste técnico aplicado pela LinkApi. O objetivo é criar pedidos de vendas no Bling a partir de negócios (deals) ganhos no Pipedrive, integrando ambas as plataformas via suas APIs.

A aplicação foi desenvolvida em Node.js, utilizando arquitetura modular, injeção de dependências com Awilix, validação com Ajv, autenticação JWT, MongoDB como banco de dados e RxJS para manipulação reativa de dados.

---

## Funcionalidades

- **Autenticação de usuários** (signup/signin) com JWT.
- **Criação automática de pedidos no Bling** a partir de negócios ganhos no Pipedrive.
- **Relatórios de pedidos** agrupados por data.
- **Validação de dados** via middlewares.
- **Logs estruturados** com Winston.
- **Cobertura de erros** com handlers customizados.

---

## Estrutura do Projeto

```
src/
  app/
    controllers/      # Controllers das rotas
    services/         # Serviços de integração e regras de negócio
    repositories/     # Repositórios de acesso ao banco
    collections/      # Modelos das coleções do MongoDB
    middlewares/      # Middlewares de validação e autenticação
    support/          # Utilitários, handlers e logger
    schemas/          # Schemas de validação do MongoDB
    ...
  config/             # Configurações de ambiente e integrações
  container.js        # Injeção de dependências (Awilix)
index.js              # Ponto de entrada da aplicação
```

---

## Pré-requisitos

- Node.js >= 12.x
- MongoDB (Atlas ou local)
- Conta e tokens válidos do Pipedrive e Bling

---

## Configuração

1. Copie o arquivo `.env.example` para `.env` e preencha com suas credenciais:

```sh
cp .env.example .env
```

2. Instale as dependências:

```sh
npm install
```

---

## Execução

### Ambiente de Desenvolvimento

```sh
npm run dev
```

### Ambiente de Produção

```sh
npm start
```

---

## Testes

- **Testes unitários:**  
  ```sh
  npm run test:unit
  ```
- **Testes end-to-end:**  
  ```sh
  npm run test:e2e
  ```

---

## Endpoints Principais

- `POST /user/signup` — Cadastro de usuário
- `POST /user/signin` — Login e obtenção do token JWT
- `GET /order/crm` — Criação de pedidos no Bling a partir de deals ganhos (requer autenticação)
- `GET /order/report` — Relatório de pedidos (requer autenticação)

---

## Observações

- O projeto utiliza autenticação JWT RS256. As chaves estão em `resources/keys/jwt/`.
- Para rodar localmente, é necessário configurar variáveis de ambiente para tokens do Pipedrive e Bling.
- O código segue boas práticas de modularização, injeção de dependências e tratamento de erros.

---

## Autor

Rafael Oliveira

---

## Licença

MIT