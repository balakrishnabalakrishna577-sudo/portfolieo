/**
 * Balakrishna Portfolio — Advanced Features
 */

document.addEventListener('DOMContentLoaded', function () {

  /* ═══════════════════════════════════════════
     1. PAGE LOADER
  ═══════════════════════════════════════════ */
  (function initLoader() {
    const loader = document.getElementById('page-loader');
    if (!loader) return;
    window.addEventListener('load', () => {
      setTimeout(() => {
        loader.classList.add('loader-done');
        setTimeout(() => loader.remove(), 600);
      }, 800);
    });
  })();

  /* ═══════════════════════════════════════════
     2. SCROLL PROGRESS BAR
  ═══════════════════════════════════════════ */
  (function initScrollProgress() {
    const bar = document.getElementById('scroll-progress');
    if (!bar) return;
    window.addEventListener('scroll', () => {
      const scrolled = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
      bar.style.width = Math.min(scrolled, 100) + '%';
    }, { passive: true });
  })();

  /* ═══════════════════════════════════════════
     3. BACK TO TOP
  ═══════════════════════════════════════════ */
  (function initBackToTop() {
    const btn = document.getElementById('back-to-top');
    if (!btn) return;
    window.addEventListener('scroll', () => {
      btn.classList.toggle('visible', window.scrollY > 400);
    }, { passive: true });
    btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  })();

  /* ═══════════════════════════════════════════
     4. TOAST NOTIFICATION SYSTEM
  ═══════════════════════════════════════════ */
  window.showToast = function (message, type = 'info', duration = 4000) {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const icons  = { info: 'fa-circle-info', success: 'fa-circle-check', warning: 'fa-triangle-exclamation', error: 'fa-circle-xmark' };
    const colors = { info: '#00D4FF', success: '#00FF88', warning: '#FFD700', error: '#FF4444' };

    const toast = document.createElement('div');
    toast.className = 'toast-item';
    toast.style.cssText = `border-left: 3px solid ${colors[type]};`;
    toast.innerHTML = `
      <i class="fas ${icons[type]}" style="color:${colors[type]}"></i>
      <span>${message}</span>
      <button class="toast-close"><i class="fas fa-xmark"></i></button>
    `;
    container.appendChild(toast);

    requestAnimationFrame(() => toast.classList.add('toast-show'));

    const remove = () => {
      toast.classList.remove('toast-show');
      setTimeout(() => toast.remove(), 400);
    };
    toast.querySelector('.toast-close').addEventListener('click', remove);
    setTimeout(remove, duration);
  };



  /* ═══════════════════════════════════════════
     5. TERMINAL EASTER EGG
  ═══════════════════════════════════════════ */
  (function initTerminal() {
    const terminal = document.getElementById('terminal-panel');
    const input    = document.getElementById('terminal-input');
    const output   = document.getElementById('terminal-output');
    if (!terminal || !input || !output) return;

    const commands = {
      help: () => `<span class="t-green">Available commands:</span>
  <span class="t-blue">about</span>     — Who is Balakrishna?
  <span class="t-blue">skills</span>    — List tech skills
  <span class="t-blue">projects</span>  — Show projects
  <span class="t-blue">contact</span>   — Get contact info
  <span class="t-blue">social</span>    — Social links
  <span class="t-blue">joke</span>      — Random dev joke
  <span class="t-blue">whoami</span>    — Who are you?
  <span class="t-blue">clear</span>     — Clear terminal
  <span class="t-blue">exit</span>      — Close terminal`,

      about: () => `<span class="t-gold">Balakrishna</span> — Full Stack Developer
  Python & Django expert | 3+ years experience
  Based in India | Open to opportunities`,

      skills: () => `<span class="t-green">Tech Stack:</span>
  Backend  → Python, Django, REST APIs
  Frontend → HTML5, CSS3, JS, React
  Database → PostgreSQL, MySQL, SQLite
  Tools    → Git, Docker, Linux`,

      projects: () => `<span class="t-blue">Featured Projects:</span>
  [1] E-Commerce Platform  — Django + React
  [2] Task Manager         — Django + WebSockets
  [3] Portfolio Website    — Django + Three.js
  → Visit <a href="/projects/" class="t-gold">/projects/</a> for more`,

      contact: () => `<span class="t-green">Contact Info:</span>
  📧 balakrishnabalakrishna577@mail.com
  📱 +91 7892934437
  🔗 linkedin.com/in/balakrishna-bala/
  💻 github.com/balakrishnabalakrishna577-sudo`,

      social: () => `<span class="t-blue">Social Links:</span>
  <a href="https://www.linkedin.com/in/balakrishna-bala/" target="_blank" class="t-gold">LinkedIn</a>  |  <a href="https://github.com/balakrishnabalakrishna577-sudo" target="_blank" class="t-gold">GitHub</a>  |  <a href="mailto:balakrishnabalakrishna577@mail.com" class="t-gold">Email</a>`,

      joke: () => {
        const jokes = [
          "Why do programmers prefer dark mode? Because light attracts bugs! 🐛",
          "A SQL query walks into a bar and asks two tables... 'Can I join you?' 😄",
          "Why do Java developers wear glasses? Because they don't C#! 👓",
          "How many programmers to change a light bulb? None — it's a hardware problem! 💡",
          "99 little bugs in the code... 99 little bugs... take one down, patch it around... 127 little bugs in the code. 😅",
        ];
        return `<span class="t-gold">${jokes[Math.floor(Math.random() * jokes.length)]}</span>`;
      },

      clear: () => { output.innerHTML = ''; return null; },
      exit:  () => { window.closeTerminal(); return null; },
      hi:    () => `<span class="t-green">Hey there! 👋 Type <span class="t-blue">help</span> to see what I can do.</span>`,
      hello: () => `<span class="t-green">Hello! 👋 Type <span class="t-blue">help</span> to see what I can do.</span>`,
      whoami: () => `<span class="t-gold">You are a visitor on Balakrishna's portfolio. Welcome!</span>`,
    };

    function runCommand(cmd) {
      // Strip surrounding quotes, extra spaces, backticks
      const trimmed = cmd.trim().toLowerCase().replace(/^['"`]+|['"`]+$/g, '');
      const fn = commands[trimmed];
      const result = fn
        ? fn()
        : `<span class="t-red">Unknown command: '${trimmed}'. Type <span class="t-blue">help</span> to see available commands.</span>`;

      if (result !== null) {
        const line = document.createElement('div');
        line.className = 'terminal-line';
        line.innerHTML = `<span class="t-prompt">visitor@portfolio:~$</span> ${cmd}\n${result}`;
        output.appendChild(line);
        output.scrollTop = output.scrollHeight;
      }
    }

    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const val = input.value;
        if (val.trim()) runCommand(val);
        input.value = '';
      }
    });

    // Welcome message
    const welcome = document.createElement('div');
    welcome.className = 'terminal-line';
    welcome.innerHTML = `<span class="t-green">Balakrishna Portfolio Terminal v1.0</span>\nType <span class="t-blue">'help'</span> to see available commands.\n`;
    output.appendChild(welcome);

    window.toggleTerminal = function () {
      terminal.classList.toggle('visible');
      if (terminal.classList.contains('visible')) {
        setTimeout(() => input.focus(), 100);
        window.showToast('Terminal opened — type "help" for commands', 'info', 3000);
      }
    };

    window.closeTerminal = function () {
      terminal.classList.remove('visible');
    };
  })();

  /* ═══════════════════════════════════════════
     6. KEYBOARD SHORTCUTS
  ═══════════════════════════════════════════ */
  (function initKeyboardShortcuts() {
    const shortcuts = {
      'h': '/', 'a': '/about/', 's': '/skills/',
      'p': '/projects/', 'c': '/contact/',
      'e': '/experience/', 'b': '/blog/',
    };

    let helpVisible = false;

    function toggleShortcutHelp() {
      const panel = document.getElementById('shortcut-help');
      if (!panel) return;
      helpVisible = !helpVisible;
      panel.classList.toggle('visible', helpVisible);
    }

    window.closeShortcutHelp = function () {
      const panel = document.getElementById('shortcut-help');
      if (panel) { panel.classList.remove('visible'); helpVisible = false; }
    };

    document.addEventListener('keydown', (e) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
      if (e.key === '?')      { toggleShortcutHelp(); return; }
      if (e.key === 'Escape') { window.closeShortcutHelp(); window.closeTerminal && window.closeTerminal(); return; }
      if (e.key === '`')      { window.toggleTerminal && window.toggleTerminal(); return; }
      if (shortcuts[e.key.toLowerCase()] && !e.ctrlKey && !e.metaKey) {
        window.location.href = shortcuts[e.key.toLowerCase()];
      }
    });

    // Close shortcut panel on backdrop click
    document.getElementById('shortcut-help')?.addEventListener('click', (e) => {
      if (e.target.id === 'shortcut-help') window.closeShortcutHelp();
    });
  })();

  /* ═══════════════════════════════════════════
     7. MAGNETIC BUTTONS
  ═══════════════════════════════════════════ */
  document.querySelectorAll('.btn-neon, .btn-magnetic').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width  / 2) * 0.25;
      const y = (e.clientY - rect.top  - rect.height / 2) * 0.25;
      btn.style.transform = `translate(${x}px, ${y}px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
      btn.style.transition = 'transform 0.4s cubic-bezier(0.4,0,0.2,1)';
    });
    btn.addEventListener('mouseenter', () => {
      btn.style.transition = 'transform 0.1s ease';
    });
  });

  /* ═══════════════════════════════════════════
     8. PARALLAX SECTIONS
  ═══════════════════════════════════════════ */
  (function initParallax() {
    const els = document.querySelectorAll('[data-parallax]');
    if (!els.length) return;
    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      els.forEach(el => {
        const speed = parseFloat(el.dataset.parallax) || 0.3;
        el.style.transform = `translateY(${scrollY * speed}px)`;
      });
    }, { passive: true });
  })();

  /* ═══════════════════════════════════════════
     9. LIVE CLOCK
  ═══════════════════════════════════════════ */
  (function initClock() {
    const el = document.getElementById('live-clock');
    if (!el) return;
    function update() {
      const now = new Date();
      el.textContent = [now.getHours(), now.getMinutes(), now.getSeconds()]
        .map(n => String(n).padStart(2, '0')).join(':');
    }
    update();
    setInterval(update, 1000);
  })();

  /* ═══════════════════════════════════════════
     10. GLITCH TEXT
  ═══════════════════════════════════════════ */
  document.querySelectorAll('.glitch').forEach(el => {
    el.setAttribute('data-text', el.textContent);
  });

  /* ═══════════════════════════════════════════
     11. STAGGER REVEAL
  ═══════════════════════════════════════════ */
  (function initStagger() {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll('.stagger-child').forEach((child, i) => {
            setTimeout(() => child.classList.add('stagger-visible'), i * 100);
          });
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    document.querySelectorAll('.stagger-parent').forEach(el => obs.observe(el));
  })();

  /* ═══════════════════════════════════════════
     12. COPY EMAIL ON CLICK
  ═══════════════════════════════════════════ */
  document.querySelectorAll('[data-copy]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      navigator.clipboard.writeText(el.dataset.copy).then(() => {
        window.showToast('Email copied to clipboard! 📋', 'success', 3000);
      });
    });
  });

  /* ═══════════════════════════════════════════
     13. COLOR SWITCHER
  ═══════════════════════════════════════════ */
  (function initColorSwitcher() {
    const themes = {
      cyan:   { accent: '#00D4FF', accentDim: 'rgba(0,212,255,0.15)',  accentGlow: 'rgba(0,212,255,0.4)',  gradient: '#00D4FF, #00FF88' },
      green:  { accent: '#00FF88', accentDim: 'rgba(0,255,136,0.15)',  accentGlow: 'rgba(0,255,136,0.4)',  gradient: '#00FF88, #00D4FF' },
      purple: { accent: '#A855F7', accentDim: 'rgba(168,85,247,0.15)', accentGlow: 'rgba(168,85,247,0.4)', gradient: '#A855F7, #EC4899' },
      gold:   { accent: '#FFD700', accentDim: 'rgba(255,215,0,0.15)',  accentGlow: 'rgba(255,215,0,0.4)',  gradient: '#FFD700, #FF8C00' },
      pink:   { accent: '#FF6EB4', accentDim: 'rgba(255,110,180,0.15)',accentGlow: 'rgba(255,110,180,0.4)',gradient: '#FF6EB4, #A855F7' },
    };

    const toggle  = document.getElementById('color-switcher-toggle');
    const panel   = document.getElementById('color-switcher-panel');
    const swatches = document.querySelectorAll('.swatch');
    if (!toggle || !panel) return;

    function applyTheme(name) {
      const t = themes[name];
      if (!t) return;
      const root = document.documentElement;
      root.style.setProperty('--cs-accent',     t.accent);
      root.style.setProperty('--cs-accent-dim', t.accentDim);
      root.style.setProperty('--cs-glow',       t.accentGlow);
      root.style.setProperty('--cs-gradient',   t.gradient);
      root.style.setProperty('--secondary',     t.accent);
      root.style.setProperty('--secondary-dark', t.accent);

      // Update toggle button border
      if (toggle) {
        toggle.style.borderColor = t.accentGlow;
        toggle.style.color = t.accent;
        toggle.style.boxShadow = `4px 0 20px ${t.accentGlow}`;
      }

      // Update scroll progress bar
      const prog = document.getElementById('scroll-progress');
      if (prog) prog.style.background = `linear-gradient(90deg, ${t.gradient})`;

      // Update back-to-top
      const btt = document.getElementById('back-to-top');
      if (btt) { btt.style.color = t.accent; btt.style.borderColor = t.accentGlow; }

      // Update terminal trigger
      const tt = document.getElementById('terminal-trigger');
      if (tt) { tt.style.color = t.accent; tt.style.borderColor = t.accentGlow; }

      // Mark active swatch
      swatches.forEach(s => s.classList.toggle('active', s.dataset.color === name));

      localStorage.setItem('portfolioAccent', name);
    }

    // Toggle panel
    toggle.addEventListener('click', (e) => {
      e.stopPropagation();
      panel.classList.toggle('open');
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
      if (!document.getElementById('color-switcher').contains(e.target)) {
        panel.classList.remove('open');
      }
    });

    // Swatch click
    swatches.forEach(s => {
      s.addEventListener('click', () => {
        applyTheme(s.dataset.color);
        panel.classList.remove('open');
        window.showToast && window.showToast(`Accent color changed to ${s.dataset.color}`, 'info', 2500);
      });
    });

    // Restore saved theme
    const saved = localStorage.getItem('portfolioAccent') || 'cyan';
    applyTheme(saved);
  })();

}); // end DOMContentLoaded
