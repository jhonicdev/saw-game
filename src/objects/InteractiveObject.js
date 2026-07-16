/*
 * Arquivo: InteractiveObject.js
 *
 * Responsabilidade:
 * Representar objetos clicáveis da aventura.
 *
 * Exemplos:
 * - portas;
 * - gavetas;
 * - livros;
 * - pistas;
 * - mecanismos.
 *
 * Agora:
 * - Aceita mensagens.
 * - Aceita ações personalizadas.
 */


export default class InteractiveObject {


    /*
     * Recebe:
     *
     * scene:
     * Cena onde o objeto existe.
     *
     * x, y:
     * Posição.
     *
     * config:
     * Configurações do objeto.
     */
    constructor(scene, x, y, config) {


        this.scene = scene;


        this.message = config.message;


        this.action = config.action;



        /*
         * Representação temporária.
         *
         * Futuramente:
         * sprite/imagem.
         */
        this.sprite = scene.add.rectangle(
            x,
            y,
            100,
            100,
            0xffffff
        );



        this.sprite.setInteractive();



        this.sprite.on(
            "pointerdown",
            () => {


                /*
                 * Se existir uma ação especial,
                 * executa ela.
                 */
                if (this.action) {


                    this.action();


                }
                else {


                    /*
                     * Caso contrário,
                     * apenas mostra mensagem.
                     */
                    scene.dialogue.show(
                        this.message
                    );


                }


            }
        );


    }


}