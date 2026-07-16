/*
 * Arquivo: BootScene.js
 *
 * Responsabilidade:
 * Primeira cena executada pelo Phaser.
 * Serve como ponto inicial do jogo.
 *
 * Atualmente:
 * - Exibe o título do jogo.
 *
 * Futuramente:
 * - Carregar configurações iniciais.
 * - Preparar dados do jogador.
 * - Encaminhar para a próxima cena.
 *
 * Fluxo:
 * main.js → BootScene → próxima cena
 */

import Phaser from "phaser";

// Uma Scene representa uma tela ou estado do jogo.
// Exemplos futuros: MenuScene, GameScene, PauseScene.
export default class BootScene extends Phaser.Scene {

    // O construtor define informações básicas da cena.
    constructor() {

        // "BootScene" é o identificador que o Phaser usa
        // para encontrar e iniciar esta cena.
        super("BootScene");
    }


    // Método executado antes da criação dos elementos visuais.
    //
    // Futuramente será usado para carregar:
    // - imagens;
    // - sons;
    // - mapas;
    // - sprites.
    preload() {

    }


    // Método executado quando a cena termina de ser criada.
    create() {

        // Após a inicialização básica, encaminha o jogo
        // para a cena responsável pelo carregamento de recursos.
        this.scene.start("PreloadScene");

    }
}