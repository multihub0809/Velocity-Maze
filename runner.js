// Velocity Maze - basic game logic
// Author: Diogo

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

const TILE = 32;
const COLS = canvas.width / TILE;
const ROWS = canvas.height / TILE;

// Simple map: 0 = empty, 1 = wall, 2 = point
let map = [];
for(let y=0; y<ROWS; y++){
  map[y] = [];
  for(let x=0; x<COLS; x++){
    map[y][x] = (Math.random()<0.2) ? 1 : 2;
  }
}

let score = 0;

let player = {
  x: 1,
  y: 1,
  size: TILE*0.6,
  px: TILE + TILE/2,
  py: TILE + TILE/2,
  speed: 2,
  dirX: 0,
  dirY: 0,
  dash: false
};

let keys = {};
window.addEventListener('keydown', e => keys[e.key.toLowerCase()] = true);
window.addEventListener('keyup', e => keys[e.key.toLowerCase()] = false);

function drawMap(){
  for(let y=0; y<ROWS; y++){
    for(let x=0; x<COLS; x++){
      if(map[y][x] === 1){
        ctx.fillStyle = '#444';
        ctx.fillRect(x*TILE, y*TILE, TILE, TILE);
      } else if(map[y][x] === 2){
        ctx.fillStyle = '#ff0';
        ctx.beginPath();
        ctx.arc(x*TILE+TILE/2, y*TILE+TILE/2, TILE/6, 0, Math.PI*2);
        ctx.fill();
      }
    }
  }
}

function updatePlayer(){
  let speed = player.speed;
  if(keys['shift']) speed *= 2; // dash

  if(keys['arrowup'] || keys['w']) player.py -= speed;
  if(keys['arrowdown'] || keys['s']) player.py += speed;
  if(keys['arrowleft'] || keys['a']) player.px -= speed;
  if(keys['arrowright'] || keys['d']) player.px += speed;

  // keep player inside canvas
  if(player.px < player.size/2) player.px = player.size/2;
  if(player.py < player.size/2) player.py = player.size/2;
  if(player.px > canvas.width - player.size/2) player.px = canvas.width - player.size/2;
  if(player.py > canvas.height - player.size/2) player.py = canvas.height - player.size/2;

  // collect points
  let tileX = Math.floor(player.px / TILE);
  let tileY = Math.floor(player.py / TILE);
  if(map[tileY][tileX] === 2){
    map[tileY][tileX] = 0;
    score += 1;
    document.getElementById('score').textContent = 'Score: ' + score;
  }
}

function drawPlayer(){
  ctx.fillStyle = '#0f0';
  ctx.beginPath();
  ctx.arc(player.px, player.py, player.size/2, 0, Math.PI*2);
  ctx.fill();
}

function gameLoop(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  drawMap();
  updatePlayer();
  drawPlayer();
  requestAnimationFrame(gameLoop);
}

gameLoop();
