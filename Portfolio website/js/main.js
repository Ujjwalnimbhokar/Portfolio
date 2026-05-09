/* =========================================================
   MAIN — Populates DOM from CONFIG, wires up interactions
   ========================================================= */

(function () {
  'use strict';

  const CFG = window.CONFIG;

  /* ============= ICON HELPERS ============= */
  const SOCIAL_ICONS = {
    github:    'bxl-github',
    linkedin:  'bxl-linkedin',
    twitter:   'bxl-twitter',
    instagram: 'bxl-instagram',
    facebook:  'bxl-facebook',
    youtube:   'bxl-youtube',
    dribbble:  'bxl-dribbble',
    behance:   'bxl-behance',
    medium:    'bxl-medium',
    email:     'bxs-envelope',
    phone:     'bxs-phone'
  };
  const CAT_ICONS = {
    code:     'bx-code-alt',
    server:   'bx-server',
    database: 'bx-data',
    tools:    'bx-wrench',
    design:   'bx-palette',
    mobile:   'bx-mobile-alt',
    cloud:    'bx-cloud'
  };

  /* ============= SOCIAL LINKS BUILDER ============= */
  function buildSocials(targetId) {
    const target = document.getElementById(targetId);
    if (!target) return;
    target.innerHTML = CFG.socials.map(s => {
      const icon = SOCIAL_ICONS[s.icon] || 'bx-link';
      return `
        <a href="${s.url}" target="_blank" rel="noopener" aria-label="${s.name}" class="social-icon" title="${s.name}">
          <i class="bx ${icon}"></i>
        </a>`;
    }).join('');
  }

  /* ============= PERSONAL INFO ============= */
  function populatePersonal() {
    const p = CFG.personal;

    document.title = `${p.name} — Portfolio`;

    setText('navLogoText',     p.firstName);
    setText('heroName',         p.name);
    document.getElementById('heroName').setAttribute('data-text', p.name);
    setText('heroAvailability', p.about.availability);
    setText('heroTagline',      p.tagline);
    setText('footerName',       p.firstName);
    setText('footerNameFull',   p.name);
    setText('copyYear',         new Date().getFullYear());

    // Resume links
    const resumeLinks = ['navResumeBtn', 'aboutResumeBtn'];
    resumeLinks.forEach(id => {
      const el = document.getElementById(id);
      if (el) {
        el.href = p.resume;
        el.setAttribute('download', '');
      }
    });

    // About photo
    const photoEl = document.getElementById('aboutPhoto');
    if (photoEl) {
      photoEl.src = p.photo;
      photoEl.alt = p.name;
      photoEl.onerror = function () {
        // Show initials placeholder if image not found
        const initials = (p.firstName?.[0] || '') + (p.lastName?.[0] || '');
        const parent = this.parentElement;
        this.style.display = 'none';
        if (!parent.querySelector('.photo-initials')) {
          const div = document.createElement('div');
          div.className = 'photo-initials';
          div.style.cssText = `
            width:100%;height:100%;display:flex;align-items:center;justify-content:center;
            font-family:'Orbitron',sans-serif;font-size:90px;font-weight:900;
            background:linear-gradient(135deg,#1a1f3a,#0d1024);
            color:transparent;background-clip:text;-webkit-background-clip:text;
            background:linear-gradient(135deg,#00f0ff,#a855f7,#ff00ea);
            -webkit-background-clip:text;background-clip:text;
            border-radius:22px;`;
          div.textContent = initials.toUpperCase() || 'YN';
          // Re-apply background trick
          div.style.background = '#0d1024';
          div.innerHTML = `<span style="
            background:linear-gradient(135deg,#00f0ff,#a855f7,#ff00ea);
            -webkit-background-clip:text;background-clip:text;color:transparent;">${initials.toUpperCase() || 'YN'}</span>`;
          parent.appendChild(div);
        }
      };
    }

    // About bios
    setText('aboutBio1', p.about.bio);
    setText('aboutBio2', p.about.bio2);

    // About meta
    const meta = document.getElementById('aboutMeta');
    if (meta) {
      meta.innerHTML = `
        <li><i class="bx bxs-user"></i><span><strong>Name:</strong> ${p.name}</span></li>
        <li><i class="bx bxs-map"></i><span><strong>Location:</strong> ${p.about.location}</span></li>
        <li><i class="bx bxs-envelope"></i><span><strong>Email:</strong> ${p.about.email}</span></li>
        <li><i class="bx bxs-phone"></i><span><strong>Phone:</strong> ${p.about.phone}</span></li>
        <li><i class="bx bxs-briefcase"></i><span><strong>Status:</strong> ${p.about.availability}</span></li>
        <li><i class="bx bxs-conversation"></i><span><strong>Languages:</strong> ${p.about.languages.join(', ')}</span></li>
      `;
    }
  }

  /* ============= STATS ============= */
  function buildStats() {
    const wrap = document.getElementById('stats');
    if (!wrap) return;
    wrap.classList.add('reveal');
    wrap.innerHTML = CFG.personal.stats.map(s => `
      <div class="stat-card">
        <div class="stat-value" data-target="${s.value}">0</div>
        <div class="stat-label">${s.label}</div>
      </div>
    `).join('');

    // Animate counters once visible
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll('.stat-value').forEach(v => {
            window.PortfolioAnim.animateCounter(v, v.dataset.target, 1800);
          });
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });
    obs.observe(wrap);
  }

  /* ============= SKILLS ============= */
  function buildSkills() {
    const grid = document.getElementById('skillsGrid');
    if (!grid) return;
    grid.innerHTML = CFG.skills.categories.map(cat => `
      <div class="skill-cat reveal">
        <div class="skill-cat-header">
          <div class="skill-cat-icon"><i class="bx ${CAT_ICONS[cat.icon] || 'bx-code-alt'}"></i></div>
          <div class="skill-cat-title">${cat.title}</div>
        </div>
        ${cat.items.map(item => `
          <div class="skill-item">
            <div class="skill-row">
              <span class="skill-name">${item.name}</span>
              <span class="skill-pct">${item.level}%</span>
            </div>
            <div class="skill-bar">
              <div class="skill-fill" data-level="${item.level}"></div>
            </div>
          </div>
        `).join('')}
      </div>
    `).join('');

    // Animate fills when each category becomes visible
    const fillObs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll('.skill-fill').forEach((fill, i) => {
            setTimeout(() => {
              fill.style.width = fill.dataset.level + '%';
            }, i * 100);
          });
          fillObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    grid.querySelectorAll('.skill-cat').forEach(c => fillObs.observe(c));
  }

  /* ============= EXPERIENCE TIMELINE ============= */
  function buildTimeline() {
    const tl = document.getElementById('timeline');
    if (!tl) return;
    tl.innerHTML = CFG.experience.map(item => `
      <div class="timeline-item reveal">
        <div class="timeline-head">
          <div>
            <div class="timeline-role">${item.role}</div>
            <div class="timeline-company">${item.company}</div>
            <div class="timeline-location"><i class="bx bx-map"></i> ${item.location}</div>
          </div>
          <span class="timeline-duration">${item.duration}</span>
        </div>
        <p class="timeline-desc">${item.description}</p>
        <div class="tech-pills">
          ${item.tech.map(t => `<span class="tech-pill">${t}</span>`).join('')}
        </div>
      </div>
    `).join('');
  }

  /* ============= PROJECTS ============= */
  function buildProjects() {
    const grid = document.getElementById('projectsGrid');
    if (!grid) return;
    grid.innerHTML = CFG.projects.map(p => `
      <article class="project-card reveal">
        ${p.featured ? `<span class="project-featured-tag">Featured</span>` : ''}
        <div class="project-img">
          <img src="${p.image}" alt="${p.title}"
               onerror="this.outerHTML='<div class=\\'project-img-placeholder\\'><i class=\\'bx bx-code-block\\'></i></div>'" />
        </div>
        <div class="project-body">
          <h3 class="project-title">${p.title}</h3>
          <p class="project-desc">${p.description}</p>
          <div class="tech-pills">
            ${p.tech.map(t => `<span class="tech-pill">${t}</span>`).join('')}
          </div>
          <div class="project-actions">
            <a href="${p.liveUrl}" target="_blank" rel="noopener" class="project-action">
              <i class="bx bx-link-external"></i> Live Demo
            </a>
            <a href="${p.codeUrl}" target="_blank" rel="noopener" class="project-action">
              <i class="bx bxl-github"></i> Source Code
            </a>
          </div>
        </div>
      </article>
    `).join('');
  }

  /* ============= EDUCATION ============= */
  function buildEducation() {
    const list = document.getElementById('educationList');
    if (list) {
      list.innerHTML = CFG.education.map(e => `
        <div class="edu-item">
          <div class="edu-degree">${e.degree}</div>
          <div class="edu-school">${e.school}</div>
          <div class="edu-meta"><span>${e.duration}</span><span>${e.grade || ''}</span></div>
          <p class="edu-desc">${e.description || ''}</p>
        </div>
      `).join('');
    }

    const certWrap = document.getElementById('certList');
    if (certWrap) {
      certWrap.innerHTML = CFG.certifications.map(c => `
        <div class="cert-item">
          <div class="cert-icon"><i class="bx bxs-award"></i></div>
          <div class="cert-info">
            <div class="cert-name">${c.name}</div>
            <div class="cert-meta">${c.issuer} • ${c.year}</div>
          </div>
        </div>
      `).join('');
    }

    const achv = document.getElementById('achvList');
    if (achv) {
      achv.innerHTML = CFG.achievements.map(a => `<li>${a}</li>`).join('');
    }
  }

  /* ============= TESTIMONIALS ============= */
  function buildTestimonials() {
    const grid = document.getElementById('testiGrid');
    if (!grid) return;
    grid.innerHTML = CFG.testimonials.map(t => {
      const initials = t.name.split(' ').map(s => s[0]).join('').slice(0, 2).toUpperCase();
      return `
        <div class="testi-card reveal">
          <span class="testi-quote">&#8220;</span>
          <p class="testi-msg">${t.message}</p>
          <div class="testi-person">
            <div class="testi-avatar">
              ${t.avatar ? `<img src="${t.avatar}" alt="${t.name}" style="width:100%;height:100%;border-radius:50%;object-fit:cover;" onerror="this.parentElement.textContent='${initials}'" />` : initials}
            </div>
            <div>
              <div class="testi-name">${t.name}</div>
              <div class="testi-role">${t.role}</div>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  /* ============= CONTACT ============= */
  function buildContact() {
    const list = document.getElementById('contactList');
    if (list) {
      const a = CFG.personal.about;
      list.innerHTML = `
        <li>
          <i class="bx bxs-envelope"></i>
          <div>
            <div class="contact-label">Email</div>
            <a href="mailto:${a.email}" class="contact-value">${a.email}</a>
          </div>
        </li>
        <li>
          <i class="bx bxs-phone"></i>
          <div>
            <div class="contact-label">Phone</div>
            <a href="tel:${a.phone.replace(/\s/g, '')}" class="contact-value">${a.phone}</a>
          </div>
        </li>
        <li>
          <i class="bx bxs-map"></i>
          <div>
            <div class="contact-label">Location</div>
            <span class="contact-value">${a.location}</span>
          </div>
        </li>
      `;
    }

    buildSocials('contactSocials');

    // Form behaviour (no backend — opens default mail client)
    const form = document.getElementById('contactForm');
    const status = document.getElementById('formStatus');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const data = new FormData(form);
        const subject = encodeURIComponent(`[Portfolio Contact] ${data.get('subject')}`);
        const body = encodeURIComponent(
          `Name: ${data.get('name')}\nEmail: ${data.get('email')}\n\n${data.get('message')}`
        );
        window.location.href = `mailto:${CFG.personal.about.email}?subject=${subject}&body=${body}`;
        status.textContent = 'Opening your mail client...';
        setTimeout(() => {
          status.textContent = 'Thanks for reaching out!';
          form.reset();
        }, 1500);
        setTimeout(() => { status.textContent = ''; }, 5000);
      });
    }
  }

  /* ============= NAVIGATION ============= */
  function setupNav() {
    const navbar = document.getElementById('navbar');
    const links  = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');
    const hamburger = document.getElementById('hamburger');
    const navLinks  = document.getElementById('navLinks');

    // Scrolled state
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 30);

      // Active link
      const scrollY = window.scrollY + 120;
      sections.forEach(sec => {
        const top = sec.offsetTop;
        const bot = top + sec.offsetHeight;
        if (scrollY >= top && scrollY < bot) {
          links.forEach(l => l.classList.remove('active'));
          const active = document.querySelector(`.nav-link[href="#${sec.id}"]`);
          if (active) active.classList.add('active');
        }
      });
    });

    // Mobile menu
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navLinks.classList.toggle('active');
    });
    links.forEach(l => l.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('active');
    }));
  }

  /* ============= LOADER ============= */
  function hideLoader() {
    const loader = document.getElementById('loader');
    if (!loader) return;
    if (CFG.settings && CFG.settings.enableLoadingScreen === false) {
      loader.style.display = 'none';
      return;
    }
    setTimeout(() => loader.classList.add('loaded'), 1600);
    setTimeout(() => loader.style.display = 'none', 2400);
  }

  /* ============= UTILS ============= */
  function setText(id, value) {
    const el = document.getElementById(id);
    if (el && value !== undefined) el.textContent = value;
  }

  /* ============= INIT ============= */
  function init() {
    populatePersonal();
    buildSocials('heroSocials');
    buildSocials('footerSocials');
    buildStats();
    buildSkills();
    buildTimeline();
    buildProjects();
    buildEducation();
    buildTestimonials();
    buildContact();
    setupNav();

    // Animations
    if (CFG.settings.enableParticles)    new window.PortfolioAnim.ParticleNetwork('particleCanvas');
    if (CFG.settings.enableCustomCursor) new window.PortfolioAnim.CustomCursor();
    new window.PortfolioAnim.Typewriter('heroTyped', CFG.personal.titles, {
      typeMs: 80, delMs: 40, holdMs: 1500
    });
    new window.PortfolioAnim.ScrollReveal();

    hideLoader();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
