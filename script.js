// ============================================
// PRELOADER
// ============================================
window.addEventListener('load', () => {
    setTimeout(() => {
        document.getElementById('preloader').classList.add('hidden');
        startConfetti();
        startBalloons();
    }, 2000);
});

// ============================================
// CONFETTI
// ============================================
function startConfetti() {
    const canvas = document.getElementById('confetti-canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ['#ff6b9d', '#a29bfe', '#ffeaa7', '#f9ca24', '#ff9ff3', '#54a0ff', '#5f27cd', '#01a3a4'];
    const particles = [];

    class Particle {
        constructor() {
            this.reset();
        }

        reset() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * -canvas.height;
            this.size = Math.random() * 8 + 3;
            this.speedY = Math.random() * 2 + 1;
            this.speedX = Math.random() * 2 - 1;
            this.color = colors[Math.floor(Math.random() * colors.length)];
            this.rotation = Math.random() * 360;
            this.rotationSpeed = Math.random() * 4 - 2;
            this.opacity = Math.random() * 0.7 + 0.3;
            this.shape = Math.random() > 0.5 ? 'rect' : 'circle';
        }

        update() {
            this.y += this.speedY;
            this.x += this.speedX + Math.sin(this.y * 0.01) * 0.5;
            this.rotation += this.rotationSpeed;

            if (this.y > canvas.height + 20) {
                this.reset();
            }
        }

        draw() {
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate((this.rotation * Math.PI) / 180);
            ctx.globalAlpha = this.opacity;
            ctx.fillStyle = this.color;

            if (this.shape === 'rect') {
                ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size * 0.6);
            } else {
                ctx.beginPath();
                ctx.arc(0, 0, this.size / 2, 0, Math.PI * 2);
                ctx.fill();
            }

            ctx.restore();
        }
    }

    // Initial burst
    for (let i = 0; i < 80; i++) {
        const p = new Particle();
        p.y = Math.random() * canvas.height;
        particles.push(p);
    }

    // Continuous slow confetti
    let frameCount = 0;
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        frameCount++;

        // Slow down after initial burst
        if (frameCount > 300) {
            particles.forEach(p => {
                p.speedY = Math.max(p.speedY * 0.999, 0.5);
            });
        }

        requestAnimationFrame(animate);
    }

    animate();

    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

// ============================================
// BALLOONS
// ============================================
function startBalloons() {
    const container = document.getElementById('balloons');
    const balloonColors = ['#ff6b9d', '#a29bfe', '#ffeaa7', '#ff9ff3', '#54a0ff', '#01a3a4', '#f9ca24'];

    function createBalloon() {
        const balloon = document.createElement('div');
        balloon.classList.add('balloon');
        const color = balloonColors[Math.floor(Math.random() * balloonColors.length)];
        balloon.style.background = `radial-gradient(circle at 30% 30%, ${lighten(color)}, ${color})`;
        balloon.style.left = Math.random() * 100 + '%';
        balloon.style.animationDuration = (Math.random() * 8 + 8) + 's';
        balloon.style.width = (Math.random() * 20 + 30) + 'px';
        balloon.style.height = (Math.random() * 25 + 40) + 'px';
        container.appendChild(balloon);

        balloon.addEventListener('animationend', () => {
            balloon.remove();
        });
    }

    // Initial batch
    for (let i = 0; i < 5; i++) {
        setTimeout(createBalloon, i * 500);
    }

    // Continuous
    setInterval(createBalloon, 3000);
}

function lighten(hex) {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgb(${Math.min(r + 60, 255)}, ${Math.min(g + 60, 255)}, ${Math.min(b + 60, 255)})`;
}

// ============================================
// PHOTO CAROUSEL
// ============================================
(function () {
    const cards = document.querySelectorAll('.photo-card');
    const dotsContainer = document.getElementById('carouselDots');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    let current = 0;
    let autoplayInterval;

    // Create dots
    cards.forEach((_, i) => {
        const dot = document.createElement('div');
        dot.classList.add('carousel-dot');
        if (i === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goTo(i));
        dotsContainer.appendChild(dot);
    });

    function goTo(index) {
        cards[current].classList.remove('active');
        dotsContainer.children[current].classList.remove('active');
        current = (index + cards.length) % cards.length;
        cards[current].classList.add('active');
        dotsContainer.children[current].classList.add('active');
        resetAutoplay();
    }

    prevBtn.addEventListener('click', () => goTo(current - 1));
    nextBtn.addEventListener('click', () => goTo(current + 1));

    // Touch/Swipe support
    let touchStartX = 0;
    let touchEndX = 0;
    const track = document.getElementById('carouselTrack');

    track.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    track.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        const diff = touchStartX - touchEndX;
        if (Math.abs(diff) > 50) {
            if (diff > 0) goTo(current + 1);
            else goTo(current - 1);
        }
    }, { passive: true });

    // Autoplay
    function resetAutoplay() {
        clearInterval(autoplayInterval);
        autoplayInterval = setInterval(() => goTo(current + 1), 4000);
    }
    resetAutoplay();
})();

// ============================================
// BLOW CANDLES INTERACTION
// ============================================
(function () {
    const blowBtn = document.getElementById('blowBtn');
    const wishReveal = document.getElementById('wishReveal');
    const flames = document.querySelectorAll('.flame');

    blowBtn.addEventListener('click', () => {
        // Blow out candles one by one
        flames.forEach((flame, i) => {
            setTimeout(() => {
                flame.classList.add('out');
            }, i * 300);
        });

        // Show wish after all candles are out
        setTimeout(() => {
            blowBtn.classList.add('hidden');
            wishReveal.classList.add('show');
            triggerCelebration();
        }, flames.length * 300 + 500);
    });
})();

// ============================================
// CELEBRATION BURST
// ============================================
function triggerCelebration() {
    const canvas = document.getElementById('confetti-canvas');
    const ctx = canvas.getContext('2d');
    const colors = ['#ff6b9d', '#a29bfe', '#ffeaa7', '#f9ca24', '#ff9ff3', '#54a0ff', '#00ff88'];
    const bursts = [];

    for (let i = 0; i < 120; i++) {
        const angle = (Math.random() * Math.PI * 2);
        const speed = Math.random() * 8 + 3;
        bursts.push({
            x: canvas.width / 2,
            y: canvas.height / 2,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed - 3,
            size: Math.random() * 6 + 3,
            color: colors[Math.floor(Math.random() * colors.length)],
            life: 1,
            decay: Math.random() * 0.015 + 0.008
        });
    }

    function animateBurst() {
        bursts.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.1; // gravity
            p.life -= p.decay;

            if (p.life > 0) {
                ctx.save();
                ctx.globalAlpha = p.life;
                ctx.fillStyle = p.color;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
            }
        });

        if (bursts.some(p => p.life > 0)) {
            requestAnimationFrame(animateBurst);
        }
    }

    animateBurst();
}

// ============================================
// SCROLL ANIMATIONS
// ============================================
(function () {
    const sections = document.querySelectorAll('.gallery-section, .wishes-section, .cake-section, .connect-section');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        observer.observe(section);
    });
})();

// ============================================
// MUSIC TOGGLE (visual only - no audio file)
// ============================================
(function () {
    const btn = document.getElementById('musicToggle');
    let playing = false;

    btn.addEventListener('click', () => {
        playing = !playing;
        btn.classList.toggle('playing', playing);
        btn.textContent = playing ? '🎶' : '🎵';
    });
})();

// ============================================
// SPARKLE CURSOR TRAIL
// ============================================
(function () {
    let throttle = false;

    document.addEventListener('mousemove', (e) => {
        if (throttle) return;
        throttle = true;
        setTimeout(() => throttle = false, 80);

        const sparkle = document.createElement('div');
        sparkle.style.cssText = `
            position: fixed;
            left: ${e.clientX}px;
            top: ${e.clientY}px;
            width: 6px;
            height: 6px;
            background: ${['#ff6b9d', '#a29bfe', '#ffeaa7', '#f9ca24'][Math.floor(Math.random() * 4)]};
            border-radius: 50%;
            pointer-events: none;
            z-index: 9998;
            animation: sparkleOut 0.6s ease forwards;
        `;
        document.body.appendChild(sparkle);
        setTimeout(() => sparkle.remove(), 600);
    });

    // Add sparkle animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes sparkleOut {
            0% { opacity: 1; transform: scale(1); }
            100% { opacity: 0; transform: scale(0) translateY(-20px); }
        }
    `;
    document.head.appendChild(style);
})();
