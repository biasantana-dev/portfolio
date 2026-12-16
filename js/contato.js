async function copiarParaAreaTransferencia(texto) {
   try {
      await navigator.clipboard.writeText(texto);
      return true;
   } catch {
      try {
         const campoTemporario = document.createElement('textarea');
         campoTemporario.value = texto;
         campoTemporario.setAttribute('readonly', '');
         campoTemporario.style.position = 'fixed';
         campoTemporario.style.opacity = '0';
         document.body.appendChild(campoTemporario);
         campoTemporario.select();
         document.execCommand('copy');
         document.body.removeChild(campoTemporario);
         return true;
      } catch {
         return false;
      }
   }
}

// função pra inicializar o botão de copiar email
export function inicializarCopiarEmail() {
   // botao da seção de contato
   const botoesCopiarEmail = document.querySelectorAll('.btn-copiar-email');

   botoesCopiarEmail.forEach((btn) => {
      let temporizadorFeedback = null;

      btn.addEventListener('click', async () => {
         const email = btn.dataset.email;
         const textoBotao = btn.querySelector('span');
         const iconeBotao = btn.querySelector('i');

         if (!email) return;

         const copiado = await copiarParaAreaTransferencia(email);
         if(!copiado) return;

         btn.classList.add('copiado');
         if (textoBotao) textoBotao.textContent = 'E-mail Copiado!';
         if (iconeBotao) iconeBotao.className = 'fa-solid fa-check';
      
         clearTimeout(temporizadorFeedback);
         temporizadorFeedback = setTimeout(() => {
            btn.classList.remove('copiado');
            if (textoBotao) textoBotao.textContent = 'Copiar E-mail';
            if (iconeBotao) iconeBotao.className = 'fa-regular fa-copy';
         }, 2000);
      });
   });

   // botao do header mobile 
   const btnCopiarEmailMobile = document.getElementById('btn-copiar-email-mobile');

   if (btnCopiarEmailMobile) {
      let temporizadorMobile = null;

      btnCopiarEmailMobile.addEventListener('click', async () => {
         const email = btnCopiarEmailMobile.dataset.email;
         const rotulo = btnCopiarEmailMobile.querySelector('span');

         if (!email || !rotulo) return;

         const copiado = await copiarParaAreaTransferencia(email);

         clearTimeout(temporizadorMobile);
         if (copiado) {
            rotulo.textContent = 'E-mail Copiado!';
            temporizadorMobile = setTimeout(() => {
               rotulo.textContent = 'Copiar E-mail';
            }, 2000);
         } else {
            rotulo.textContent = email;
         }
      });
   }
}