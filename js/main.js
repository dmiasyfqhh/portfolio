/* ─────────────────────────────────────────────
   damia.dev — site scripts
   ───────────────────────────────────────────── */

// Marks that JS is running so css/style.css can arm the scroll-reveal
// animations. If this file fails to load, content stays visible instead
// of being stuck hidden (see .js .clip-reveal / .js .up-reveal in the CSS).
document.documentElement.classList.add('js');

/* ── DATA ── */

const deviconUrl = icon =>
    `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${icon}.svg`;

// One array per marquee row; each .mtrack in the DOM renders one row
// (duplicated once inside the track to make the loop seamless).
const skillRows = [
    [
        { name: 'Flutter',    icon: 'flutter/flutter-original' },
        { name: 'Dart',       icon: 'dart/dart-original' },
        { name: 'Python',     icon: 'python/python-original' },
        { name: 'Firebase',   icon: 'firebase/firebase-original' },
        { name: 'FastAPI',    icon: 'fastapi/fastapi-original' },
        { name: 'Node.js',    icon: 'nodejs/nodejs-original' },
        { name: 'PHP',        icon: 'php/php-original' },
        { name: 'JavaScript', icon: 'javascript/javascript-original' },
    ],
    [
        { name: 'HTML5',     icon: 'html5/html5-original' },
        { name: 'CSS3',      icon: 'css3/css3-original' },
        { name: 'Figma',     icon: 'figma/figma-original' },
        { name: 'Git',       icon: 'git/git-original' },
        { name: 'GitHub',    icon: 'github/github-original' },
        { name: 'VS Code',   icon: 'vscode/vscode-original' },
        { name: 'Azure',     icon: 'azure/azure-original' },
        { name: 'WordPress', icon: 'wordpress/wordpress-plain' },
    ],
];

const projects = [
    {
        category: 'Internship · Mobile + Web',
        title: 'QudwahFlix',
        description: 'Firebase-backed multimedia streaming app with video playback, ' +
            'in-app payments, and push notifications. Built companion Flutter Web ' +
            'admin dashboard — sole developer throughout the internship.',
        tech: ['Flutter', 'Firebase', 'Node.js', 'PHP', 'SenangPay'],
        github: 'https://github.com/dmiasyfqhh',
    },
    {
        category: 'Personal · Full-Stack',
        title: 'GO Putrajaya',
        description: 'Full-stack event discovery app for Putrajaya residents. Flutter ' +
            'MD3 frontend + Python FastAPI backend with BeautifulSoup scraping, ' +
            'personalised recommendations, and 6-hour server caching.',
        tech: ['Flutter', 'Python', 'FastAPI', 'Google Maps', 'BeautifulSoup'],
        github: 'https://github.com/dmiasyfqhh',
    },
    {
        category: 'FYP · Award Winner 🥇',
        title: 'SpeakEasy Nihongo',
        description: 'Japanese pronunciation training app with real-time voice scoring ' +
            'via Azure Speech API. Gold Award at i-SPIKE 2025 — 3rd International ' +
            'Exhibition & Symposium, UiTM Kedah.',
        tech: ['Flutter', 'Azure Speech', 'Dart', 'Figma'],
        github: 'https://github.com/dmiasyfqhh',
    },
    {
        category: 'Personal · Mobile',
        title: 'Jom Khatam',
        description: 'Quran reading progress tracker with streak system, Khatam ' +
            'recording, and group battle features for community motivation. ' +
            'Light/dark theme with Provider state management.',
        tech: ['Flutter', 'Firebase', 'Provider', 'Dart'],
        github: 'https://github.com/dmiasyfqhh',
    },
];

/* ── RENDER SKILLS MARQUEE ── */

document.querySelectorAll('.mtrack').forEach((track, rowIndex) => {
    const row = document.createElement('div');
    row.className = 'mrow';
    row.innerHTML = skillRows[rowIndex].map(skill =>
        `<div class="chip"><img src="${deviconUrl(skill.icon)}" alt="${skill.name}">${skill.name}</div>`
    ).join('');

    const loopCopy = row.cloneNode(true);
    loopCopy.setAttribute('aria-hidden', 'true');
    track.append(row, loopCopy);
});

/* ── RENDER PROJECT CARDS ── */

const projectScroll = document.getElementById('pscroll');
projectScroll.innerHTML = projects.map((project, i) => `
    <div class="pcard">
        <div class="pnum">${String(i + 1).padStart(2, '0')}</div>
        <div class="pcat">${project.category}</div>
        <h3 class="ptitle">${project.title}</h3>
        <p class="pdesc">${project.description}</p>
        <div class="ptechs">${project.tech.map(t => `<span class="ttag">${t}</span>`).join('')}</div>
        <div class="plinks">
            <a href="${project.github}" class="plink" target="_blank" rel="noopener"><i class="fab fa-github"></i> GitHub</a>
        </div>
    </div>`
).join('');

/* ── CUSTOM CURSOR (mouse devices only) ── */

if (matchMedia('(pointer: fine)').matches) {
    const cursorDot = document.getElementById('cursorDot');
    const cursorRing = document.getElementById('cursorRing');
    let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;

    window.addEventListener('mousemove', e => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        cursorDot.style.left = mouseX + 'px';
        cursorDot.style.top = mouseY + 'px';
    });

    (function followMouse() {
        ringX += (mouseX - ringX) * 0.11;
        ringY += (mouseY - ringY) * 0.11;
        cursorRing.style.left = ringX + 'px';
        cursorRing.style.top = ringY + 'px';
        requestAnimationFrame(followMouse);
    })();

    document.querySelectorAll('a,button,.pcard,.chip').forEach(el => {
        el.addEventListener('mouseenter', () => document.body.classList.add('hovering'));
        el.addEventListener('mouseleave', () => document.body.classList.remove('hovering'));
    });

    /* magnetic pull on elements marked .mag */
    document.querySelectorAll('.mag').forEach(el => {
        el.addEventListener('mousemove', e => {
            const rect = el.getBoundingClientRect();
            const offsetX = e.clientX - (rect.left + rect.width / 2);
            const offsetY = e.clientY - (rect.top + rect.height / 2);
            if (Math.hypot(offsetX, offsetY) < rect.width * 0.9) {
                el.style.transform = `translate(${offsetX * 0.32}px,${offsetY * 0.32}px)`;
            }
        });
        el.addEventListener('mouseleave', () => { el.style.transform = ''; });
    });
}

/* ── HERO TEXT SCRAMBLE ── */

const SCRAMBLE_CHARS = "!<>-_\\/[]{}=+?#@ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

function scramble(el) {
    const original = el.getAttribute('data-t');
    const totalTicks = original.length * 5;
    let tick = 0;
    const timer = setInterval(() => {
        el.textContent = original.split('').map((ch, i) => {
            if (ch === ' ') return ' ';
            if (i < Math.floor(tick / 5)) return ch;
            return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
        }).join('');
        tick++;
        if (tick > totalTicks) {
            el.textContent = original;
            clearInterval(timer);
        }
    }, 38);
}

window.addEventListener('load', () => {
    setTimeout(() => {
        document.querySelectorAll('.hline').forEach((el, i) => {
            setTimeout(() => scramble(el), i * 280);
        });
    }, 200);
});

/* ── SCROLL REVEALS ── */

const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const delay = parseInt(entry.target.dataset.d || 0);
            setTimeout(() => entry.target.classList.add('on'), delay);
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.12 });

document.querySelectorAll('.clip-reveal,.up-reveal').forEach(el => {
    // stagger siblings: each reveal in the same parent starts 90ms after the previous
    const siblings = el.parentElement.querySelectorAll('.clip-reveal,.up-reveal');
    el.dataset.d = Array.from(siblings).indexOf(el) * 90;
    revealObserver.observe(el);
});

// Fallback: some ad-blockers / privacy extensions neuter IntersectionObserver
// (treated as a scroll-tracking API), so its callback silently never fires.
// On scroll, force-reveal anything already on screen that the observer missed —
// content should never be able to get stuck invisible.
function revealVisibleFallback() {
    document.querySelectorAll('.clip-reveal:not(.on), .up-reveal:not(.on)').forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) el.classList.add('on');
    });
}
window.addEventListener('scroll', revealVisibleFallback, { passive: true });
window.addEventListener('load', revealVisibleFallback);
revealVisibleFallback();

/* ── PROJECTS DRAG-SCROLL ── */

let isDragging = false, dragStartX = 0, dragStartScroll = 0;

projectScroll.addEventListener('mousedown', e => {
    isDragging = true;
    projectScroll.classList.add('drag');
    dragStartX = e.pageX - projectScroll.offsetLeft;
    dragStartScroll = projectScroll.scrollLeft;
});
projectScroll.addEventListener('mouseleave', () => { isDragging = false; projectScroll.classList.remove('drag'); });
projectScroll.addEventListener('mouseup',    () => { isDragging = false; projectScroll.classList.remove('drag'); });
projectScroll.addEventListener('mousemove', e => {
    if (!isDragging) return;
    e.preventDefault();
    projectScroll.scrollLeft = dragStartScroll - (e.pageX - projectScroll.offsetLeft - dragStartX) * 1.4;
});

/* ── NAV: scrolled state + active section ── */

const navbar = document.getElementById('navbar');
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
    let currentSection = '';
    sections.forEach(s => { if (window.scrollY >= s.offsetTop - 220) currentSection = s.id; });
    navLinks.forEach(link =>
        link.classList.toggle('active', link.getAttribute('href') === '#' + currentSection));
});

/* ── MOBILE MENU ── */

const menuButton = document.getElementById('menuBtn');

function setMenu(open) {
    navbar.classList.toggle('open', open);
    document.body.classList.toggle('menu-open', open);
    menuButton.setAttribute('aria-expanded', open);
    menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}

menuButton.addEventListener('click', () => setMenu(!navbar.classList.contains('open')));

navLinks.forEach(link => link.addEventListener('click', e => {
    if (!navbar.classList.contains('open')) return;
    // close the menu first, then scroll explicitly — the default anchor jump
    // can race with the body scroll-lock being released
    e.preventDefault();
    setMenu(false);
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        history.pushState(null, '', link.getAttribute('href'));
    }
}));
