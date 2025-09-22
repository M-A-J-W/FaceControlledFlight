/* script.js — funktionierend mit Gegnern & Items */
(async function(){
  // DOM
  const video = document.getElementById('video');
  const canvas = document.getElementById('gameCanvas');
  const ctx = canvas.getContext('2d', { alpha: true });
  const startBtn = document.getElementById('startBtn');
  const restartBtn = document.getElementById('restartBtn');
  const calibrateCheckbox = document.getElementById('calibrate');
  const scoreEl = document.getElementById('score');
  const livesEl = document.getElementById('lives');
  const highEl = document.getElementById('high');
  const focusEl = document.getElementById('focus');
  const msg = document.getElementById('msg');

  // State
  let model = null;
  let stream = null;
  let running = false;
  let neutral = null; // calibration baseline
  let faceTarget = { x: 0, y: 0 };
  let score = 0, lives = 3;
  let high = localStorage.getItem('fm_high3') ? parseInt(localStorage.getItem('fm_high3')) : 0;
  highEl.textContent = high;

  // Entities
  const player = { x: 0, y: 0, size: 40, smoothing: 0.12, color: '#00ff88' };
  const enemies = [];
  const items = [];

  // Resize canvas
  function resize() {
    canvas.width = Math.round(window.innerWidth * devicePixelRatio);
    canvas.height = Math.round(window.innerHeight * devicePixelRatio);
    canvas.style.width = window.innerWidth + 'px';
    canvas.style.height = window.innerHeight + 'px';
    ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
  }
  window.addEventListener('resize', resize);
  resize();

  // Utility
  function clamp(v,a,b){ return Math.max(a, Math.min(b, v)); }
  function rand(min,max){ return Math.random()*(max-min)+min; }
  function dist(x1,y1,x2,y2){ return Math.hypot(x2-x1, y2-y1); }
  function showMsg(text, timeout=2000){
    msg.textContent = text;
    msg.classList.remove('hidden');
    if(timeout>0) setTimeout(()=>msg.classList.add('hidden'), timeout);
  }

  // Camera + Model
  async function startCamera(){
    stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } });
    video.srcObject = stream;
    await video.play();
  }
  async function loadModel(){ model = await facemesh.load(); }

  // Face detection
  async function detectFace(){
    if(!model || video.readyState < 2) return;
    const preds = await model.estimateFaces(video);
    if(!preds.length) return;
    const nose = preds[0].scaledMesh[1];
    const vW = video.videoWidth, vH = video.videoHeight;
    let nx = -((nose[0]/vW) - 0.5) * 2;
    let ny = ((nose[1]/vH) - 0.5) * 2;
    if(calibrateCheckbox.checked && neutral===null){
      neutral = {x:nx,y:ny};
      showMsg('Kalibriert', 900);
    }
    if(neutral===null) neutral = {x:nx,y:ny};
    faceTarget.x = clamp(nx - neutral.x, -1, 1);
    faceTarget.y = clamp(ny - neutral.y, -1, 1);
  }

  // Update
  function updatePlayer(){
    player.x += (faceTarget.x - player.x) * player.smoothing;
    player.y += (faceTarget.y - player.y) * player.smoothing;
  }

  function spawnEntities(){
    if(Math.random() < 0.02){ // Gegner
      enemies.push({x:rand(0,canvas.width), y:-30, r:20, speed:rand(2,5)});
    }
    if(Math.random() < 0.01){ // Item
      items.push({x:rand(0,canvas.width), y:-20, r:15, speed:rand(1.5,3)});
    }
  }

  function updateEntities(){
    enemies.forEach(e=> e.y += e.speed);
    items.forEach(i=> i.y += i.speed);
    // Entfernen
    for(let i=enemies.length-1; i>=0; i--){
      if(enemies[i].y > canvas.height+50) enemies.splice(i,1);
    }
    for(let i=items.length-1; i>=0; i--){
      if(items[i].y > canvas.height+50) items.splice(i,1);
    }
  }

  function checkCollisions(){
    const cx = canvas.width/2 + player.x*canvas.width/2;
    const cy = canvas.height/2 + player.y*canvas.height/2;
    // Gegner
    for(let i=enemies.length-1; i>=0; i--){
      if(dist(cx,cy,enemies[i].x,enemies[i].y) < player.size+enemies[i].r){
        enemies.splice(i,1);
        lives--;
        if(lives<=0) gameOver();
      }
    }
    // Items
    for(let i=items.length-1; i>=0; i--){
      if(dist(cx,cy,items[i].x,items[i].y) < player.size+items[i].r){
        items.splice(i,1);
        score += 10;
        if(score > high){ high = score; localStorage.setItem('fm_high3',high); }
      }
    }
  }

  // Draw
  function drawScene(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    const cx = canvas.width/2 + player.x*canvas.width/2;
    const cy = canvas.height/2 + player.y*canvas.height/2;
    // Player
    ctx.fillStyle = player.color;
    ctx.beginPath();
    ctx.arc(cx,cy,player.size,0,Math.PI*2);
    ctx.fill();
    // Enemies
    ctx.fillStyle = '#ff4444';
    enemies.forEach(e=>{
      ctx.beginPath();
      ctx.arc(e.x,e.y,e.r,0,Math.PI*2);
      ctx.fill();
    });
    // Items
    ctx.fillStyle = '#ffcc00';
    items.forEach(i=>{
      ctx.beginPath();
      ctx.arc(i.x,i.y,i.r,0,Math.PI*2);
      ctx.fill();
    });
  }

  // HUD
  function updateHUD(){
    scoreEl.textContent = score;
    livesEl.textContent = lives;
    highEl.textContent = high;
    focusEl.textContent = (1 - Math.abs(faceTarget.x) + 1 - Math.abs(faceTarget.y)).toFixed(2);
  }

  // Game loop
  async function gameLoop(){
    if(!running) return;
    await detectFace();
    updatePlayer();
    spawnEntities();
    updateEntities();
    checkCollisions();
    drawScene();
    updateHUD();
    requestAnimationFrame(gameLoop);
  }

  function gameOver(){
    running = false;
    showMsg('Game Over! Score: '+score, 4000);
  }

  // Controls
  startBtn.onclick = async ()=>{
    await startCamera();
    await loadModel();
    running = true;
    startBtn.style.display = 'none';
    requestAnimationFrame(gameLoop);
  };
  restartBtn.onclick = ()=>{
    score=0; lives=3; neutral=null;
    enemies.length=0; items.length=0;
    running = true;
    requestAnimationFrame(gameLoop);
  };

  showMsg('Drücke Start & erlaube Kamera', 3000);
})();
