/*
 * Arquivo: PreloadScene.js
 *
 * Responsabilidade:
 * Carregar recursos antes do jogo começar.
 *
 * Atualmente:
 * - Não carrega arquivos ainda.
 * - Apenas encaminha para o menu.
 *
 * Futuramente:
 * - Imagens.
 * - Sons.
 * - Mapas.
 * - Fontes.
 */


import Phaser from "phaser";


export default class PreloadScene extends Phaser.Scene {


    // Identificador usado pelo Phaser.
    constructor() {

        super("PreloadScene");

    }


    // Aqui futuramente colocaremos:
    // this.load.image(...)
    // this.load.audio(...)
    // etc.
    preload() {

    }


    // Depois que o carregamento terminar,
    // abrimos a próxima cena.
    create() {

        this.scene.start("MenuScene");

    }

}