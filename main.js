let jogador, jogadorImg;
let diamante, diamanteImg;

function preload () {
    jogadorImg = loadImage("ladrao.png");
    diamanteImg = loadImage("diamante.png");
}

function setup () {
    createCanvas(800,800);

    jogador = createSprite (50,750, 40,70);
    jogador.addImage("ladrao",jogadorImg );

     diamante = createSprite (750,50, 37,29);
    diamante.addImage("diamante",diamanteImg );
}

function draw () {
    background(0);

    if (keyDown (UP_ARROW)) {
        jogador.velocity.y = -4;
    }
    
     if (keyDown (DOWN_ARROW)) {
        jogador.velocity.y = 4;
    }

     if (keyDown (LEFT_ARROW)) {
        jogador.velocity.x = -4;
    }
     if (keyDown (RIGHT_ARROW)) {
        jogador.velocity.x = 4;
    }

    jogador.position.x = constrain(jogador.position.x, 20, 780);
    jogador.position.y = constrain(jogador.position.y, 35, 765);

    drawSprites();



}

