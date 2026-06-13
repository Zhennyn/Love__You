const canvas = document.getElementById('treeCanvas');
const ctx = canvas.getContext('2d');

canvas.width = 600;
canvas.height = 600;

function drawHeartCanvas(ctx, x, y, size, color) {
    ctx.beginPath();
    ctx.fillStyle = color;
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(x, y - size / 2, x - size, y - size / 2, x - size, y);
    ctx.bezierCurveTo(x - size, y + size, x, y + size * 1.5, x, y + size * 2);
    ctx.bezierCurveTo(x, y + size * 1.5, x + size, y + size, x + size, y);
    ctx.bezierCurveTo(x + size, y - size / 2, x, y - size / 2, x, y);
    ctx.fill();
}

function drawBranch(x, y, len, angle, width) {
    if (len < 10) return;
    
    ctx.beginPath();
    ctx.moveTo(x, y);
    const endX = x + len * Math.sin(angle);
    const endY = y - len * Math.cos(angle);
    ctx.lineTo(endX, endY);
    ctx.strokeStyle = '#7c5840';
    ctx.lineWidth = width;
    ctx.lineCap = 'round';
    ctx.stroke();

    drawBranch(endX, endY, len * 0.75, angle - 0.3, width * 0.7);
    drawBranch(endX, endY, len * 0.7, angle + 0.4, width * 0.7);
    if(Math.random() > 0.4) {
        drawBranch(endX, endY, len * 0.6, angle - 0.6, width * 0.6);
    }
}

function drawCanopy() {
    const colors = ['#ff4b4b', '#ff7676', '#ff1493', '#ff69b4', '#ffb6c1', '#f0e68c', '#dda0dd', '#ffd700', '#ff8c00', '#9370db', '#e26a6a', '#ffa07a', '#ff6347'];
    let hearts = [];
    for (let i = 0; i < 2600; i++) {
        const bx = (Math.random() - 0.5) * 3; 
        const by = (Math.random() - 0.5) * 3;
        
        const a = bx * bx + by * by - 1;
        if (a * a * a - bx * bx * by * by * by <= 0) {
            const scale = 160;
            const x = 300 + bx * scale;
            const y = 330 - by * scale; 
            
            const size = Math.random() * 5 + 3;
            const color = colors[Math.floor(Math.random() * colors.length)];
            hearts.push({x, y, size, color});
        }
    }
    
    let heartIdx = 0;
    function drawNextHearts() {
        for(let i=0; i<30 && heartIdx < hearts.length; i++, heartIdx++) {
            let h = hearts[heartIdx];
            drawHeartCanvas(ctx, h.x, h.y, h.size, h.color);
        }
        if(heartIdx < hearts.length) {
            requestAnimationFrame(drawNextHearts);
        }
    }
    drawNextHearts();
}

// Start drawing tree
drawBranch(300, 600, 110, 0, 15);
setTimeout(drawCanopy, 500);

const messages = [
    "Para o amor da minha vida_",
    "Se eu pudesse escolher um lugar seguro, seria ao seu lado.",
    "Quanto mais tempo estou com você, mais eu te amo.",
    "Este texto é apenas um exemplo de demonstração e não reflete sentimentos reais.",
    "- Eu Te Amo!"
];

const typewriterEl = document.getElementById('typewriter');
let msgIndex = 0;
let charIndex = 0;
let currentHTML = "";

function type() {
    if (msgIndex < messages.length) {
        if (charIndex < messages[msgIndex].length) {
            currentHTML += messages[msgIndex].charAt(charIndex);
            typewriterEl.innerHTML = currentHTML;
            charIndex++;
            setTimeout(type, 50);
        } else {
            currentHTML += "<br><br>";
            typewriterEl.innerHTML = currentHTML;
            msgIndex++;
            charIndex = 0;
            setTimeout(type, 1500);
        }
    } else {
        document.querySelector('.cursor').style.display = 'none';
    }
}

setTimeout(type, 1500);

const startDate = new Date('2025-02-22T00:00:00');

function updateTimer() {
    const now = new Date();
    const diff = now - startDate;
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / 1000 / 60) % 60);
    const secs = Math.floor((diff / 1000) % 60);
    
    document.getElementById('timer').innerHTML = `${days} dias <i class="heart-icon">❤️</i> ${hours} horas ${mins} minutos ${secs} segundos`;
}
setInterval(updateTimer, 1000);
updateTimer();
