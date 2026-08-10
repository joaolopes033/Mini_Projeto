import { dadosLivros } from "./dadosLivros.js";

export function exibirEstatisticas() {
    let totalLivros = dadosLivros.length;
    let livrosDisponiveis = 0;
    let livrosIndisponiveis = 0;
    let totalPaginas = 0;

    for (const livro of dadosLivros) {

        if (livro.disponivel === true) {
            livrosDisponiveis++;
        } else {
            livrosIndisponiveis++;
        }

        totalPaginas = totalPaginas + livro.paginas;
    }

    let mediaPaginas = totalPaginas / totalLivros;

    console.log("------- ESTATÍSTICAS -------");
    console.log(`Total de livros cadastrados: ${totalLivros}`);
    console.log(`Livros disponíveis: ${livrosDisponiveis}`);
    console.log(`Livros indisponíveis: ${livrosIndisponiveis}`);
    console.log(`Total de páginas: ${totalPaginas}`);
    console.log(`Média de páginas por livro: ${mediaPaginas.toFixed(2)}`);
}