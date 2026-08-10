import { dadosLivros } from "./dadosLivros.js";

export function realizarDevolucao(titulo) {
    const bookFound = dadosLivros.find(function (item) {
        return item.titulo.toLowerCase() === titulo.toLowerCase();
    });

    if (bookFound) {
        bookFound.disponivel = true;
        console.log("Livro devolvido com sucesso");
    } else {
        console.log("Livro não encontrado");
    }
}