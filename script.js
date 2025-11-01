/* ------------------------------
   Final script: typing + particles
   + 18s fade + 30s birthday + fireworks
   ------------------------------ */

/* Shayari content (unchanged) */
const shayariList = [
    "Uske birthday pe ek website banayi thi, dil ki baate likhi thi codes ke lines mein,\nHar click pe uski muskurahat chhupi thi, har word tha mere pyaar ke signs mein....",
    "Ab mera bday aane wala hai, shayad use yaad bhi na ho,\nPar dil maanta hai... voh tohfa uske dil mein kahin aaj bhi online ho."
];

const shayariText = document.getElementById('shayari');
const birthdayMsg = document.getElementById('birthdayMsg');
const bgMusic = document.getElementById('bgMusic');
const musicBtn = document.getElementById('musicBtn');
const likeBtn = document.getElementById('likeBtn');
const likeCountEl = document.getElementById('likeCount');

let index = 0;
let charIndex = 0;

/* Typing effect (keeps lines) */
function typeEffect() {
    if (charIndex === 0) {
        const p = document.createElement('p');
        p.className = 'line';
        shayariText.appendChild(p);
    }

    const current = shayariText.lastChild;
    const char = shayariList[index].charAt(charIndex);

    if (charIndex < shayariList[index].length) {
        current.innerHTML += (char === '\n' ? '<br>' : char);
        charIndex++;
        setTimeout(typeEffect, 90);
    } else {
        index++;
        charIndex = 0;
        if (index < shayariList.length) {
            setTimeout(typeEffect, 1200);
        } else {
            addSignatureAndStartFinishTimer();
        }
    }
}

/* Add signature and schedule final scene */
function addSignatureAndStartFinishTimer() {
    const sign = document.createElement('p');
    sign.className = 'signature';
    sign.innerHTML = '~ CHOUDHURY SHUBHAM';
    shayariText.appendChild(sign);

    // Start particles right away for ambience
    createParticleCombo();

// ⏱️ After 18 sec → Fade Shayari + Show Birthday Blast
setTimeout(() => {
    shayariText.classList.add("fadeOut");
    showBirthdayFireworks();
}, 18000);

}

/* Big Birthday Blast — Permanent text + Long fireworks */
function showBirthdayFireworks() {
    birthdayMsg.style.display = 'block';
    birthdayMsg.innerHTML = ""; // clear old

    const h = document.createElement('h1');
    h.className = "birthdayText pulse";
    h.textContent = "🎉 Happy Birthday To Me 🎉";
    birthdayMsg.appendChild(h);

    // Initial pop fireworks
    launchFireworks(15);

    // Fireworks loop 3 sec
    const loop = setInterval(() => launchFireworks(15), 1000);
    setTimeout(() => clearInterval(loop), 3000);
}


/* Launch multiple fireworks bursts around the center */
function launchFireworks(bursts) {
    for (let b = 0; b < bursts; b++) {
        setTimeout(() => {
            const centerX = window.innerWidth * (0.45 + (Math.random() - 0.5) * 0.2);
            const centerY = window.innerHeight * (0.35 + (Math.random() - 0.5) * 0.15);
            createFireworkBurst(centerX, centerY, 28 + Math.floor(Math.random() * 18));
        }, b * 300);
    }
}

/* Create a single firework burst (many small pieces) */
function createFireworkBurst(x, y, pieces) {
    for (let i = 0; i < pieces; i++) {
        const fw = document.createElement('div');
        fw.className = 'firework';
        document.body.appendChild(fw);

        // random purple-blue hue
        const hue = 250 + Math.random() * 80; // ~250-330 (blue-purple)
        fw.style.background = `hsl(${hue}, 80%, ${45 + Math.random() * 10}%)`;

        // position at center
        fw.style.left = `${x}px`;
        fw.style.top = `${y}px`;
        fw.style.width = `${6 + Math.random() * 6}px`;
        fw.style.height = `${8 + Math.random() * 14}px`;

        // give each a random trajectory by transform + animation
        const angle = Math.random() * Math.PI * 2;
        const dist = 120 + Math.random() * 360;
        const tx = Math.cos(angle) * dist;
        const ty = Math.sin(angle) * dist;

        fw.style.transition = `transform ${1.5 + Math.random() * 1.2}s cubic-bezier(.2,.8,.2,1), opacity 1.5s`;
        // initial tiny scale
        fw.style.transform = `translate(0px,0px) scale(0.6) rotate(0deg)`;
        // force layout then translate
        requestAnimationFrame(() => {
            fw.style.transform = `translate(${tx}px, ${ty}px) scale(1) rotate(${360 + Math.random() * 720}deg)`;
            fw.style.opacity = '0';
        });

        // remove after animation completes
        setTimeout(() => fw.remove(), 2500 + Math.random() * 1200);
    }
}

/* ------------------------
   Particle combo (lights + hearts + sparkles)
   ------------------------ */
function createParticleCombo() {
    const container = document.getElementById('particles');

    // soft bokeh lights (purple-blue mix)
    for (let i = 0; i < 18; i++) {
        const p = document.createElement('div');
        p.className = 'particle';
        // purple-blue gradient mix
        const hue = 230 + Math.floor(Math.random() * 80); // 230..310
        p.style.background = `radial-gradient(circle at 30% 30%, rgba(${hslToRgb(hue,80,65).join(',')},0.9), rgba(120,60,200,0.12))`;
        p.style.left = Math.random() * 100 + 'vw';
        p.style.top = Math.random() * 100 + 'vh';
        p.style.width = 6 + Math.random() * 18 + 'px';
        p.style.height = p.style.width;
        p.style.animation = (6 + Math.random() * 8) + 's linear infinite';
        p.style.animationName = Math.random() < 0.5 ? 'floatUpSlow' : (Math.random() < 0.5 ? 'floatUpMed' : 'floatUpFast');
        p.style.opacity = 0.6 + Math.random() * 0.4;
        container.appendChild(p);
        // auto remove in long run (safety)
        setTimeout(() => p.remove(), 300000);
    }

    // hearts floating
    for (let i = 0; i < 8; i++) {
        const h = document.createElement('div');
        h.className = 'p-heart';
        h.innerHTML = '💜'; // purple heart, will mix with blue via CSS color
        h.style.left = Math.random() * 100 + 'vw';
        h.style.top = Math.random() * 100 + 'vh';
        h.style.animation = (7 + Math.random() * 8) + 's linear infinite';
        h.style.animationName = Math.random() < 0.5 ? 'floatUpSlow' : 'floatUpMed';
        h.style.opacity = 0.6 + Math.random() * 0.4;
        h.style.fontSize = 14 + Math.random() * 14 + 'px';
        container.appendChild(h);
        setTimeout(() => h.remove(), 300000);
    }

    // tiny sparkles
    for (let i = 0; i < 30; i++) {
        const s = document.createElement('div');
        s.className = 'spark';
        s.style.left = Math.random() * 100 + 'vw';
        s.style.top = Math.random() * 100 + 'vh';
        s.style.background = `hsl(${240 + Math.random() * 60}, 90%, ${65 + Math.random() * 10}%)`;
        s.style.width = 3 + Math.random() * 6 + 'px';
        s.style.height = s.style.width;
        s.style.animation = (4 + Math.random() * 6) + 's linear infinite';
        s.style.animationName = Math.random() < 0.5 ? 'floatUpFast' : 'floatUpMed';
        s.style.opacity = 0.7;
        container.appendChild(s);
        setTimeout(() => s.remove(), 300000);
    }
}

/* small helper: convert HSL -> RGB (returns [r,g,b]) */
function hslToRgb(h, s, l) {
    // h: 0..360, s/l: 0..100
    s /= 100; l /= 100;
    const k = n => (n + h / 30) % 12;
    const a = s * Math.min(l, 1 - l);
    const f = n => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
    return [Math.round(255 * f(0)), Math.round(255 * f(8)), Math.round(255 * f(4))];
}

/* ------------------------
   Confetti-style quick emoji burst (kept for last-second pop)
   ------------------------ */
function confettiBlast() {
    const total = 24;
    for (let i = 0; i < total; i++) {
        const el = document.createElement('div');
        el.className = 'confetti';
        el.style.position = 'fixed';
        el.style.left = (40 + Math.random() * 20) + 'vw';
        el.style.top = '20vh';
        el.style.zIndex = 35;
        el.style.fontSize = (18 + Math.random() * 22) + 'px';
        el.innerHTML = Math.random() < 0.6 ? '🎊' : '✨';
        document.body.appendChild(el);
        // fall animation using simple translate
        const dx = (Math.random() - 0.5) * 200;
        const dy = 100 + Math.random() * 80;
        el.style.transition = `transform ${2 + Math.random()*1.5}s cubic-bezier(.2,.8,.2,1), opacity 2.2s`;
        requestAnimationFrame(() => {
            el.style.transform = `translate(${dx}px, ${dy + 300}px) rotate(${Math.random()*720}deg)`;
            el.style.opacity = '0';
        });
        setTimeout(() => el.remove(), 3200);
    }
}

/* ------------------------
   UI controls: music + like
   ------------------------ */
let likeCount = 0;
if (likeBtn && likeCountEl) {
    likeBtn.addEventListener('click', () => {
        likeCount++;
        likeCountEl.textContent = likeCount;
    });
}
if (musicBtn && bgMusic) {
    musicBtn.addEventListener('click', () => {
        if (bgMusic.paused) {
            bgMusic.play().catch(()=>{}); // ignore autoplay block errors
            musicBtn.innerText = '⏸️ Pause Music';
        } else {
            bgMusic.pause();
            musicBtn.innerText = '🎵 Play Music';
        }
    });
}

/* ------------------------
   Start typing + ambient particles
   ------------------------ */
typeEffect();

/* start background audio autoplay attempt (user gesture may be required) */
bgMusic.volume = 0.85;
bgMusic.loop = true;
bgMusic.preload = 'auto';
/* try to play, but browsers may block it until user interacts */
bgMusic.play().catch(()=>{ /* no-op */ });

/* Add a few subtle floating hearts to keep romance alive */
for (let i = 0; i < 6; i++) {
    const h = document.createElement('div');
    h.className = 'heart';
    h.style.left = Math.random() * 100 + 'vw';
    h.style.animationDuration = (10 + Math.random() * 10) + 's';
    h.innerHTML = '💙';
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 26000);
}
