/*
 * Arquivo: GameState.js
 *
 * Responsabilidade:
 * Guardar informações importantes da aventura.
 *
 * Exemplos:
 * - itens encontrados;
 * - portas abertas;
 * - puzzles resolvidos;
 * - eventos já realizados.
 *
 * Futuramente:
 * Esse sistema poderá ser salvo em arquivo
 * para permitir continuar uma partida.
 */


export default class GameState {


    constructor() {


        /*
         * Inventário do jogador.
         *
         * Exemplo:
         *
         * [
         *   "chave",
         *   "bilhete"
         * ]
         */
        this.inventory = [];



        /*
         * Estados de eventos.
         *
         * Exemplo:
         *
         * {
         *   portaAberta: true
         * }
         */
        this.flags = {};


    }



    /*
     * Adiciona um item ao inventário.
     */
    addItem(item) {


        this.inventory.push(item);


    }



    /*
     * Verifica se o jogador possui um item.
     */
    hasItem(item) {


        return this.inventory.includes(item);


    }



    /*
     * Define um evento como verdadeiro/falso.
     */
    setFlag(name, value) {


        this.flags[name] = value;


    }



    /*
     * Consulta um evento.
     */
    getFlag(name) {


        return this.flags[name];


    }


}