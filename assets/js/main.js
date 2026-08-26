(() => {
  const $ = (s, root=document) => root.querySelector(s);
  const $$ = (s, root=document) => [...root.querySelectorAll(s)];

  const escapeHTML = (str='') => String(str).replace(/[&<>"']/g, m => ({
    '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'
  }[m]));

  function header() {
    return `
      <header class="site-header">
        <div class="container nav">
          <a class="logo" href="index.html" aria-label="Welshire home">WELSHIRE</a>
          <nav class="nav-links" aria-label="Primary navigation">
            <a href="projects.html">Projects</a>
            <a href="services.html">Services</a>
            <a href="about.html">About</a>
            <a href="process.html">Process</a>
            <a class="nav-cta" href="contact.html">Start a project <span>→</span></a>
          </nav>
          <button class="menu-toggle" aria-label="Open menu" aria-expanded="false">Menu</button>
        </div>
      </header>
      <div class="menu-overlay" aria-hidden="true">
        <div class="menu-inner">
          <nav class="menu-list" aria-label="Mobile navigation">
            <a href="projects.html">Projects</a>
            <a href="services.html">Services</a>
            <a href="about.html">About</a>
            <a href="process.html">Process</a>
            <a href="contact.html">Start a Project</a>
          </nav>
          <div class="menu-footer">
            <span>Architecture · Design · Construction</span>
            <span>Uganda / East Africa</span>
          </div>
        </div>
      </div>`;
  }

  function footer() {
    return `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-top">
            <div class="footer-brand">
              <div class="footer-kicker">Welshire / Architecture &amp; Construction</div>
              <div class="footer-title">Thoughtful design. Precise delivery. Built to last.</div>
              <p>Architecture, interiors, construction, landscape and project management brought together for a clearer path from first idea to finished space.</p>
              <div class="footer-contact">
                <a href="contact.html">Start a project →</a>
                <a href="https://wa.me/256700000000" target="_blank" rel="noopener">WhatsApp</a>
              </div>
            </div>
            <div class="footer-grid">
              <div class="footer-col">
                <h4>Explore</h4>
                <a href="projects.html">Projects</a>
                <a href="services.html">Services</a>
                <a href="about.html">About</a>
                <a href="process.html">Process</a>
              </div>
              <div class="footer-col">
                <h4>Services</h4>
                <a href="services/architecture.html">Architecture</a>
                <a href="services/interior-design.html">Interior Design</a>
                <a href="services/construction.html">Construction</a>
                <a href="services/project-management.html">Project Management</a>
              </div>
              <div class="footer-col">
                <h4>Contact</h4>
                <a href="tel:+256700000000">+256 700 000 000</a>
                <a href="mailto:hello@welshire.com">hello@welshire.com</a>
                <p>Uganda / East Africa</p>
              </div>
            </div>
          </div>
          <div class="footer-bottom">
            <span>© ${new Date().getFullYear()} Welshire. All rights reserved.</span>
            <span class="footer-legal">
              <a href="privacy.html">Privacy</a>
              <a href="terms.html">Terms</a>
            </span>
          </div>
        </div>
      </footer>`;
  }

  function initShell() {
    const h = $('#site-header'); if (h) h.innerHTML = header();
    const f = $('#site-footer'); if (f) f.innerHTML = footer();

    const toggle = $('.menu-toggle');
    if (toggle) {
      toggle.addEventListener('click', () => {
        const open = document.body.classList.toggle('menu-open');
        toggle.setAttribute('aria-expanded', open);
        toggle.textContent = open ? 'Close' : 'Menu';
        $('.menu-overlay')?.setAttribute('aria-hidden', !open);
      });
      $$('.menu-overlay a').forEach(a => a.addEventListener('click', () => {
        document.body.classList.remove('menu-open');
        toggle.setAttribute('aria-expanded','false');
        toggle.textContent = 'Menu';
      }));
    }
  }

  function initReveal() {
    const items = $$('.reveal');
    if (!('IntersectionObserver' in window)) {
      items.forEach(x => x.classList.add('visible')); return;
    }
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if(e.isIntersecting){ e.target.classList.add('visible'); io.unobserve(e.target); }});
    }, {threshold:.12});
    items.forEach(x => io.observe(x));
  }

  function projectCard(p) {
    return `
      <article class="project-card reveal">
        <a href="project.html?id=${encodeURIComponent(p.id)}">
          <div class="image-frame project-image">
            <img src="${p.featuredImage}" alt="${escapeHTML(p.title)} — ${escapeHTML(p.category)}" loading="lazy" decoding="async">
          </div>
          <div class="project-info">
            <div>
              <div class="project-title">${escapeHTML(p.title)}</div>
              <div class="muted">${escapeHTML(p.description)}</div>
            </div>
            <div class="project-meta">${escapeHTML(p.category)}<br>${escapeHTML(p.location)}</div>
          </div>
        </a>
      </article>`;
  }

  function renderFeaturedProjects() {
    const target = $('#featured-projects');
    if (!target) return;
    target.innerHTML = PROJECTS.slice(0,4).map(projectCard).join('');
    initReveal();
  }

  function renderProjects() {
    const target = $('#all-projects');
    if (!target) return;
    const filters = $$('.filter');
    const render = category => {
      const list = category === 'All' ? PROJECTS : PROJECTS.filter(p => p.category === category);
      target.innerHTML = list.map(projectCard).join('');
      initReveal();
    };
    filters.forEach(btn => btn.addEventListener('click', () => {
      filters.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      render(btn.dataset.filter);
    }));
    render('All');
  }

  function renderProjectPage() {
    const root = $('#project-detail');
    if (!root) return;
    const id = new URLSearchParams(location.search).get('id');
    const p = PROJECTS.find(x => x.id === id);
    if (!p) {
      root.innerHTML = `<div class="not-found"><div class="eyebrow">Project</div><h1>Not found.</h1><a class="button" href="projects.html">Back to projects →</a></div>`;
      return;
    }
    document.title = `${p.title} — Welshire`;
    const gallery = p.gallery.map((src,i) => `<img class="${i===2?'full':i===1?'small':'wide'}" src="${src}" alt="${escapeHTML(p.title)} project view ${i+1}" loading="${i?'lazy':'eager'}" decoding="async">`).join('');
    root.innerHTML = `
      <div class="container project-hero">
        <div class="image-frame project-hero-image reveal"><img src="${p.featuredImage}" alt="${escapeHTML(p.title)}" fetchpriority="high"></div>
      </div>
      <div class="container">
        <div class="project-details reveal">
          <div>
            <div class="eyebrow">${escapeHTML(p.category)}</div>
            <h1>${escapeHTML(p.title)}</h1>
            <p>${escapeHTML(p.fullDescription)}</p>
          </div>
          <div class="project-facts">
            <div class="fact"><span>Client</span><span>${escapeHTML(p.client)}</span></div>
            <div class="fact"><span>Location</span><span>${escapeHTML(p.location)}</span></div>
            <div class="fact"><span>Year</span><span>${escapeHTML(p.year)}</span></div>
            <div class="fact"><span>Status</span><span>${escapeHTML(p.status)}</span></div>
            <div class="fact"><span>Services</span><span>${p.services.map(escapeHTML).join('<br>')}</span></div>
          </div>
        </div>
        <section>
          <div class="gallery">${gallery}</div>
        </section>
        <div class="final-cta">
          <div class="eyebrow">Your project</div>
          <h2>Have a project worth building?</h2>
          <div class="cta-row">
            <a class="button filled" href="contact.html">Start a project →</a>
            <a class="button" href="projects.html">View all projects →</a>
          </div>
        </div>
      </div>`;
    initReveal();
  }

  function initFAQ() {
    $$('.faq-question').forEach(btn => btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const answer = $('.faq-answer', item);
      const open = item.classList.toggle('open');
      btn.setAttribute('aria-expanded', open);
      answer.style.maxHeight = open ? answer.scrollHeight + 'px' : '0px';
    }));
  }

  function initForm() {
    const form = $('#project-form');
    if (!form) return;
    const status = $('#form-status');
    form.addEventListener('submit', async e => {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }

      const submit = $('button[type="submit"]', form);
      const endpoint = form.dataset.endpoint;
      submit.disabled = true;
      submit.textContent = 'Sending…';
      status.className = 'form-status show';
      status.textContent = 'Preparing your project enquiry…';

      if (!endpoint || endpoint.includes('YOUR_')) {
        status.className = 'form-status show error';
        status.textContent = 'The enquiry form is validated and ready, but the server endpoint has not been configured yet. Set FORM_ENDPOINT in the form data attribute after deployment.';
        submit.disabled = false;
        submit.textContent = 'Send project enquiry →';
        return;
      }

      try {
        const response = await fetch(endpoint, {
          method:'POST',
          body:new FormData(form),
          headers:{'Accept':'application/json'}
        });
        if (!response.ok) throw new Error('Submission failed');
        form.reset();
        status.className = 'form-status show';
        status.textContent = 'Thank you. Your project enquiry has been received. Welshire will be in touch shortly.';
      } catch(err) {
        status.className = 'form-status show error';
        status.textContent = 'We could not send the enquiry right now. Please call or WhatsApp Welshire directly.';
      } finally {
        submit.disabled = false;
        submit.textContent = 'Send project enquiry →';
      }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initShell();
    renderFeaturedProjects();
    renderProjects();
    renderProjectPage();
    initFAQ();
    initForm();
    initReveal();
  });
})();
