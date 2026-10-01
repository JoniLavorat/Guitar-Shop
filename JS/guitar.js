// Lógica de Zoom por Clique nas Imagens dos Produtos
const modalZoom = document.getElementById('zoom-modal');
const modalZoomImg = document.getElementById('zoom-modal-img');
const imagensProdutos = document.querySelectorAll('.produto-img');

imagensProdutos.forEach(img => {
    img.addEventListener('click', () => {
        modalZoomImg.src = img.src; // Copia a fonte da imagem clicada
        modalZoomImg.alt = img.alt; // Copia a descrição acessível
        modalZoom.classList.add('ativo');
    });
});

// Fecha o modal ao clicar em qualquer sítio do ecrã
modalZoom.addEventListener('click', () => {
    modalZoom.classList.remove('ativo');
});