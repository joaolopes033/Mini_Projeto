import promptSync from "prompt-sync";
import { dadosLivros } from "./dadosLivros.js";
import { listarLivros } from "./listarLivros.js";
import { buscarLivro } from "./buscarLivro.js";
import { listarDisponiveis } from "./listarDisponiveis.js";
import { cadastrarLivro } from "./cadastrarLivro.js";
import { realizarEmprestimo } from "./realizarEmprestimo.js";
import { realizarDevolucao } from "./realizarDevolucao.js";
import { exibirEstatisticas } from "./exibirEstatisticas.js";

const prompt = promptSync();

let opcao = null;

do {
    console.log("----------------------------");
    console.log("   SISTEMA DE BIBLIOTECA");
    console.log("----------------------------");
    console.log("1 - Listar livros");
    console.log("2 - Buscar livro");
    console.log("3 - Listar livros disponíveis");
    console.log("4 - Cadastrar livro");
    console.log("5 - Realizar empréstimo");
    console.log("6 - Realizar devolução");
    console.log("7 - Exibir estatísticas");
    console.log("0 - Sair");
    console.log("----------------------------");

    opcao = Number(prompt("Escolha uma opção: "));

    if (opcao === 1) {
        listarLivros(dadosLivros);

    } else if (opcao === 2) {
        const tituloBusca = prompt("Digite o título do livro: ");
        buscarLivro(tituloBusca);

    } else if (opcao === 3) {
        listarDisponiveis();

    } else if (opcao === 4) {
        cadastrarLivro();

    } else if (opcao === 5) {
        const tituloEmprestimo = prompt("Título do livro para empréstimo: ");
        realizarEmprestimo(tituloEmprestimo);

    } else if (opcao === 6) {
        const tituloDevolucao = prompt("Título do livro para devolução: ");
        realizarDevolucao(tituloDevolucao);

    } else if (opcao === 7) {
        exibirEstatisticas();

    } else if (opcao === 0) {
        console.log("Saindo");

    } else {
        console.log("Opção inválida! Tente novamente");
    }

} while (opcao !== 0);