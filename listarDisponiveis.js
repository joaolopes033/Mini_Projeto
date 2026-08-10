import { dadosLivros } from "./dadosLivros.js";

export function listarDisponiveis() {
    console.log("------- LIVROS DISPONÍVEIS -------");

    const disponiveis = dadosLivros.filter(function (livro) {
        return livro.disponivel === true;
    });

    if (disponiveis.length === 0) {
        console.log("Nenhum livro disponível");
        return;
    }

    for (let i = 0; i < disponiveis.length; i++) {
        console.log(`Título: ${disponiveis[i].titulo.toUpperCase()}`);
        console.log(`Autor: ${disponiveis[i].autor}`);
        console.log(`Categoria: ${disponiveis[i].categoria}`);
        console.log(`Páginas: ${disponiveis[i].paginas}`);
        console.log("Disponibilidade: Disponível");
        console.log("----------------------------");
    }
}
