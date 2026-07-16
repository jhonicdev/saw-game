/*
 * Arquivo: main.js
 *
 * Responsabilidade:
 * Inicializar o Phaser e configurar o jogo.
 *
 * Alteração:
 * A resolução base agora será 1280x720 (16:9)
 * e o Phaser irá adaptar a tela para diferentes dispositivos.
 */

import Phaser from "phaser";

import BootScene from "./scenes/BootScene";
import PreloadScene from "./scenes/PreloadScene";
import MenuScene from "./scenes/MenuScene";
import StorySelectScene from "./scenes/StorySelectScene";
import GameScene from "./scenes/GameScene";


const config = {

    // O Phaser escolhe automaticamente WebGL ou Canvas.
    type: Phaser.AUTO,


    // Resolução interna do jogo.
    //
    // Nós sempre desenvolveremos pensando nesse tamanho.
    // O Phaser ficará responsável por adaptar para telas menores.
    width: 1280,
    height: 720,


    // Configuração de escala da tela.
    scale: {

        // Mantém a proporção do jogo.
        // Evita que personagens e cenários fiquem deformados.
        mode: Phaser.Scale.FIT,


        // Centraliza o jogo caso sobrem espaços na tela.
        autoCenter: Phaser.Scale.CENTER_BOTH
    },


    // Cor inicial do fundo.
    backgroundColor: "#111111",


    // Cenas disponíveis no jogo.
    scene: [
      BootScene,
      PreloadScene,
      MenuScene,
      StorySelectScene,
      GameScene,
  ]
};


// Cria o jogo e inicia o Phaser.
new Phaser.Game(config);