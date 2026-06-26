/**
 * ==========================================================================
 * 1. CONFIGURATION, GLOBAL STATE & INITIALIZATION
 * ==========================================================================
 */
const CONFIG = {
    wishes: [
        "Wishing you a year filled with endless laughter! 🎉",
        "May all your deep dreams and beautiful goals come true. ✨",
        "To the truest, brightest best friend in the world! ❤️",
        "Cheers to more incredible inside jokes and memories together! 🥂"
    ],
    quotes: [
        "\"A true friend is the greatest of all blessings.\" — Unknown",
        "\"Count your age by friends, not years. Count your life by smiles, not tears.\"",
        "\"Good friends are like stars. You don't always see them, but you know they're always there.\"",
        "\"The best way to predict your future is to create it. Shine bright today!\""
    ],
    initialCelebrationDuration: 30000 // 30 seconds for automatic non-stop fireworks
};

let state = {
    isMuted: false,
    candlesLit: true,
    giftOpened: false,
    continuousFireworks: true
};

window.addEventListener('DOMContentLoaded', () => {
    initLoader();
    initCustomCursor();
    initNightSkyEnvironment();
    initPakistanClock();
    initTypingAnimation();
    initQuoteCarousel();
    initScrollReveal();
    initAudioSystem();
    initInteractiveElements();
    initFireworksEngine();
    initBalloonsAndEmojis();
    initControlHub();
    initEasterEgg();
});

/**
 * ==========================================================================
 * 2. PRELOADER & SCROLL REVEAL UTILITIES
 * ==========================================================================
 */
function initLoader() {
    const loader = document.getElementById('loading-screen');
    const fill = document.querySelector('.progress-fill');
    let width = 0;
    
    const interval = setInterval(() => {
        width += Math.floor(Math.random() * 15) + 5;
        if (width >= 100) {
            width = 100;
            clearInterval(interval);
            setTimeout(() => {
                loader.style.opacity = '0';
                loader.style.visibility = 'hidden';
                // Safe-trigger audio playback on human engagement boundary
                document.body.addEventListener('click', startAudioFadeIn, { once: true });
            }, 400);
        }
        fill.style.width = width + '%';
    }, 100);
}

function initScrollReveal() {
    const elements = document.querySelectorAll('.scroll-reveal');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
            }
        });
    }, { threshold: 0.1 });
    
    elements.forEach(el => observer.observe(el));
}

/**
 * ==========================================================================
 * 3. CUSTOM MOUSE ENGINE WITH PARTICLES
 * ==========================================================================
 */
function initCustomCursor() {
    const cursor = document.getElementById('custom-cursor');
    const particleContainer = document.getElementById('cursor-particle-container');

    window.addEventListener('mousemove', (e) => {
        cursor.style.left = `${e.clientX}px`;
        cursor.style.top = `${e.clientY}px`;

        if (Math.random() < 0.15) {
            createCursorParticle(e.clientX, e.clientY);
        }
    });

    function createCursorParticle(x, y) {
        const p = document.createElement('div');
        p.style.position = 'absolute';
        p.style.left = `${x}px`;
        p.style.top = `${y}px`;
        p.style.width = `${Math.random() * 4 + 2}px`;
        p.style.height = p.style.width;
        p.style.background = '#ffd700';
        p.style.borderRadius = '50%';
        p.style.pointerEvents = 'none';
        p.style.boxShadow = '0 0 6px #ffd700';
        p.style.transform = 'translate(-50%, -50%)';
        particleContainer.appendChild(p);

        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 2 + 1;
        let posX = x;
        let posY = y;
        let opacity = 1;

        function animateP() {
            posX += Math.cos(angle) * speed;
            posY += Math.sin(angle) * speed + 0.2; // slight gravity
            opacity -= 0.02;
            p.style.left = `${posX}px`;
            p.style.top = `${posY}px`;
            p.style.opacity = opacity;

            if (opacity > 0) {
                requestAnimationFrame(animateP);
            } else {
                p.remove();
            }
        }
        requestAnimationFrame(animateP);
    }
}

/**
 * ==========================================================================
 * 4. SYSTEM ENVIRONMENT ENGINE (STARS, FIREFLIES, CLOCK)
 * ==========================================================================
 */
function initNightSkyEnvironment() {
    const starsContainer = document.getElementById('stars-container');
    const firefliesContainer = document.getElementById('fireflies-container');
    const shootingStarsContainer = document.getElementById('shooting-stars-container');

    // Twinkling Stars Generation
    for (let i = 0; i < 120; i++) {
        const star = document.createElement('div');
        star.style.position = 'absolute';
        star.style.left = `${Math.random() * 100}vw`;
        star.style.top = `${Math.random() * 70}vh`;
        const size = Math.random() * 2.5 + 1;
        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        star.style.background = '#ffffff';
        star.style.borderRadius = '50%';
        star.style.opacity = Math.random();
        star.style.animation = `blink ${Math.random() * 3 + 2}s infinite alternate`;
        starsContainer.appendChild(star);
    }

    // Fireflies Generation
    for (let i = 0; i < 25; i++) {
        const ff = document.createElement('div');
        ff.style.position = 'absolute';
        ff.style.left = `${Math.random() * 100}vw`;
        ff.style.top = `${Math.random() * 100}vh`;
        ff.style.width = '5px';
        ff.style.height = '5px';
        ff.style.background = '#adff2f';
        ff.style.borderRadius = '50%';
        ff.style.boxShadow = '0 0 10px #adff2f';
        ff.style.opacity = Math.random();
        
        firefliesContainer.appendChild(ff);
        animateFirefly(ff);
    }

    function animateFirefly(el) {
        let x = parseFloat(el.style.left);
        let y = parseFloat(el.style.top);
        
        function move() {
            x += (Math.random() - 0.5) * 1.5;
            y += (Math.random() - 0.5) * 1.5;
            el.style.left = `${(x + 100) % 100}vw`;
            el.style.top = `${(y + 100) % 100}vh`;
            el.style.opacity = Math.sin(Date.now() * 0.002) * 0.5 + 0.5;
            requestAnimationFrame(move);
        }
        move();
    }

    // Periodic Shooting Stars Loop
    setInterval(() => {
        const sStar = document.createElement('div');
        sStar.style.position = 'absolute';
        sStar.style.width = '100px';
        sStar.style.height = '2px';
        sStar.style.background = 'linear-gradient(to right, white, transparent)';
        sStar.style.left = `${Math.random() * 70}vw`;
        sStar.style.top = `${Math.random() * 40}vh`;
        sStar.style.transform = 'rotate(-35deg)';
        sStar.style.opacity = '1';
        sStar.style.transition = 'transform 1.2s ease-in, opacity 1.2s';
        
        shootingStarsContainer.appendChild(sStar);

        setTimeout(() => {
            sStar.style.transform = 'translate(300px, 210px) rotate(-35deg)';
            sStar.style.opacity = '0';
            setTimeout(() => sStar.remove(), 1200);
        }, 50);
    }, 6000);
}

function initPakistanClock() {
    const clockEl = document.getElementById('pak-clock');
    setInterval(() => {
        // Enforce synchronization to Pakistan Time Standard (UTC+5)
        const options = { timeZone: 'Asia/Karachi', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false };
        const pktString = new Intl.DateTimeFormat('en-US', options).format(new Date());
        clockEl.innerText = `PKT: ${pktString}`;
    }, 1000);
}

/**
 * ==========================================================================
 * 5. TYPING ENGINE & TEXT ANIMATIONS
 * ==========================================================================
 */
function initTypingAnimation() {
    const textTarget = document.getElementById('typing-text');
    let currentWishIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function type() {
        const currentString = CONFIG.wishes[currentWishIndex];
        if (isDeleting) {
            textTarget.innerText = currentString.substring(0, charIndex--);
        } else {
            textTarget.innerText = currentString.substring(0, charIndex++);
        }

        let typeSpeed = isDeleting ? 40 : 80;

        if (!isDeleting && charIndex === currentString.length + 1) {
            typeSpeed = 2500; // Freeze at full message
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            currentWishIndex = (currentWishIndex + 1) % CONFIG.wishes.length;
            typeSpeed = 500;
        }

        setTimeout(type, typeSpeed);
    }
    type();
}

function initQuoteCarousel() {
    const quoteTarget = document.getElementById('inspirational-quote');
    let index = 0;
    
    setInterval(() => {
        quoteTarget.style.opacity = 0;
        setTimeout(() => {
            index = (index + 1) % CONFIG.quotes.length;
            quoteTarget.innerText = CONFIG.quotes[index];
            quoteTarget.style.opacity = 1;
        }, 500);
    }, 6000);
    
    // Primary injection
    quoteTarget.innerText = CONFIG.quotes[0];
}

/**
 * ==========================================================================
 * 6. HARDWARE AUDIO ENGINE (FADE MECHANICS)
 * ==========================================================================
 */
const audioCtx = { el: null, elementInit: false };

function initAudioSystem() {
    audioCtx.el = document.getElementById('bg-music');
    const muteBtn = document.getElementById('btn-mute');
    const slider = document.getElementById('volume-slider');

    muteBtn.addEventListener('click', (e) => {
        applyRipple(e);
        state.isMuted = !state.isMuted;
        audioCtx.el.muted = state.isMuted;
        muteBtn.innerHTML = state.isMuted ? '<i class="fas fa-volume-mute"></i>' : '<i class="fas fa-volume-up"></i>';
    });

    slider.addEventListener('input', (e) => {
        audioCtx.el.volume = e.target.value;
    });
}

function startAudioFadeIn() {
    if (audioCtx.elementInit) return;
    audioCtx.elementInit = true;
    audioCtx.el.volume = 0;
    audioCtx.el.play().catch(() => {/* System Intercept Autoplay prevention safely managed */});
    
    let vol = 0;
    const fade = setInterval(() => {
        vol += 0.05;
        if (vol >= 0.5) {
            vol = 0.5;
            clearInterval(fade);
        }
        audioCtx.el.volume = vol;
        document.getElementById('volume-slider').value = vol;
    }, 200);
}

/**
 * ==========================================================================
 * 7. CORE CELEBRATION COMPONENTS (CAKE, GIFT BOX)
 * ==========================================================================
 */
function initInteractiveElements() {
    // Candle Extinguishing Implementation
    const blowBtn = document.getElementById('btn-blow-candles');
    const flames = document.querySelectorAll('.flame');
    const candleSetup = document.querySelector('.candle-setup');

    blowBtn.addEventListener('click', (e) => {
        applyRipple(e);
        if (!state.candlesLit) return;
        state.candlesLit = false;
        
        flames.forEach(flame => {
            flame.classList.add('extinguished');
            // Produce smoke elements dynamically
            const smoke = document.createElement('div');
            smoke.className = 'smoke';
            flame.parentElement.appendChild(smoke);
            setTimeout(() => smoke.remove(), 1500);
        });

        triggerConfettiExplosion();
        blowBtn.innerText = "Make a Wish True! ✨";
        blowBtn.style.background = "#555";
    });

    // Gift Box Unwrapping Trigger Array
    const gift = document.getElementById('interactive-gift');
    const secretMsg = document.getElementById('hidden-gift-message');

    gift.addEventListener('click', function physicsOpen() {
        if (state.giftOpened) return;
        state.giftOpened = true;
        
        gift.classList.add('opened');
        secretMsg.classList.add('reveal');
        
        triggerConfettiExplosion();
        for (let i = 0; i < 5; i++) {
            setTimeout(spawnClusterFirework, i * 200);
        }
    });
}

/**
 * ==========================================================================
 * 8. HTML5 CANVAS FIREWORKS SIMULATION ENGINE
 * ==========================================================================
 */
let canvas, ctx, fireworksArray = [], particlesArray = [];

function initFireworksEngine() {
    canvas = document.getElementById('fireworks-canvas');
    ctx = canvas.getContext('2d');
    
    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resize);
    resize();

    class Firework {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = canvas.height;
            this.targetY = Math.random() * (canvas.height * 0.5);
            this.speed = Math.random() * 4 + 3;
            this.angle = Math.atan2(this.targetY - this.y, this.x - this.x);
            this.color = `hsl(${Math.random() * 360}, 100%, 60%)`;
            this.exploded = false;
        }
        update() {
            this.y -= this.speed;
            if (this.y <= this.targetY) {
                this.exploded = true;
                explodeFirework(this.x, this.y, this.color);
            }
        }
        draw() {
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    class Particle {
        constructor(x, y, color) {
            this.x = x;
            this.y = y;
            this.color = color;
            this.angle = Math.random() * Math.PI * 2;
            this.speed = Math.random() * 5 + 1;
            this.gravity = 0.06;
            this.alpha = 1;
            this.decay = Math.random() * 0.015 + 0.008;
        }
        update() {
            this.x += Math.cos(this.angle) * this.speed;
            this.y += Math.sin(this.angle) * this.speed + this.gravity;
            this.alpha -= this.decay;
        }
        draw() {
            ctx.save();
            ctx.globalAlpha = this.alpha;
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.arc(this.x, this.y, 2, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
    }

    function explodeFirework(x, y, color) {
        for (let i = 0; i < 40; i++) {
            particlesArray.push(new Particle(x, y, color));
        }
    }

    function loop() {
        ctx.fillStyle = 'rgba(3, 3, 19, 0.2)'; // trail retention factor
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        if (state.continuousFireworks && Math.random() < 0.04) {
            fireworksArray.push(new Firework());
        }

        fireworksArray = fireworksArray.filter(f => !f.exploded);
        fireworksArray.forEach(f => { f.update(); f.draw(); });

        particlesArray = particlesArray.filter(p => p.alpha > 0);
        particlesArray.forEach(p => { p.update(); p.draw(); });

        requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);

    // Turn off automatic explosion loop down the line
    setTimeout(() => {
        state.continuousFireworks = false;
        // Trigger epilogue view window contextually
        document.getElementById('epilogue-screen').classList.add('active');
    }, CONFIG.initialCelebrationDuration);
}

function spawnClusterFirework() {
    if (!canvas) return;
    // Directly push explosion sequence particles at absolute random vectors
    const randomColor = `hsl(${Math.random() * 360}, 100%, 70%)`;
    const targetX = Math.random() * canvas.width;
    const targetY = Math.random() * (canvas.height * 0.6);
    for (let i = 0; i < 50; i++) {
        particlesArray.push(new (class {
            constructor() {
                this.x = targetX; this.y = targetY; this.color = randomColor;
                this.angle = Math.random() * Math.PI * 2; this.speed = Math.random() * 6 + 2;
                this.gravity = 0.05; this.alpha = 1; this.decay = 0.015;
            }
            update() { this.x += Math.cos(this.angle) * this.speed; this.y += Math.sin(this.angle) * this.speed + this.gravity; this.alpha -= this.decay; }
            draw() { ctx.save(); ctx.globalAlpha = this.alpha; ctx.fillStyle = this.color; ctx.beginPath(); ctx.arc(this.x, this.y, 2.5, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }
        })());
    }
}

/**
 * ==========================================================================
 * 9. BALLOONS & FLOATING ENVIRONMENTAL ELEMENTS
 * ==========================================================================
 */
function initBalloonsAndEmojis() {
    const balloonContainer = document.getElementById('balloon-container');
    const emojiContainer = document.getElementById('emoji-container');
    const colors = ['#ff1744', '#00e676', '#2979ff', '#ffea00', '#d500f9', '#ff9100'];
    const emojis = ['🎂', '🎈', '🎉', '🎁', '❤️', '✨'];

    // Balanced generation sequences
    setInterval(() => {
        if(document.hidden) return;
        createBalloon();
        createFloatingEmoji();
    }, 1800);

    function createBalloon() {
        const b = document.createElement('div');
        b.className = 'floating-balloon';
        const color = colors[Math.floor(Math.random() * colors.length)];
        b.style.color = color;
        b.style.background = color;
        b.style.left = `${Math.random() * 90}vw`;
        b.style.setProperty('--speed', `${Math.random() * 6 + 6}s`);
        b.style.setProperty('--sway', `${Math.random() * 80 - 40}px`);

        const string = document.createElement('div');
        string.className = 'balloon-string';
        b.appendChild(string);

        b.addEventListener('click', () => {
            b.classList.add('pop-effect');
            setTimeout(() => b.remove(), 200);
        });

        balloonContainer.appendChild(b);
        setTimeout(() => b.remove(), 12000);
    }

    function createFloatingEmoji() {
        const e = document.createElement('div');
        e.innerText = emojis[Math.floor(Math.random() * emojis.length)];
        e.style.position = 'absolute';
        e.style.fontSize = `${Math.random() * 1.5 + 1.5}rem`;
        e.style.left = `${Math.random() * 95}vw`;
        e.style.top = '105vh';
        e.style.transition = 'transform 8s linear, opacity 8s';
        e.style.pointerEvents = 'none';

        emojiContainer.appendChild(e);

        setTimeout(() => {
            e.style.transform = `translateY(-115vh) translateX(${Math.random() * 100 - 50}px) rotate(${Math.random() * 360}deg)`;
            setTimeout(() => e.remove(), 8000);
        }, 50);
    }
}

function triggerConfettiExplosion() {
    const container = document.getElementById('emoji-container');
    for (let i = 0; i < 70; i++) {
        const conf = document.createElement('div');
        conf.style.position = 'absolute';
        conf.style.width = `${Math.random() * 8 + 5}px`;
        conf.style.height = `${Math.random() * 12 + 5}px`;
        conf.style.background = `hsl(${Math.random() * 360}, 100%, 60%)`;
        conf.style.left = `${Math.random() * 100}vw`;
        conf.style.top = `${window.scrollY + Math.random() * 400 - 100}px`;
        conf.style.opacity = '1';
        conf.style.transform = 'rotate(0deg)';
        conf.style.transition = 'transform 3s cubic-bezier(0.1, 0.8, 0.3, 1), opacity 3s, top 3s ease-out';
        
        container.appendChild(conf);

        setTimeout(() => {
            conf.style.top = `${parseFloat(conf.style.top) + Math.random() * 400 + 200}px`;
            conf.style.transform = `rotate(${Math.random() * 720}deg) translateX(${Math.random() * 100 - 50}px)`;
            conf.style.opacity = '0';
            setTimeout(() => conf.remove(), 3000);
        }, 50);
    }
}

/**
 * ==========================================================================
 * 10. HUB LOGIC SYSTEMS & GRAPHIC GENERATORS
 * ==========================================================================
 */
function initControlHub() {
    document.getElementById('hub-fireworks').addEventListener('click', (e) => { applyRipple(e); spawnClusterFirework(); spawnClusterFirework(); });
    document.getElementById('hub-confetti').addEventListener('click', (e) => { applyRipple(e); triggerConfettiExplosion(); });
    
    document.getElementById('hub-restart').addEventListener('click', (e) => {
        applyRipple(e);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        state.continuousFireworks = true;
        // Relight candles dynamically
        state.candlesLit = true;
        document.querySelectorAll('.flame').forEach(f => f.classList.remove('extinguished'));
        const btnBlow = document.getElementById('btn-blow-candles');
        btnBlow.innerText = "Blow Candles";
        btnBlow.style.background = "linear-gradient(135deg, #b8860b, #ffd700)";
    });

    document.getElementById('btn-fullscreen').addEventListener('click', () => {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen();
        } else if (document.exitFullscreen) {
            document.exitFullscreen();
        }
    });

    document.getElementById('btn-close-epilogue').addEventListener('click', () => {
        document.getElementById('epilogue-screen').classList.remove('active');
    });

    // Native Image Card Render Downloader Pipeline
    document.getElementById('hub-download').addEventListener('click', () => {
        const dlCanvas = document.getElementById('download-canvas');
        const dlCtx = dlCanvas.getContext('2d');
        dlCanvas.width = 800;
        dlCanvas.height = 500;

        // Draw premium dynamic greeting composition matrix
        dlCtx.fillStyle = '#030313';
        dlCtx.fillRect(0, 0, 800, 500);

        // Gold bordered bounds
        dlCtx.strokeStyle = '#ffd700';
        dlCtx.lineWidth = 4;
        dlCtx.strokeRect(20, 20, 760, 460);

        dlCtx.fillStyle = '#ffd700';
        dlCtx.font = "48px 'Great Vibes', serif, cursive";
        dlCtx.textAlign = "center";
        dlCtx.fillText("Happy Birthday Misbah! 🎉", 400, 150);

        dlCtx.fillStyle = '#ffffff';
        dlCtx.font = "20px 'Poppins', sans-serif";
        dlCtx.fillText("May your special year ahead be absolutely legendary,", 400, 260);
        dlCtx.fillText("overflowing with true smile, heavy health, and global successes.", 400, 300);

        dlCtx.fillStyle = '#b8860b';
        dlCtx.font = "16px sans-serif";
        dlCtx.fillText("~ Captured beautifully on your celebration day ~", 400, 410);

        // Extract physical download link bound
        const link = document.createElement('a');
        link.download = 'Misbah_Birthday_Greeting.png';
        link.href = dlCanvas.toDataURL('image/png');
        link.click();
    });

    // Social Matrix Share Routers
    const currentURL = encodeURIComponent(window.location.href);
    const textMessage = encodeURIComponent("Hey Misbah! Check out this premium Birthday Surprise website made specially for you! 🎉 Base link here: ");
    
    document.getElementById('share-wa').addEventListener('click', () => window.open(`https://api.whatsapp.com/send?text=${textMessage}${currentURL}`, '_blank'));
    document.getElementById('share-fb').addEventListener('click', () => window.open(`https://www.facebook.com/sharer/sharer.php?u=${currentURL}`, '_blank'));
    document.getElementById('share-x').addEventListener('click', () => window.open(`https://twitter.com/intent/tweet?text=${textMessage}&url=${currentURL}`, '_blank'));
}

/**
 * ==========================================================================
 * 11. EASTER EGGS & EVENT STRUCTS
 * ==========================================================================
 */
function initEasterEgg() {
    window.addEventListener('keydown', (e) => {
        // Intercepting specific validation key bound
        if (e.key === 'a' || e.key === 'A') {
            spawnClusterFirework();
            triggerConfettiExplosion();
        }
    });
}

function applyRipple(e) {
    const btn = e.currentTarget;
    const ripple = document.createElement('span');
    ripple.className = 'ripple';
    const rect = btn.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    ripple.style.width = ripple.style.height = `${size}px`;
    ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
    ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
    
    btn.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
}