import { dadosLivros } from "./dadosLivros.js";
import promptSync from "prompt-sync"; // Importa o prompt-sync usando es modules 
// const prompt = require('prompt-sync')(); não estou utilizando esse padrão no projeto.


const prompt = promptSync();

export function cadastrarLivro() {
    console.log("------- CADASTRO DE LIVRO -------");


    const titulo = prompt("Digite o título:").toUpperCase();
    const autor = prompt("Digite o autor: ");
    const categoria = prompt("Digite a categoria: ");
    const paginas = Number(prompt("Digite o número de páginas: "));


    const livroCadastrado = {
        titulo: titulo,
        autor: autor,
        categoria: categoria,
        paginas: paginas,
        disponivel: true
    };

    dadosLivros.push(livroCadastrado);

    console.log(`Livro "${titulo}" cadastrado com sucesso`);
}


