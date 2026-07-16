/*
 * Arquivo: DialogueSystem.js
 *
 * Responsabilidade:
 * Controlar mensagens exibidas ao jogador.
 *
 * Atualmente:
 * - Mostra uma caixa simples de texto.
 *
 * Futuramente:
 * - Efeito de digitação.
 * - Retratos de personagens.
 * - Escolhas de diálogo.
 * - Sons de fala.
 */


export default class DialogueSystem {


    /*
     * Recebe a cena onde o sistema será utilizado.
     *
     * Exemplo:
     * new DialogueSystem(this)
     */
    constructor(scene) {

        this.scene = scene;

        this.textBox = null;

    }



    /*
     * Exibe uma mensagem na tela.
     */
    show(message) {


        // Remove mensagem anterior,
        // caso exista.
        if (this.textBox) {

            this.textBox.destroy();

        }



        // Cria uma nova caixa de texto.
        this.textBox = this.scene.add.text(
            100,
            550,
            message,
            {
                fontSize: "28px",
                fill: "#ffffff",
                backgroundColor: "#000000",
                padding: {
                    x: 20,
                    y: 20
                },
                wordWrap: {
                    width: 1080
                }
            }
        );


    }



    /*
     * Remove a mensagem atual.
     */
    hide() {


        if (this.textBox) {

            this.textBox.destroy();

            this.textBox = null;

        }

    }


}