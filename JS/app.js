// Lógica do Menu Aria-Expanded
        const menuToggle = document.getElementById('menu-toggle');
        const menuPrincipal = document.getElementById('menu-principal');

        menuToggle.addEventListener('click', () => {
            const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
            menuToggle.setAttribute('aria-expanded', !isExpanded);
            menuPrincipal.classList.toggle('ativo');
        });

        // Lógica do Modal Focus Trap e Abertura
        const modal = document.getElementById('modal-compra');
        const fecharModal = document.getElementById('fechar-modal');
        const botoesComprar = document.querySelectorAll('.btn-comprar');
        let ultimoFoco;

        botoesComprar.forEach(btn => {
            btn.addEventListener('click', () => {
                ultimoFoco = document.activeElement; // Guarda o foco anterior
                modal.removeAttribute('hidden');
                fecharModal.focus(); // Move o foco para dentro do modal
            });
        });

        fecharModal.addEventListener('click', () => {
            modal.setAttribute('hidden', '');
            if (ultimoFoco) ultimoFoco.focus(); // Devolve o foco ao botão original
        });
