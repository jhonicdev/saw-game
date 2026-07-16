/*
 * Arquivo: MenuScene.js
 *
 * Responsabilidade:
 * Exibir o menu principal do jogo.
 *
 * Atualmente:
 * - Exibe o título.
 * - Possui acesso à seleção de aventuras.
 *
 * Futuramente:
 * - Animações.
 * - Música do menu.
 * - Configurações.
 */


import Phaser from "phaser";


export default class MenuScene extends Phaser.Scene {


    constructor() {

        super("MenuScene");

    }


    create() {


        // Descobre o centro da tela.
        // Evitamos números fixos para funcionar em diferentes telas.
        const centerX = this.cameras.main.width / 2;
        const centerY = this.cameras.main.height / 2;



        // Título principal.
        const title = this.add.text(
            centerX,
            centerY - 150,
            "SAW GAMES",
            {
                fontSize: "64px",
                fill: "#ffffff"
            }
        );


        title.setOrigin(0.5);



        // Criamos o texto que será usado como botão.
        const playButton = this.add.text(
            centerX,
            centerY,
            "JOGAR",
            {
                fontSize: "36px",
                fill: "#ffffff"
            }
        );


        playButton.setOrigin(0.5);



        // Transforma o texto em um elemento clicável.
        playButton.setInteractive();



        // Quando o jogador passa o mouse por cima,
        // mudamos a cor para indicar interação.
        playButton.on(
            "pointerover",
            () => {

                playButton.setColor("#ff0000");

            }
        );



        // Quando o mouse sai do botão,
        // voltamos à cor original.
        playButton.on(
            "pointerout",
            () => {

                playButton.setColor("#ffffff");

            }
        );



        // Quando clicar ou tocar:
        // abre a tela de escolha de aventura.
        playButton.on(
            "pointerdown",
            () => {

                this.scene.start("StorySelectScene");

            }
        );

    }

}