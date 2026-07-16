/*
 * Arquivo: GameScene.js
 *
 * Responsabilidade:
 * Representar uma aventura em execução.
 *
 * Atualmente:
 * - Recebe a história escolhida.
 * - Cria uma sala de teste.
 * - Possui objetos interativos simples.
 *
 * Futuramente:
 * - Carregar mapas.
 * - Controlar diálogos.
 * - Gerenciar puzzles.
 * - Controlar inventário.
 */


import Phaser from "phaser";

import DialogueSystem from "../systems/DialogueSystem";


export default class GameScene extends Phaser.Scene {


    constructor() {

        super("GameScene");

    }



    /*
     * Método chamado antes do create().
     *
     * Recebe informações enviadas pela cena anterior.
     *
     * Exemplo:
     * {
     *    storyId: "chale-suico"
     * }
     */
    init(data) {

        this.storyId = data.storyId;

    }



    create() {

        this.dialogue = new DialogueSystem(this);

        // Centro da tela.
        const centerX = this.cameras.main.width / 2;
        const centerY = this.cameras.main.height / 2;



        // Título temporário da sala.
        const title = this.add.text(
            centerX,
            80,
            "SALA DE TESTE",
            {
                fontSize: "48px",
                fill: "#ffffff"
            }
        );


        title.setOrigin(0.5);



        // Mostra qual aventura foi escolhida.
        const storyText = this.add.text(
            centerX,
            150,
            `Aventura: ${this.storyId}`,
            {
                fontSize: "24px",
                fill: "#aaaaaa"
            }
        );


        storyText.setOrigin(0.5);



        /*
         * Criamos um objeto temporário.
         *
         * Futuramente isso será:
         * - uma chave;
         * - uma porta;
         * - um quadro;
         * - qualquer elemento da cena.
         */
        const object = this.add.rectangle(
            centerX,
            centerY,
            100,
            100,
            0xffffff
        );


        // Torna o objeto clicável.
        object.setInteractive();



        object.on(
            "pointerdown",
            () => {


                this.dialogue.show(
                    "Você encontrou um objeto estranho. Talvez isso seja importante..."
                );


            }
        );


    }


}