/*
 * Arquivo: InteractiveObject.js
 *
 * Responsabilidade:
 * Representar qualquer objeto da cena
 * que o jogador pode investigar.
 *
 * Exemplos futuros:
 * - portas;
 * - gavetas;
 * - livros;
 * - chaves;
 * - pistas;
 * - mecanismos de puzzle.
 *
 * Atualmente:
 * - Usa um quadrado temporário.
 * - Exibe uma mensagem ao clicar.
 */


export default class InteractiveObject {


    /*
     * Recebe:
     *
     * scene:
     * A cena onde o objeto será criado.
     *
     * x, y:
     * Posição do objeto.
     *
     * message:
     * Texto mostrado ao investigar.
     */
    constructor(scene, x, y, message) {


        this.scene = scene;

        this.message = message;



        /*
         * Cria uma representação temporária.
         *
         * Futuramente será substituído
         * por uma imagem.
         */
        this.sprite = scene.add.rectangle(
            x,
            y,
            100,
            100,
            0xffffff
        );



        /*
         * Torna o objeto clicável.
         */
        this.sprite.setInteractive();



        /*
         * Quando o jogador clicar:
         * chama o sistema de diálogo da cena.
         */
        this.sprite.on(
            "pointerdown",
            () => {


                scene.dialogue.show(
                    this.message
                );


            }
        );


    }


}