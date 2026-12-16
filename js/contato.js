const botoesCopiarEmail = document.querySelectorAll('.btn-copiar-email');

botoesCopiarEmail.forEach(btn => {
   let temporizadorFeedback = null;

   btn.addEventListener('click', async () => {
      const email = btn.dataset.email;
      const textoBtn = btn.querySelector('span');
      const iconeBtn = btn.querySelector('i');

      if (!email) return;

      try {
         await navigator.clipboard.writeText(email); // copia o email pra a area de transferencia

      } catch {
         const campoTemporario = document.createElement('textarea');

         campoTemporario.value = email;  // 
         campoTemporario.setAttribute('readonly', ''); // impede que o campo seja editado
         campoTemporario.style.position = 'fixed'; // impede que o campo seja exibido na tela
         campoTemporario.style.opacity = '0'; // impede que o campo seja exibido na tela
         
         document.body.appendChild(campoTemporario);
         campoTemporario.select();
         
         document.execCommand('copy');
         document.body.removeChild(campoTemporario);
      }

      btn.classList.add('copiado');
      if (textoBtn) textoBtn.textContent = 'E-mail Copiado!';
      if (iconeBtn) iconeBtn.className = 'fa-solid fa-check';

      clearTimeout(temporizadorFeedback);
      temporizadorFeedback = setTimeout(() => { // remove o feedback visual apos 2 seg
         btn.classList.remove('copiado');
         if (textoBtn) textoBtn.textContent = 'Copiar E-mail'; 
         if (iconeBtn) iconeBtn.className = 'fa-regular fa-copy';
      }, 2000);
   });
});