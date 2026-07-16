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
import InteractiveObject from "../objects/InteractiveObject";
import GameState from "../systems/GameState";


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

        this.gameState = new GameState();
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



        new InteractiveObject(
            this,
            centerX - 200,
            centerY,
            {

                message:
                    "Uma gaveta antiga.",


                action: () => {


                    if (
                        !this.gameState.hasItem("chave")
                    ) {


                        this.gameState.addItem(
                            "chave"
                        );


                        this.dialogue.show(
                            "Você encontrou uma chave enferrujada."
                        );


                    }
                    else {


                        this.dialogue.show(
                            "A gaveta está vazia."
                        );


                    }


                }

            }
        );



        new InteractiveObject(
            this,
            centerX + 200,
            centerY,
            {

                message:
                    "Uma porta trancada.",


                action: () => {


                    if (
                        this.gameState.hasItem("chave")
                    ) {


                        this.gameState.setFlag(
                            "portaAberta",
                            true
                        );


                        this.dialogue.show(
                            "A chave abriu a porta!"
                        );


                    }
                    else {


                        this.dialogue.show(
                            "A porta está trancada."
                        );


                    }


                }

            }
        );





    }


}