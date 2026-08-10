import { dadosLivros } from "./dadosLivros.js";

export function buscarLivro(titulo) {
    const livroEncontrado = dadosLivros.find(function (item) {
        return item.titulo.toLowerCase() === titulo.toLowerCase(); // Está verificando se o título no item salvo na "variável temporária" é igual ao título que o usuário digitou. Se for, retorna true e o find diz então que esse é o objeto que deve ser salvo em livroEncontrado.

        // Quem recebe esse true é o find(), não livroEncontrado.

        // O return item.titulo === titulo não é o valor que vai para livroEncontrado diretamente.
        // Ele é o valor que o find() usa para decidir qual objeto deve retornar.


    });
    if (livroEncontrado) { // Se não achar, há um undefined dentro de livroEncontrado; ou seja, vai dar false e vai executar o console.log do else.
        console.log(`Título: ${livroEncontrado.titulo.toUpperCase()}`);
        console.log(`Autor: ${livroEncontrado.autor}`);
        console.log(`Categoria: ${livroEncontrado.categoria}`);
        console.log(`Páginas: ${livroEncontrado.paginas}`);
        if (livroEncontrado.disponivel === true) {
            console.log("Disponibilidade: Disponível");
        } else {
            console.log("Disponibilidade: Indisponível");
        }
    } else {
        console.log('Livro não encontrado.');
    }

}