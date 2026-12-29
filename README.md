# 🎬 Cinetag

Catálogo interativo de filmes de Alfred Hitchcock desenvolvido com React.

O projeto teve como base um curso de React da Alura e foi expandido para fins de aprendizado, com TypeScript, integração com o TMDB, favoritos, página de trailer e uma API própria que protege o token de acesso.

## 🛠️ Tecnologias utilizadas

- React
- TypeScript e JavaScript
- Vite
- React Router DOM
- Context API
- CSS Modules
- API do TMDB
- Node.js e Express (API própria, em repositório separado)
- Render (hospedagem da API)

## 🚀 Funcionalidades

- Listagem de filmes de Alfred Hitchcock
- Favoritos com Context API
- Página de cada filme com trailer do YouTube
- Informações em português: título, sinopse, avaliação TMDB, gêneros, duração, diretor, elenco e ano
- Página para rotas não encontradas

## 🔌 Como a integração funciona

```txt
Front-end (React)  →  cinetag-api (Express, no Render)  →  TMDB
                        o token fica somente aqui
```

O front não precisa de token nem de arquivo `.env`.

- API publicada: `https://cinetag-api-fkga.onrender.com`
- Repositório da API: https://github.com/BruBF/cinetag-api

## ⚙️ Como iniciar

Pré-requisito: Node.js 20.19+ ou 22.12+.

```bash
git clone https://github.com/BruBF/cinetag.git
cd cinetag
npm install
npm run dev
```

Acesse `http://localhost:3000`.

> A API usa o plano gratuito do Render. Após um período sem uso, o primeiro carregamento pode levar cerca de um minuto.

> Algumas redes corporativas bloqueiam `image.tmdb.org`. Nesse caso, as capas não aparecem.

### Usar uma API local (opcional)

Com a `cinetag-api` rodando no computador, crie um `.env` na raiz do front e reinicie o projeto:

```env
VITE_API_URL=http://localhost:3000
```

Como a API e o front usam a porta 3000 por padrão, inicie a API em outra porta (por exemplo, `PORT=3001`) e ajuste a URL acima.

### Verificar os tipos

```bash
npx tsc --noEmit
```

## 📁 Estrutura do projeto

```txt
src
├── components
├── contextos
├── interface
│   ├── Movie.ts
│   ├── TmdbInterface.ts
│   └── movieMapper.ts
├── pages
├── services
│   └── tmdbService.ts
├── stores
├── index.js
├── routes.js
└── vite-env.d.ts
```

## 🎯 Aprendizados

- Componentização e props
- Hooks e Context API
- Tipagem com interfaces no TypeScript
- Conversão dos dados da API para o formato do app
- Rotas com React Router DOM
- Criação e publicação de uma API com Express
- Proteção de tokens com variáveis de ambiente

## 🚧 Próximas melhorias

- Capa substituta quando a imagem não carregar
- Informações sobre onde assistir
- Deploy do front-end

## 👩‍💻 Autora

Bruna Borges Freire

GitHub: https://github.com/BruBF

## 📚 Créditos

Projeto desenvolvido a partir do curso "React: praticando React com JS" da Alura e expandido com funcionalidades próprias.

Dados e imagens fornecidos pelo [TMDB](https://www.themoviedb.org).
