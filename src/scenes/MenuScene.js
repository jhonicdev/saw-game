/*
 * Arquivo: MenuScene.js
 *
 * Responsabilidade:
 * Exibir o menu principal do jogo.
 *
 * Atualmente:
 * - Mostra o título.
 *
 * Futuramente:
 * - Botão para iniciar uma aventura.
 * - Botão de configurações.
 */


import Phaser from "phaser";


export default class MenuScene extends Phaser.Scene {


    constructor() {

        super("MenuScene");

    }


    create() {


        // Calcula o centro da tela.
        // Assim funciona mesmo se a resolução mudar.
        const centerX = this.cameras.main.width / 2;
        const centerY = this.cameras.main.height / 2;


        // Cria o título do menu.
        const title = this.add.text(
            centerX,
            centerY - 100,
            "SAW GAMES",
            {
                fontSize: "64px",
                fill: "#ffffff"
            }
        );


        // Centraliza o texto pela sua origem.
        title.setOrigin(0.5);



        // Cria uma opção inicial de menu.
        const start = this.add.text(
            centerX,
            centerY + 50,
            "JOGAR",
            {
                fontSize: "32px",
                fill: "#ffffff"
            }
        );


        start.setOrigin(0.5);


    }

}