# Frequência de Letras 📊

Uma aplicação web moderna e responsiva para contar a frequência de cada letra em um texto fornecido, desenvolvida com React, Vite e Material UI.

## ✨ Funcionalidades

- **Contagem em Tempo Real:** Veja a frequência das letras mudar instantaneamente enquanto você digita.
- **Normalização de Caracteres:** O sistema converte automaticamente letras acentuadas (ex: á, é, í, ó, ú) para suas versões sem acento para uma contagem consolidada.
- **Visualização Clara:** Resultados apresentados em cartões organizados pela frequência (do maior para o menor).
- **Persistência de Dados:** Salve seus textos e resultados no armazenamento local (`localStorage`) para consulta posterior.
- **Histórico de Itens Salvos:** Gerencie e visualize textos salvos anteriormente.
- **Interface Responsiva:** Otimizada para dispositivos móveis e desktop.
- **Design Moderno:** Interface limpa e agradável utilizando Material UI e efeitos de transparência (Glassmorphism).

## 🚀 Tecnologias Utilizadas

- [React 19](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [Material UI (MUI)](https://mui.com/)
- [React Router DOM](https://reactrouter.com/)
- [Emotion](https://emotion.sh/) (para estilização)

## 📦 Como Executar o Projeto

### Pré-requisitos

Certifique-se de ter o [Node.js](https://nodejs.org/) instalado em sua máquina.

### Passo a Passo

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/seu-usuario/contador-letras.git
   ```

2. **Acesse o diretório do projeto:**
   ```bash
   cd contador-letras
   ```

3. **Instale as dependências:**
   ```bash
   npm install
   ```

4. **Inicie o servidor de desenvolvimento:**
   ```bash
   npm run dev
   ```

5. **Acesse a aplicação:**
   Abra o seu navegador e vá para `http://localhost:5173` (ou a porta indicada no terminal).

## 🛠️ Scripts Disponíveis

- `npm run dev`: Inicia o servidor de desenvolvimento.
- `npm run build`: Cria a versão de produção do projeto na pasta `dist`.
- `npm run lint`: Executa o ESLint para verificar erros no código.
- `npm run preview`: Visualiza a versão de produção localmente.

## 📂 Estrutura do Projeto

```text
src/
├── assets/         # Recursos estáticos
├── components/     # Componentes reutilizáveis (Navbar, Cards, etc.)
├── pages/          # Páginas da aplicação (Home, SavedItens, About)
├── App.jsx         # Configuração de rotas e layout principal
└── main.jsx        # Ponto de entrada da aplicação
```

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.
