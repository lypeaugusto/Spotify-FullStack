# Spotify FullStack 🎧

Aplicação full stack inspirada no Spotify, construída para praticar o ciclo
completo de um produto web: interface em React consumindo uma API própria em
Node.js/Express, com os dados persistidos no MongoDB.

## Arquitetura

```
Spotify-FullStack/
├── front-end/   # React + Vite (interface, rotas com React Router)
├── back-end/    # Node.js + Express (API REST) + MongoDB
└── package.json # scripts que orquestram os dois lados
```

- **Front-end**: React 19 com Vite, React Router para navegação entre telas,
  Axios para consumir a API e Font Awesome para os ícones.
- **Back-end**: API REST em Express, com CORS habilitado e conexão com o
  MongoDB pelo driver oficial.
- **Banco de dados**: MongoDB.

## Tecnologias

- React, Vite e React Router
- Node.js e Express
- MongoDB
- Axios

## Como rodar

Pré-requisitos: Node.js instalado e uma instância do MongoDB acessível
(local ou Atlas).

1. Clone o repositório:
   ```bash
   git clone https://github.com/lypeaugusto/Spotify-FullStack.git
   cd Spotify-FullStack
   ```
2. Instale as dependências e gere o build do front-end:
   ```bash
   npm run build
   ```
3. Suba o back-end (que também serve o front-end compilado):
   ```bash
   npm start
   ```

Para desenvolver o front-end com recarregamento automático, rode
`npm run dev` dentro da pasta `front-end`.

## O que aprendi

- Separar responsabilidades entre front-end e back-end e fazê-los conversar
  por uma API REST
- Modelar e consultar dados no MongoDB a partir do Express
- Organizar um monorepo simples com scripts que instalam e sobem os dois
  lados do projeto

## Autor

Felype Augusto — [GitHub](https://github.com/lypeaugusto)
