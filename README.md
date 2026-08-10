# Controle para Biblioteca em JS

## Sobre o projeto

Sistema de gerenciamento de biblioteca que roda no terminal, desenvolvido em JavaScript puro com Node.js. Permite cadastrar e consultar livros, controlar a disponibilidade do acervo, realizar empréstimos e devoluções e gerar estatísticas sobre os livros cadastrados.

## Vídeo de apresentação

Neste vídeo é apresentada a execução e o funcionamento do projeto, demonstrando as principais funcionalidades do sistema de gerenciamento da biblioteca.

**Vídeo de apresentação:**
https://youtu.be/WANUETg3eXk

## Objetivo

Praticar os principais conceitos do Módulo 01:

* Tipos de dados, variáveis (`const`/`let`)
* Estruturas condicionais (`if`)
* Estruturas de repetição (`do...while`, `for`)
* Funções
* Arrays e métodos de array (`find`, `filter`)
* Objetos

## Como executar

1. Instale as dependências:

   ```bash
   npm install
   ```

2. Execute o projeto:

   ```bash
   node index.js
   ```

3. Utilize o menu exibido no terminal para navegar entre as opções.

## Estrutura do projeto

```text
MiniProjeto/
├── index.js               # Menu principal do sistema
├── listarLivros.js        # Lista todos os livros
├── buscarLivro.js        # Busca livro por título
├── listarDisponiveis.js   # Lista livros disponíveis
├── cadastrarLivro.js      # Cadastra um novo livro
├── realizarEmprestimo.js  # Realiza empréstimo de livro
├── realizarDevolucao.js   # Realiza devolução de livro
├── exibirEstatisticas.js  # Exibe estatísticas do acervo
├── Livro.js               # Classe Livro
├── dadosLivros.js         # Dados iniciais dos livros (array)
├── package.json
└── README.md
```
