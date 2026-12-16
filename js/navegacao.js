document.addEventListener('DOMContentLoaded', () => {
   const btnMenuMobile = document.getElementById('btn-menu-mobile');
   const iconeMenuMobile = document.getElementById('icone-menu-mobile');
   const painelMobile = document.getElementById('painel-mobile');
   const overlayMobile = document.getElementById('overlay-mobile');
   const linksMobile = document.querySelectorAll('.link-mobile');
   const btnCopiarEmailMobile = document.getElementById('btn-copiar-email-mobile');

   // alterna o menu mobile ao clicar no botão
   function alternarMenuMobile(forcarEstado = null) {
      if (!btnMenuMobile || !painelMobile || !overlayMobile) return;

      // determina o estado atual do menu
      const estaAberto = btnMenuMobile.getAttribute('aria-expanded') === 'true';
      const abrir = forcarEstado !== null ? forcarEstado : !estaAberto;

      btnMenuMobile.setAttribute('aria-expanded', String(abrir)); // atualiza o atributo aria-expanded
      btnMenuMobile.setAttribute('aria-label', abrir ? 'Fechar menu de navegação' : 'Abrir menu de navegação');
      painelMobile.classList.toggle('escondido', !abrir);
      overlayMobile.classList.toggle('escondido', !abrir);

      if (iconeMenuMobile) iconeMenuMobile.className = abrir ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
   }

   if (btnMenuMobile)  btnMenuMobile.addEventListener('click', () => alternarMenuMobile());
   if (overlayMobile) overlayMobile.addEventListener('click', () => alternarMenuMobile(false));

   linksMobile.forEach(link => {
      link.addEventListener('click', () => alternarMenuMobile(false));
   });

   document.addEventListener('keydown', e => {
      if (e.key === 'Escape') alternarMenuMobile(false);
   });

   if (btnCopiarEmailMobile) {
      btnCopiarEmailMobile.addEventListener('click', async () => {
         const email = btnCopiarEmailMobile.dataset.email;
         const rotulo = btnCopiarEmailMobile.querySelector('span');

         if (!email || !rotulo) return;

         try {
            await navigator.clipboard.writeText(email);
            rotulo.textContent = 'E-mail copiado!';
            setTimeout(() => {
               rotulo.textContent = 'Copiar e-mail';
            }, 2000);
         } catch{
            rotulo.textContent = email; // exibe o email diretamente se a copia falhar
         }
      });
   }
});