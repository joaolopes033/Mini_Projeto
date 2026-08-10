import { dadosLivros } from "./dadosLivros.js";

export function realizarEmprestimo(titulo) {
    const bookFound = dadosLivros.find(function (item) {
        return item.titulo.toLowerCase() === titulo.toLowerCase();
    });

    if (bookFound && bookFound.disponivel === true) {
        bookFound.disponivel = false;
        console.log("Emprestado com sucesso");
    } else {
        console.log("Livro indisponível");
    }
}