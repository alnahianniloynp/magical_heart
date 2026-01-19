const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
const intro = document.getElementById('intro');


let width, height;
let heartPoints = []; 
let progress = 0; 
let hue = 0; 
let sparks = []; 
let animationRunning = false; 


function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    calculateHeartPoints();
}
window.addEventListener('resize', resize);


function getHeartPoint(t) {
    
    const scale = Math.min(width, height) / 50; 
    const x = 16 * Math.pow(Math.sin(t), 3);
    const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
    return {
        x: width / 2 + x * scale,
        y: height / 2 + y * scale
    };
}


function calculateHeartPoints() {
    heartPoints = [];
    
    for (let t = 0; t < Math.PI * 2; t += 0.005) { 
        heartPoints.push(getHeartPoint(t));
    }
}


class Spark {
    constructor(x, y, colorHue) {
        this.x = x;
        this.y = y;
        this.speedX = (Math.random() - 0.5) * 3; 
        this.speedY = (Math.random() - 0.5) * 3;
        this.gravity = 0.02; 
        
        this.size = Math.random() * 2 + 1; 
        this.life = 1; 
        this.hue = colorHue;
    }

    update() {
        this.speedY += this.gravity; 
        this.x += this.speedX;
        this.y += this.speedY;
        this.life -= 0.03; 
        this.size -= 0.03; 
    }

    draw() {
        
        ctx.fillStyle = `hsla(${this.hue}, 100%, 60%, ${this.life})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, Math.max(0, this.size), 0, Math.PI * 2);
        ctx.fill();
    }
}


function animate() {
    if (!animationRunning) return; 

    
    ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
    ctx.fillRect(0, 0, width, height);

    
    const isMobile = width < 600;

    
    if (progress < heartPoints.length) {
        let p = heartPoints[progress];
        
        
        let sparkCount = isMobile ? 2 : 5;
        
        for(let i = 0; i < sparkCount; i++) {
             sparks.push(new Spark(p.x, p.y, hue));
        }
        
        
        progress += 2; 
    } 
    
    else {
        
        let randomSparkCount = isMobile ? 5 : 15;

        for(let i = 0; i < randomSparkCount; i++) {
            let randomIdx = Math.floor(Math.random() * heartPoints.length);
            let p = heartPoints[randomIdx];
            sparks.push(new Spark(p.x, p.y, hue));
        }
    }

    
    for (let i = 0; i < sparks.length; i++) {
        sparks[i].update();
        sparks[i].draw();

        
        if (sparks[i].life <= 0 || sparks[i].size <= 0) {
            sparks.splice(i, 1);
            i--;
        }
    }

    
    hue += 1;

    requestAnimationFrame(animate);
}


if(intro) {
    intro.addEventListener('click', () => {
        
        intro.classList.add('fade-out');
        
        
        if (!animationRunning) {
            animationRunning = true;
            resize(); 
            animate();
        }
        
        
        const audio = document.getElementById('music');
        if (audio) {
            audio.play().catch(e => console.log("Audio play failed"));
        }
    });
} else {
    
    animationRunning = true;
    resize();
    animate();
}