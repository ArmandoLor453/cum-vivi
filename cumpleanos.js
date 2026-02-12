const cakeContainer = document.getElementById('cakeContainer');
const celebration = document.getElementById('celebration');

const colors = ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff', '#ff6600', '#ff0099'];
const balloonColors = ['#ff6b9d', '#c44569', '#f8b500', '#38ada9', '#6c5ce7', '#fd79a8'];

// Crear estrellas de fondo (reducido para mejor rendimiento)
function createStars() {
    for (let i = 0; i < 20; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.style.left = Math.random() * window.innerWidth + 'px';
        star.style.top = Math.random() * window.innerHeight + 'px';
        star.style.animationDelay = Math.random() * 2 + 's';
        document.body.appendChild(star);
    }
}

// Crear partículas flotantes (optimizado)
function createFloatingParticles() {
    setInterval(() => {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * window.innerWidth + 'px';
        particle.style.top = window.innerHeight + 'px';
        particle.style.background = colors[Math.floor(Math.random() * colors.length)];
        
        const duration = Math.random() * 3 + 2;
        particle.style.animation = `balloon-float ${duration}s linear forwards`;
        particle.style.setProperty('--rotate', (Math.random() - 0.5) * 360 + 'deg');
        
        document.body.appendChild(particle);
        
        setTimeout(() => particle.remove(), duration * 1000);
    }, 1000);
}

// Efecto de onda al hacer clic
function createRipple(x, y) {
    const ripple = document.createElement('div');
    ripple.className = 'ripple';
    ripple.style.left = (x - 150) + 'px';
    ripple.style.top = (y - 150) + 'px';
    document.body.appendChild(ripple);
    
    setTimeout(() => ripple.remove(), 1000);
}

// Fuegos artificiales (optimizado)
function createFirework(x, y) {
    const particleCount = 20;
    for (let i = 0; i < particleCount; i++) {
        const firework = document.createElement('div');
        firework.className = 'firework';
        firework.style.left = x + 'px';
        firework.style.top = y + 'px';
        firework.style.background = colors[Math.floor(Math.random() * colors.length)];
        
        const angle = (Math.PI * 2 * i) / particleCount;
        const velocity = 100 + Math.random() * 100;
        const tx = Math.cos(angle) * velocity;
        const ty = Math.sin(angle) * velocity;
        
        firework.style.setProperty('--tx', tx + 'px');
        firework.style.setProperty('--ty', ty + 'px');
        
        document.body.appendChild(firework);
        
        setTimeout(() => firework.remove(), 1000);
    }
}

// Inicializar efectos de fondo
createStars();
createFloatingParticles();

cakeContainer.addEventListener('click', function(e) {
    const rect = cakeContainer.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;

    // Crear efecto de onda
    createRipple(x, y);

    // Animar el pastel que explota
    cakeContainer.classList.add('exploding');

    // Crear múltiples fuegos artificiales (optimizado)
    for (let i = 0; i < 3; i++) {
        setTimeout(() => {
            const fx = Math.random() * window.innerWidth;
            const fy = Math.random() * window.innerHeight * 0.5;
            createFirework(fx, fy);
        }, i * 400);
    }

    // Crear confetti (reducido para mejor rendimiento)
    for (let i = 0; i < 80; i++) {
        setTimeout(() => {
            createConfetti();
        }, i * 15);
    }

    // Crear globos (optimizado)
    for (let i = 0; i < 12; i++) {
        setTimeout(() => {
            createBalloon();
        }, i * 120);
    }

    // Mostrar mensaje de celebración
    setTimeout(() => {
        celebration.classList.remove('hidden');
        celebration.classList.add('show');
    }, 500);

    // Ocultar el pastel
    setTimeout(() => {
        cakeContainer.style.display = 'none';
    }, 500);

    // Continuar con fuegos artificiales durante 4 segundos (optimizado)
    const fireworkInterval = setInterval(() => {
        const fx = Math.random() * window.innerWidth;
        const fy = Math.random() * window.innerHeight * 0.6;
        createFirework(fx, fy);
    }, 800);

    setTimeout(() => {
        clearInterval(fireworkInterval);
    }, 4000);
});

function createConfetti() {
    const confetti = document.createElement('div');
    confetti.className = 'confetti';
    
    const color = colors[Math.floor(Math.random() * colors.length)];
    confetti.style.background = color;
    
    const startX = Math.random() * window.innerWidth;
    const startY = Math.random() * window.innerHeight;
    confetti.style.left = startX + 'px';
    confetti.style.top = startY + 'px';
    
    const endX = (Math.random() - 0.5) * 600;
    const endY = Math.random() * 600 + 200;
    confetti.style.setProperty('--x', endX + 'px');
    confetti.style.setProperty('--y', endY + 'px');
    
    const size = Math.random() * 10 + 5;
    confetti.style.width = size + 'px';
    confetti.style.height = size + 'px';
    
    document.body.appendChild(confetti);
    
    setTimeout(() => {
        confetti.classList.add('active');
    }, 10);
    
    setTimeout(() => {
        confetti.remove();
    }, 3000);
}

function createBalloon() {
    const balloon = document.createElement('div');
    balloon.className = 'balloon';
    
    const color = balloonColors[Math.floor(Math.random() * balloonColors.length)];
    balloon.style.background = color;
    
    const startX = Math.random() * (window.innerWidth - 60);
    balloon.style.left = startX + 'px';
    balloon.style.top = window.innerHeight + 'px';
    
    const rotate = (Math.random() - 0.5) * 60;
    balloon.style.setProperty('--rotate', rotate + 'deg');
    
    document.body.appendChild(balloon);
    
    setTimeout(() => {
        balloon.classList.add('active');
    }, 10);
    
    setTimeout(() => {
        balloon.remove();
    }, 4000);
}
