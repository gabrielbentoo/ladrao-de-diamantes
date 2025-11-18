let jogador, jogadorImg;
let diamante, diamanteImg;
let laserTop, laserBotton;
let laserSpeed = 12;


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
    
    laserTop = createLaser(width, 250, -laserSpeed);
    laserBotton  = createLaser(0, 500, laserSpeed);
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

    

    if (laserColisao(laserTop, jogador) || laserColisao(laserBotton, jogador)) {
    fill(255,0,0);
    textSize(40);
    text("Você foi eliminado!", 250, 400);
    noLoop();  // Para o jogo
    return;
    
}

if (jogador.overlap(diamante)) {
    diamante.remove();
    textSize(40);
    fill(0,255,0);
    text("VOCÊ PEGOU O DIAMANTE!", 180, 400);
    noLoop();  // Para o jogo
    return;
    
}

drawSprites();
    fill(255, 0, 0);
    updateLaser(laserTop);
    updateLaser(laserBotton);



}

function createLaser(x, y, speedX) {
    return {
        x: x,
        y: y,
        speedX: speedX,
        width: 400,
        height: 6,
    };

}

function updateLaser(laser) {

    laser.x += laser.speedX;

    rect(laser.x, laser.y, laser.width, laser.height);

    if (laser.speedX < 0 && laser.x + laser.width < 0) {
        laser.x = width;
    } else if (laser.speedX > 0 && laser.x > width) {
        laser.x = 0 - laser.width;

    }
} 

function laserColisao(laser, sprite) {
    return (
        sprite.position.x < laser.x + laser.width &&
        sprite.position.x + sprite.width > laser.x &&
        sprite.position.y < laser.y + laser.height &&
        sprite.position.y + sprite.height > laser.y
    );
}

 
