// função pra inicializar o menu mobile
function inicializarMenuMobile() {
   const btnMenuMobile = document.getElementById('btn-menu-mobile');
   const iconeMenuMobile = document.getElementById('icone-menu-mobile');
   const painelMobile = document.getElementById('painel-mobile');
   const overlayMobile = document.getElementById('overlay-mobile');
   const linksMobile = document.querySelectorAll('.link-mobile');

   if (!btnMenuMobile || !painelMobile || !overlayMobile) return;

   // função pra alternar o estado do menu mobile
   function alternarMenuMobile(forcarEstado = null) {
      const estaAberto = btnMenuMobile.getAttribute('aria-expanded') === 'true';
      const abrir = forcarEstado !== null ? forcarEstado : !estaAberto;

      btnMenuMobile.setAttribute('aria-expanded', String(abrir));
      btnMenuMobile.setAttribute('aria-label', abrir ? 'Fechar menu de navegação' : 'Abrir menu de navegação');
      painelMobile.classList.toggle('escondido', !abrir);
      overlayMobile.classList.toggle('escondido', !abrir);
      document.body.style.overflow = abrir ? 'hidden' : '';

      if (iconeMenuMobile) {
         iconeMenuMobile.className = abrir ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
      }
   }

   btnMenuMobile.addEventListener('click', () => alternarMenuMobile());
   overlayMobile.addEventListener('click', () => alternarMenuMobile(false));

   linksMobile.forEach((link) => {
      link.addEventListener('click', () => alternarMenuMobile(false));
   });

   document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') alternarMenuMobile(false);
   });

   // fecha o menu mobile automaticamente se a tela for redimensionada pro desktop
   window.addEventListener('resize', () => {
      if (window.innerWidth >= 960) alternarMenuMobile(false);
   });
}


// função pra inicializar o scrollspy
function inicializarScrollSpy() {
   const secoes = document.querySelectorAll('main section[id]');
   const linksNavegacao = document.querySelectorAll('[data-nav]');

   if (secoes.length === 0 || linksNavegacao.length === 0) return;

   function definirLinkAtivo(idSecao) {
      linksNavegacao.forEach((link) => {
         const correspondente = link.dataset.nav === idSecao;
         link.classList.toggle('ativo', correspondente);
         if (correspondente) {
            link.setAttribute('aria-current', 'page');
         } else {
            link.removeAttribute('aria-current');
         }
      });
   }

   // cria um IntersectionObserver pra observar as seções e definir o link ativo
   const observador = new IntersectionObserver(
      (entradas) => {
         entradas.forEach((entrada) => {
            if (entrada.isIntersecting) {
               definirLinkAtivo(entrada.target.id);
            }
         });
      },
      {
         rootMargin: '-25% 0px -55% 0px',
         threshold: 0
      }
   );

   secoes.forEach((secao) => observador.observe(secao));

   // remove o link ativo se o usuario voltar pro topo da pagina
   window.addEventListener(
      'scroll',
      () => {
         if (window.scrollY < 180) {
            definirLinkAtivo('');
         }
      },
      { passive: true }
   );
}

export function inicializarNavegacao() {
   inicializarMenuMobile();
   inicializarScrollSpy();
}