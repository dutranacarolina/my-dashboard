# BTS Dashboard 🎵

Dashboard desenvolvido como projeto da UC15 do curso do Senac, com o tema BTS.

O objetivo é organizar músicas em uma interface simples, moderna e responsiva.

## 🚀 Funcionalidades

- Listar músicas.
- Cadastrar novas músicas.
- Editar e excluir músicas.
- Marcar músicas como favoritas.
- Pesquisar músicas pelo nome.
- Filtrar músicas por categoria.
- Salvar os dados no navegador usando LocalStorage.
- Exibir um gráfico com a duração das músicas.
- Buscar músicas e capas através da API do iTunes.
- Exibir estados de carregamento e erro da API.

## 🖥️ Tecnologias utilizadas

- React
- Vite
- JavaScript
- Tailwind CSS
- React Router
- Context API
- LocalStorage
- iTunes Search API
- Oxlint
- Git e GitHub
- Netlify

## 📸 Visualização do projeto

![BTS Dashboard](docs/screenshot.png)

**Acesse o projeto:** [Link do dashboard no Netlify](COLOQUE_AQUI_O_LINK_DO_NETLIFY)

## ⚙️ Como executar o projeto

### Pré-requisitos

- Node.js instalado.
- npm instalado.

### Instalação

Clone o repositório:

```bash
git clone https://github.com/dutranacarolina/my-dashboard.git
```

Entre na pasta:

```bash
cd my-dashboard
```

Instale as dependências:

```bash
npm install
```

Crie o arquivo `.env` a partir do exemplo:

No PowerShell:

```powershell
Copy-Item .env.example .env
```

Inicie o projeto:

```bash
npm run dev
```

## 🔑 Variáveis de ambiente

O projeto utiliza a variável `VITE_API_URL` para configurar a URL da API do iTunes.

Exemplo:

```env
VITE_API_URL=https://itunes.apple.com/search?term=BTS&entity=song&limit=5
```

O arquivo `.env` não deve ser enviado ao GitHub. Utilize o `.env.example` como modelo.

## 📋 Scripts disponíveis

| Comando | Descrição |
|---|---|
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Gera a versão de produção |
| `npm run preview` | Visualiza a versão de produção |
| `npm run lint` | Verifica possíveis problemas no código |

## 👩‍💻 Autora

Desenvolvido por **Ana** — UC15 — Senac.

[Repositório no GitHub](https://github.com/dutranacarolina/my-dashboard)