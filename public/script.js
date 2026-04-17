document.addEventListener('DOMContentLoaded', () => {
    gsap.registerPlugin(ScrollTrigger);

    // --- Cursor Glow ---
    const glow = document.getElementById('glow');
    if (window.innerWidth > 1024) {
        document.addEventListener('mousemove', e => {
            glow.style.left = e.clientX + 'px';
            glow.style.top = e.clientY + 'px';
            glow.style.opacity = '1';
        });
        document.addEventListener('mouseleave', () => glow.style.opacity = '0');
    }

    // --- Particles ---
    const c = document.getElementById('particles'), ctx = c.getContext('2d');
    let pts = [];
    function resize() { c.width = window.innerWidth; c.height = window.innerHeight; }
    resize(); window.addEventListener('resize', resize);

    class P {
        constructor() { this.r(); }
        r() {
            this.x = Math.random() * c.width;
            this.y = Math.random() * c.height;
            this.s = Math.random() * 1.5 + 0.5;
            this.dx = (Math.random() - 0.5) * 0.25;
            this.dy = (Math.random() - 0.5) * 0.25;
            this.o = Math.random() * 0.4 + 0.1;
        }
        u() {
            this.x += this.dx; this.y += this.dy;
            if (this.x < 0 || this.x > c.width || this.y < 0 || this.y > c.height) this.r();
        }
        d() {
            ctx.beginPath(); ctx.arc(this.x, this.y, this.s, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(59, 130, 246, ${this.o})`; ctx.fill();
        }
    }
    for (let i = 0; i < 60; i++) pts.push(new P());

    function loop() {
        ctx.clearRect(0, 0, c.width, c.height);
        for (let i = 0; i < pts.length; i++) {
            pts[i].u(); pts[i].d();
            for (let j = i + 1; j < pts.length; j++) {
                const dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 150) {
                    ctx.beginPath();
                    ctx.moveTo(pts[i].x, pts[i].y);
                    ctx.lineTo(pts[j].x, pts[j].y);
                    ctx.strokeStyle = `rgba(59, 130, 246, ${0.08 * (1 - dist / 150)})`;
                    ctx.lineWidth = 0.8; ctx.stroke();
                }
            }
        }
        requestAnimationFrame(loop);
    }
    loop();

    // --- Nav ---
    const nav = document.getElementById('nav');
    const ham = document.getElementById('hamburger');
    const menu = document.getElementById('navMenu');

    window.addEventListener('scroll', () => nav.classList.toggle('scrolled', window.scrollY > 50));

    ham.addEventListener('click', () => {
        menu.classList.toggle('open');
        const s = ham.querySelectorAll('span');
        if (menu.classList.contains('open')) {
            gsap.to(s[0], { rotation: 45, y: 7, duration: 0.3 });
            gsap.to(s[1], { opacity: 0, duration: 0.3 });
            gsap.to(s[2], { rotation: -45, y: -7, duration: 0.3 });
        } else {
            gsap.to(s[0], { rotation: 0, y: 0, duration: 0.3 });
            gsap.to(s[1], { opacity: 1, duration: 0.3 });
            gsap.to(s[2], { rotation: 0, y: 0, duration: 0.3 });
        }
    });

    document.querySelectorAll('.nav-a').forEach(a => {
        a.addEventListener('click', () => {
            menu.classList.remove('open');
            const s = ham.querySelectorAll('span');
            gsap.to(s[0], { rotation: 0, y: 0, duration: 0.3 });
            gsap.to(s[1], { opacity: 1, duration: 0.3 });
            gsap.to(s[2], { rotation: 0, y: 0, duration: 0.3 });
        });
    });

    // Active nav on scroll
    const secs = document.querySelectorAll('section[id]');
    window.addEventListener('scroll', () => {
        const sy = window.scrollY + 200;
        secs.forEach(s => {
            const link = document.querySelector(`.nav-a[href="#${s.id}"]`);
            if (link) link.classList.toggle('active', sy >= s.offsetTop && sy < s.offsetTop + s.offsetHeight);
        });
    });

    // --- Typing ---
    const typed = document.getElementById('typed');
    const words = ['Full Stack Developer', 'Angular Developer', '.NET Developer', 'Problem Solver'];
    let wi = 0, ci = 0, del = false;
    function typeLoop() {
        const w = words[wi];
        let sp = 70;
        if (del) { typed.textContent = w.substring(0, ci - 1); ci--; sp = 35; }
        else { typed.textContent = w.substring(0, ci + 1); ci++; sp = 70; }
        if (!del && ci === w.length) { sp = 2000; del = true; }
        else if (del && ci === 0) { del = false; wi = (wi + 1) % words.length; sp = 400; }
        setTimeout(typeLoop, sp);
    }
    setTimeout(typeLoop, 600);

    // --- Hero fade-in ---
    gsap.fromTo('.hero .fade-up', { opacity: 0, y: 35 },
        { opacity: 1, y: 0, duration: 0.85, stagger: 0.12, ease: 'power3.out', delay: 0.2 });
    gsap.fromTo('.hero-visual', { opacity: 0, y: 40, scale: 0.97 },
        { opacity: 1, y: 0, scale: 1, duration: 1, ease: 'power3.out', delay: 0.5 });

    // --- Counters ---
    document.querySelectorAll('.counter').forEach(el => {
        const to = +el.dataset.to;
        ScrollTrigger.create({
            trigger: el, start: 'top 90%', once: true,
            onEnter: () => gsap.to(el, {
                textContent: to, duration: 1.2, ease: 'power2.out',
                snap: { textContent: 1 },
                onUpdate() { el.textContent = Math.round(+el.textContent); }
            })
        });
    });

    // --- Scroll animations ---
    const anim = (sel, from, opts = {}) => {
        document.querySelectorAll(sel).forEach((el, i) => {
            gsap.fromTo(el, from, {
                opacity: 1, y: 0, x: 0, scale: 1,
                duration: 0.7, delay: (opts.stagger || 0) * i,
                ease: opts.ease || 'power3.out',
                scrollTrigger: { trigger: el, start: opts.start || 'top 85%' },
                ...opts.to
            });
        });
    };

    anim('.sec-label', { opacity: 0, x: -20 });
    anim('.about-content', { opacity: 0, x: -35 });
    anim('.about-card', { opacity: 0, x: 35 });
    anim('.about-feat', { opacity: 0, y: 20 }, { stagger: 0.1 });
    anim('.tl-item', { opacity: 0, x: -25 }, { stagger: 0.15 });
    anim('.feat-proj', { opacity: 0, y: 40 });
    anim('.proj-card', { opacity: 0, y: 35 }, { stagger: 0.1 });
    anim('.skill-cat', { opacity: 0, y: 35, scale: 0.96 }, { stagger: 0.12, ease: 'back.out(1.4)' });

    gsap.fromTo('.contact-wrap > div:first-child', { opacity: 0, x: -35 },
        { opacity: 1, x: 0, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: '.contact-wrap', start: 'top 80%' }});
    gsap.fromTo('.c-form', { opacity: 0, x: 35 },
        { opacity: 1, x: 0, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: '.contact-wrap', start: 'top 80%' }});

    ['proj-head', 'skills-head', 'contact-head', 'about-title'].forEach(cls => {
        document.querySelectorAll('.' + cls).forEach(el => {
            gsap.fromTo(el, { opacity: 0, y: 25 },
                { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 85%' }});
        });
    });

    // --- Magnetic hover ---
    document.querySelectorAll('.proj-card, .pill').forEach(el => {
        el.addEventListener('mousemove', e => {
            const r = el.getBoundingClientRect();
            gsap.to(el, { x: (e.clientX - r.left - r.width / 2) * 0.04, y: (e.clientY - r.top - r.height / 2) * 0.04, duration: 0.3, ease: 'power2.out' });
        });
        el.addEventListener('mouseleave', () => {
            gsap.to(el, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1,0.5)' });
        });
    });

    // --- Form ---
    const form = document.getElementById('cForm');
    const sub = form.querySelector('.btn-sub');
    form.addEventListener('submit', async e => {
        e.preventDefault(); 
        sub.classList.add('loading');

        try {
            const data = new FormData(form);
            const response = await fetch(form.action, {
                method: form.method,
                body: data,
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                sub.classList.remove('loading'); 
                sub.classList.add('success');
                form.reset();
                setTimeout(() => sub.classList.remove('success'), 3000);
            } else {
                throw new Error('Submission failed');
            }
        } catch (error) {
            console.error('FAILED...', error);
            sub.classList.remove('loading');
            alert('Failed to send message. Please try again later or contact me directly via email.');
        }
    });

    // --- Smooth scroll ---
    document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener('click', function(e) {
            e.preventDefault();
            const t = document.querySelector(this.getAttribute('href'));
            if (t) window.scrollTo({ top: t.offsetTop - 80, behavior: 'smooth' });
        });
    });

    // --- Year ---
    document.getElementById('yr').textContent = new Date().getFullYear();
});
