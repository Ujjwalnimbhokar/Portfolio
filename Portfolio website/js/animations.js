/* =========================================================
   ANIMATIONS — Particle background + custom cursor logic
   ========================================================= */

/* ===================== PARTICLE NETWORK ===================== */
class ParticleNetwork {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.particles = [];
    this.mouse = { x: null, y: null, radius: 140 };

    this.config = {
      count: 80,
      maxDistance: 130,
      speed: 0.4,
      color: '0, 240, 255',
      colorAlt: '168, 85, 247'
    };

    this.resize();
    this.init();
    this.bind();
    this.animate();
  }

  resize() {
    this.canvas.width  = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  init() {
    this.particles = [];
    const count = Math.min(this.config.count,
      Math.floor((window.innerWidth * window.innerHeight) / 16000));

    for (let i = 0; i < count; i++) {
      this.particles.push({
        x: Math.random() * this.canvas.width,
        y: Math.random() * this.canvas.height,
        vx: (Math.random() - 0.5) * this.config.speed,
        vy: (Math.random() - 0.5) * this.config.speed,
        r:  Math.random() * 1.6 + 0.6,
        useAlt: Math.random() > 0.65
      });
    }
  }

  bind() {
    window.addEventListener('resize', () => {
      this.resize();
      this.init();
    });
    window.addEventListener('mousemove', (e) => {
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;
    });
    window.addEventListener('mouseout', () => {
      this.mouse.x = null; this.mouse.y = null;
    });
  }

  animate() {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    for (const p of this.particles) {
      p.x += p.vx; p.y += p.vy;

      if (p.x < 0 || p.x > this.canvas.width)  p.vx *= -1;
      if (p.y < 0 || p.y > this.canvas.height) p.vy *= -1;

      // Mouse interaction
      if (this.mouse.x !== null) {
        const dx = p.x - this.mouse.x;
        const dy = p.y - this.mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist < this.mouse.radius) {
          const force = (this.mouse.radius - dist) / this.mouse.radius;
          p.x += (dx / dist) * force * 1.2;
          p.y += (dy / dist) * force * 1.2;
        }
      }

      // Draw particle
      const c = p.useAlt ? this.config.colorAlt : this.config.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${c}, 0.8)`;
      ctx.shadowBlur = 8;
      ctx.shadowColor = `rgba(${c}, 0.6)`;
      ctx.fill();
    }

    ctx.shadowBlur = 0;

    // Draw connections
    for (let i = 0; i < this.particles.length; i++) {
      for (let j = i + 1; j < this.particles.length; j++) {
        const p1 = this.particles[i], p2 = this.particles[j];
        const dx = p1.x - p2.x, dy = p1.y - p2.y;
        const dist = Math.hypot(dx, dy);
        if (dist < this.config.maxDistance) {
          const opacity = 1 - dist / this.config.maxDistance;
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = `rgba(${this.config.color}, ${opacity * 0.25})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(() => this.animate());
  }
}

/* ===================== CUSTOM CURSOR ===================== */
class CustomCursor {
  constructor() {
    this.dot  = document.getElementById('cursorDot');
    this.ring = document.getElementById('cursorRing');
    if (!this.dot || !this.ring) return;

    this.dotPos  = { x: 0, y: 0 };
    this.ringPos = { x: 0, y: 0 };
    this.target  = { x: 0, y: 0 };

    this.bind();
    this.animate();
  }

  bind() {
    window.addEventListener('mousemove', (e) => {
      this.target.x = e.clientX;
      this.target.y = e.clientY;
    });

    // Hover targets
    const hoverables = 'a, button, .btn, .project-card, .stat-card, .skill-cat, .timeline-item, .testi-card, .nav-link, .social-icon, input, textarea, .back-top';
    document.addEventListener('mouseover', (e) => {
      if (e.target.closest(hoverables)) {
        this.ring.classList.add('cursor-hover');
        this.dot.classList.add('cursor-hover');
      }
    });
    document.addEventListener('mouseout', (e) => {
      if (e.target.closest(hoverables)) {
        this.ring.classList.remove('cursor-hover');
        this.dot.classList.remove('cursor-hover');
      }
    });

    document.addEventListener('mousedown', () => {
      this.ring.style.transform = 'translate(-50%, -50%) scale(0.7)';
    });
    document.addEventListener('mouseup', () => {
      this.ring.style.transform = 'translate(-50%, -50%) scale(1)';
    });
  }

  animate() {
    // Dot follows immediately
    this.dotPos.x = this.target.x;
    this.dotPos.y = this.target.y;
    this.dot.style.left = this.dotPos.x + 'px';
    this.dot.style.top  = this.dotPos.y + 'px';

    // Ring lerps for smooth trail
    this.ringPos.x += (this.target.x - this.ringPos.x) * 0.18;
    this.ringPos.y += (this.target.y - this.ringPos.y) * 0.18;
    this.ring.style.left = this.ringPos.x + 'px';
    this.ring.style.top  = this.ringPos.y + 'px';

    requestAnimationFrame(() => this.animate());
  }
}

/* ===================== TYPEWRITER ===================== */
class Typewriter {
  constructor(elId, words, opts = {}) {
    this.el     = document.getElementById(elId);
    this.words  = words;
    this.typeMs = opts.typeMs   || 90;
    this.delMs  = opts.delMs    || 40;
    this.holdMs = opts.holdMs   || 1500;
    this.idx    = 0;
    this.charI  = 0;
    this.deleting = false;
    if (this.el) this.tick();
  }

  tick() {
    if (!this.el) return;
    const word = this.words[this.idx % this.words.length];
    if (this.deleting) {
      this.charI--;
      this.el.textContent = word.slice(0, this.charI);
      if (this.charI === 0) {
        this.deleting = false;
        this.idx++;
        setTimeout(() => this.tick(), 250);
        return;
      }
      setTimeout(() => this.tick(), this.delMs);
    } else {
      this.charI++;
      this.el.textContent = word.slice(0, this.charI);
      if (this.charI === word.length) {
        this.deleting = true;
        setTimeout(() => this.tick(), this.holdMs);
        return;
      }
      setTimeout(() => this.tick(), this.typeMs);
    }
  }
}

/* ===================== SCROLL REVEAL ===================== */
class ScrollReveal {
  constructor() {
    this.observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          this.observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });

    this.observe();
  }

  observe() {
    document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .stagger')
      .forEach(el => this.observer.observe(el));
  }

  refresh() {
    this.observe();
  }
}

/* ===================== ANIMATED COUNTERS ===================== */
function animateCounter(el, target, duration = 2000) {
  const numericTarget = parseFloat(target);
  const suffix = target.toString().replace(/[\d.]/g, '');
  const start = 0;
  const startTime = performance.now();

  const step = (now) => {
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = Math.floor(start + (numericTarget - start) * eased);
    el.textContent = value + suffix;
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = target;
  };
  requestAnimationFrame(step);
}

window.PortfolioAnim = {
  ParticleNetwork,
  CustomCursor,
  Typewriter,
  ScrollReveal,
  animateCounter
};
