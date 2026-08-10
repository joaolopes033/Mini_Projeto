export function listarLivros(livros) {

    console.log("------- LIVROS -------");

    for (let i = 0; i < livros.length; i++) {

        console.log(`Título: ${livros[i].titulo.toUpperCase()}`);
        console.log(`Autor: ${livros[i].autor}`);
        console.log(`Categoria: ${livros[i].categoria}`);
        console.log(`Páginas: ${livros[i].paginas}`);

        if (livros[i].disponivel === true) {
            console.log("Disponibilidade: Disponível");
        } else {
            console.log("Disponibilidade: Indisponível");
        }

        console.log("----------------------------");

        // console.log(`Disponibilidade: ${livros[i].disponivel}`);
    }
}