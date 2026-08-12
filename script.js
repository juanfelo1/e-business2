/* =========================================================
   E-business EAFIT — Interactivity
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- SAMPLE MARKETPLACE PROJECTS ---------- */
  const projects = [
    {
      id: 'DEAL №014',
      tag: 'LOGISTICS TECH',
      name: 'Urban Logistics Co.',
      pitch: 'Last-mile delivery network for mid-size Colombian cities.',
      funding: 'COP $85,000,000',
      raised: 62,
      description: 'Urban Logistics Co. is building a shared last-mile delivery network that lets small and mid-size retailers in secondary Colombian cities offer same-day delivery without building their own fleet. The project is seeking growth capital to expand from two pilot cities to eight over the next 18 months.',
      stage: 'Growth stage',
      sector: 'Logistics & Delivery'
    },
    {
      id: 'DEAL №021',
      tag: 'FINTECH',
      name: 'PagaFácil',
      pitch: 'Simplified digital payments for informal-economy merchants.',
      funding: 'COP $120,000,000',
      raised: 38,
      description: 'PagaFácil gives informal-economy merchants — many of whom have never had a merchant account — a simple way to accept digital payments through a low-cost card reader and mobile app. Funds requested will go toward hardware production and merchant onboarding across Antioquia.',
      stage: 'Early stage',
      sector: 'Financial Technology'
    },
    {
      id: 'DEAL №027',
      tag: 'AGRI-TECH',
      name: 'CosechaConecta',
      pitch: 'Direct marketplace connecting small farmers with urban buyers.',
      funding: 'COP $60,000,000',
      raised: 81,
      description: 'CosechaConecta removes intermediaries between small agricultural producers and urban restaurants and grocers, improving margins for farmers and freshness for buyers. The team has validated demand in Medellín and is seeking capital to expand logistics capacity.',
      stage: 'Growth stage',
      sector: 'Agriculture Technology'
    }
  ];

  const grid = document.getElementById('projectsGrid');
  if (grid) {
    grid.innerHTML = projects.map(p => `
      <article class="project-card">
        <div class="project-card__top">
          <span class="project-card__tag">${p.tag}</span>
          <span class="project-card__id">${p.id}</span>
        </div>
        <h3>${p.name}</h3>
        <p class="project-card__pitch">${p.pitch}</p>
        <div class="project-card__row">
          <div>
            <span class="ledger-card__label">Funding required</span>
            <span class="ledger-card__value">${p.funding}</span>
          </div>
          <div style="text-align:right">
            <span class="ledger-card__label">Raised</span>
            <span class="ledger-card__value">${p.raised}%</span>
          </div>
        </div>
        <div class="progress"><div class="progress__bar" style="width:${p.raised}%"></div></div>
        <button class="btn btn--outline" data-project-id="${p.id}">View Details</button>
      </article>
    `).join('');
  }

  /* ---------- MOBILE NAV ---------- */
  const burger = document.getElementById('navBurger');
  const mobileMenu = document.getElementById('navMobile');
  if (burger && mobileMenu) {
    burger.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', isOpen);
    });
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('is-open');
        burger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- HOW IT WORKS TABS ---------- */
  const tabs = document.querySelectorAll('.tab');
  const stepsInvestors = document.getElementById('stepsInvestors');
  const stepsEntrepreneurs = document.getElementById('stepsEntrepreneurs');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('tab--active'));
      tab.classList.add('tab--active');
      const target = tab.dataset.tab;
      if (target === 'investors') {
        stepsInvestors.classList.remove('steps--hidden');
        stepsEntrepreneurs.classList.add('steps--hidden');
      } else {
        stepsEntrepreneurs.classList.remove('steps--hidden');
        stepsInvestors.classList.add('steps--hidden');
      }
    });
  });

  /* ---------- ACCORDION (FAQ) ---------- */
  document.querySelectorAll('.accordion__trigger').forEach(trigger => {
    trigger.addEventListener('click', () => {
      const item = trigger.closest('.accordion__item');
      const wasOpen = item.classList.contains('is-open');
      document.querySelectorAll('.accordion__item').forEach(i => i.classList.remove('is-open'));
      if (!wasOpen) item.classList.add('is-open');
    });
  });

  /* ---------- MODAL HELPERS ---------- */
  function openModal(modal) {
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function closeModal(modal) {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
  document.querySelectorAll('.modal').forEach(modal => {
    modal.querySelectorAll('[data-close-modal]').forEach(el => {
      el.addEventListener('click', () => closeModal(modal));
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeModal(modal);
    });
  });

  /* ---------- PROJECT DETAIL MODAL ---------- */
  const projectModal = document.getElementById('projectModal');
  const projectModalBody = document.getElementById('projectModalBody');
  const interestModal = document.getElementById('interestModal');

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-project-id]');
    if (!btn) return;
    const project = projects.find(p => p.id === btn.dataset.projectId);
    if (!project) return;

    projectModalBody.innerHTML = `
      <div class="pm__top">
        <span class="project-card__tag">${project.tag}</span>
        <span class="project-card__id">${project.id}</span>
      </div>
      <h3>${project.name}</h3>
      <p class="pm__desc">${project.description}</p>
      <div class="pm__stats">
        <div>
          <span class="pm__stat-label">Funding required</span>
          <span class="pm__stat-value">${project.funding}</span>
        </div>
        <div>
          <span class="pm__stat-label">Raised so far</span>
          <span class="pm__stat-value">${project.raised}%</span>
        </div>
        <div>
          <span class="pm__stat-label">Stage</span>
          <span class="pm__stat-value">${project.stage}</span>
        </div>
        <div>
          <span class="pm__stat-label">Sector</span>
          <span class="pm__stat-value">${project.sector}</span>
        </div>
      </div>
      <button class="btn btn--primary btn--block" data-express-interest="${project.name}">Express Interest</button>
    `;
    openModal(projectModal);
  });

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-express-interest]');
    if (!btn) return;
    closeModal(projectModal);
    document.getElementById('interestModalText').textContent =
      `In the live version of E-business EAFIT, expressing interest in ${btn.dataset.expressInterest} would notify the project team and unlock their full financial documentation.`;
    openModal(interestModal);
  });

  /* ---------- "INVEST NOW" BUTTONS → SCROLL TO MARKETPLACE ---------- */
  ['investNavBtn', 'investMobileBtn', 'investHeroBtn', 'investFinalBtn', 'footerInvestLink'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        document.getElementById('marketplace').scrollIntoView({ behavior: 'smooth' });
      });
    }
  });

  /* ---------- "LIST YOUR PROJECT" BUTTONS → OPEN FORM MODAL ---------- */
  const listModal = document.getElementById('listModal');
  const listForm = document.getElementById('listForm');
  const listFormSuccess = document.getElementById('listFormSuccess');

  ['listProjectNavBtn', 'listProjectMobileBtn', 'listProjectHeroBtn', 'listProjectFinalBtn', 'footerListLink'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        listForm.hidden = false;
        listForm.reset();
        listFormSuccess.hidden = true;
        listForm.querySelectorAll('.field').forEach(f => f.classList.remove('has-error'));
        openModal(listModal);
      });
    }
  });

  /* ---------- LIST PROJECT FORM VALIDATION ---------- */
  if (listForm) {
    listForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;

      listForm.querySelectorAll('[required]').forEach(input => {
        const field = input.closest('.field');
        if (!input.value.trim() || (input.type === 'email' && !/^\S+@\S+\.\S+$/.test(input.value))) {
          field.classList.add('has-error');
          valid = false;
        } else {
          field.classList.remove('has-error');
        }
      });

      if (valid) {
        listForm.hidden = true;
        listFormSuccess.hidden = false;
      }
    });
  }

});
