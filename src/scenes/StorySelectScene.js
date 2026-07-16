/*
 * Arquivo: StorySelectScene.js
 *
 * Responsabilidade:
 * Permitir que o jogador escolha qual aventura
 * deseja iniciar.
 *
 * Atualmente:
 * - Exibe aventuras disponíveis.
 * - Permite selecionar uma aventura.
 *
 * Futuramente:
 * - Essas informações virão de um stories.json.
 * - Cada aventura terá imagens, descrição e dificuldade.
 */


import Phaser from "phaser";


export default class StorySelectScene extends Phaser.Scene {


    constructor() {

        super("StorySelectScene");

    }


    create() {


        // Lista de aventuras disponíveis.
        //
        // Futuramente esse array será substituído
        // por um arquivo externo.
        const stories = [

            {
                id: "chale-suico",
                title: "O Mistério do Chalé"
            },

            {
                id: "casa-abandonada",
                title: "A Casa Abandonada"
            },

            {
                id: "ultimo-enigma",
                title: "O Último Enigma"
            }

        ];



        // Centro da tela.
        const centerX = this.cameras.main.width / 2;
        const centerY = this.cameras.main.height / 2;



        // Título da tela.
        const title = this.add.text(
            centerX,
            centerY - 250,
            "ESCOLHA UMA AVENTURA",
            {
                fontSize: "48px",
                fill: "#ffffff"
            }
        );


        title.setOrigin(0.5);



        // Criamos um botão para cada história.
        stories.forEach(
            (story, index) => {


                const button = this.add.text(
                    centerX,
                    centerY - 80 + (index * 100),
                    story.title,
                    {
                        fontSize: "32px",
                        fill: "#ffffff"
                    }
                );


                // Centraliza o texto.
                button.setOrigin(0.5);



                // Transforma em botão.
                button.setInteractive();



                // Efeito visual ao passar o mouse.
                button.on(
                    "pointerover",
                    () => {

                        button.setColor("#ff0000");

                    }
                );



                // Retorna à cor normal.
                button.on(
                    "pointerout",
                    () => {

                        button.setColor("#ffffff");

                    }
                );



                // Clique na aventura.
                button.on(
                    "pointerdown",
                    () => {


                        // Por enquanto apenas mostramos
                        // qual aventura foi escolhida.
                        console.log(
                            "Aventura escolhida:",
                            story.id
                        );


                    }
                );


            }
        );


    }

}