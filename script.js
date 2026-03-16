const searchTriggers = document.querySelectorAll('.search-trigger');
const searchPanel = document.getElementById('painel-pesquisa');
const searchInput = document.getElementById('site-search');
const searchResults = document.getElementById('search-results');
const menuToggle = document.querySelector('.menu-toggle');
const mobileDrawer = document.getElementById('menu-mobile');
const chips = document.querySelectorAll('.chip');
const quickCards = document.querySelectorAll('.quick-card');
const themeToggles = document.querySelectorAll('.theme-toggle');

const searchableItems = [
  {
    title: 'Portal do Aluno',
    meta: 'Serviços acadêmicos e administrativos',
    href: 'https://institutopresbiteriano166326.rm.cloudtotvs.com.br/FrameHTML/Web/App/Edu/PortalEducacional/login/'
  },
  {
    title: 'Moodle',
    meta: 'Ambiente virtual de aprendizagem',
    href: 'https://www.mackenzie.br/aluno-e-antigo-aluno/moodle/moodle'
  },
  {
    title: 'Vestibular',
    meta: 'Ingresso, cursos e inscrição',
    href: 'https://www.mackenzie.br/processos-seletivos/vestibular-graduacao'
  },
  {
    title: 'Calendário Acadêmico',
    meta: 'Datas importantes do semestre',
    href: '#eventos'
  },
  {
    title: 'Biblioteca',
    meta: 'Acervo, bases de dados e serviços',
    href: 'https://www.mackenzie.br/biblioteca'
  },
  {
    title: 'Atendimento',
    meta: 'FAQ, suporte e orientações',
    href: 'https://www.mackenzie.br/atendimento/central-de-informacoes'
  },
  {
    title: 'Mestrado e Doutorado',
    meta: 'Programas stricto sensu',
    href: 'https://www.mackenzie.br/processos-seletivos/mestrado-doutorado'
  },
  {
    title: 'Notícias',
    meta: 'Destaques e editorias',
    href: 'https://www.mackenzie.br/noticias'
  }
];

const THEME_KEY = 'portal-mackenzie-theme';

function getPreferredTheme() {
  const savedTheme = localStorage.getItem(THEME_KEY);
  if (savedTheme === 'dark' || savedTheme === 'light') {
    return savedTheme;
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function applyTheme(theme) {
  document.body.dataset.theme = theme;

  themeToggles.forEach(button => {
    const isDark = theme === 'dark';
    button.setAttribute('aria-pressed', String(isDark));
    button.setAttribute('aria-label', isDark ? 'Ativar modo claro' : 'Ativar modo escuro');
    button.setAttribute('title', isDark ? 'Alternar para modo claro' : 'Alternar para modo escuro');
  });
}

function toggleTheme() {
  const nextTheme = document.body.dataset.theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem(THEME_KEY, nextTheme);
  applyTheme(nextTheme);
}

function closeSearch() {
  if (!searchPanel || searchPanel.hasAttribute('hidden')) {
    return;
  }

  searchPanel.setAttribute('hidden', '');
  searchTriggers.forEach(button => button.setAttribute('aria-expanded', 'false'));
}

function openSearch() {
  if (!searchPanel) {
    return;
  }

  searchPanel.removeAttribute('hidden');
  searchTriggers.forEach(button => button.setAttribute('aria-expanded', 'true'));
  renderSearchResults(searchableItems);
  setTimeout(() => searchInput?.focus(), 50);
}

function toggleSearch(forceState) {
  const shouldOpen = typeof forceState === 'boolean'
    ? forceState
    : searchPanel?.hasAttribute('hidden');

  if (shouldOpen) {
    openSearch();
  } else {
    closeSearch();
  }
}

function closeMobileDrawer() {
  if (!mobileDrawer || mobileDrawer.hasAttribute('hidden')) {
    return;
  }

  mobileDrawer.setAttribute('hidden', '');
  menuToggle?.classList.remove('is-open');
  menuToggle?.setAttribute('aria-expanded', 'false');
}

function renderSearchResults(items) {
  if (!searchResults) {
    return;
  }

  searchResults.innerHTML = '';

  if (!items.length) {
    searchResults.innerHTML = '<div class="search-result"><div><strong>Nenhum resultado encontrado</strong><small>Tente pesquisar por Portal do Aluno, Moodle, notícias ou calendário.</small></div></div>';
    return;
  }

  items.forEach(item => {
    const result = document.createElement('a');
    result.className = 'search-result';
    result.href = item.href;

    if (item.href.startsWith('http')) {
      result.target = '_blank';
      result.rel = 'noopener noreferrer';
    }

    result.innerHTML = `
      <div>
        <strong>${item.title}</strong>
        <small>${item.meta}</small>
      </div>
      <span aria-hidden="true">↗</span>
    `;

    searchResults.appendChild(result);
  });
}

searchTriggers.forEach(trigger => {
  trigger.addEventListener('click', () => {
    const opening = searchPanel?.hasAttribute('hidden');
    closeMobileDrawer();
    toggleSearch(opening);
  });
});

searchInput?.addEventListener('input', event => {
  const query = event.target.value.trim().toLowerCase();
  const filtered = searchableItems.filter(item => (`${item.title} ${item.meta}`).toLowerCase().includes(query));
  renderSearchResults(filtered);
});

searchResults?.addEventListener('click', event => {
  const link = event.target.closest('.search-result');
  if (link) {
    closeSearch();
  }
});

menuToggle?.addEventListener('click', () => {
  const isClosed = mobileDrawer.hasAttribute('hidden');
  if (isClosed) {
    mobileDrawer.removeAttribute('hidden');
    menuToggle.classList.add('is-open');
    menuToggle.setAttribute('aria-expanded', 'true');
  } else {
    closeMobileDrawer();
  }
});

chips.forEach(chip => {
  chip.addEventListener('click', () => {
    chips.forEach(btn => btn.classList.remove('is-active'));
    chip.classList.add('is-active');

    const filter = chip.dataset.filter;
    quickCards.forEach(card => {
      const matches = filter === 'todos' || card.dataset.type === filter;
      card.classList.toggle('is-hidden', !matches);
    });
  });
});

document.querySelectorAll('.mobile-nav a').forEach(link => {
  link.addEventListener('click', () => {
    closeMobileDrawer();
  });
});

document.querySelectorAll('a[href="#topo"]').forEach(link => {
  link.addEventListener('click', event => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    closeSearch();
    closeMobileDrawer();
  });
});

document.addEventListener('click', event => {
  const clickedOutsideSearch = searchPanel && !searchPanel.hasAttribute('hidden')
    && !searchPanel.contains(event.target)
    && !event.target.closest('.search-trigger');

  if (clickedOutsideSearch) {
    closeSearch();
  }
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    closeSearch();
    closeMobileDrawer();
  }
});

themeToggles.forEach(button => {
  button.addEventListener('click', toggleTheme);
});

applyTheme(getPreferredTheme());
renderSearchResults(searchableItems);
