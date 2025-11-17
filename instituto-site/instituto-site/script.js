
document.addEventListener('DOMContentLoaded', () => {

    // --- 1. FUNCIONALIDADE DA BARRA DE BUSCA ---
    const searchContainer = document.querySelector('.search-container');
    const searchBtn = document.querySelector('.search-btn');
    const searchInput = document.querySelector('.search-input');

    if (searchContainer && searchBtn && searchInput) {
        searchBtn.addEventListener('click', () => {
            searchContainer.classList.toggle('active');
            if (searchContainer.classList.contains('active')) {
                searchInput.focus(); // Foca no campo de busca ao abrir
            }
        });
    }

    // --- 2. FUNCIONALIDADE DO MENU MOBILE (HAMBÚRGUER) ---
    const menuToggle = document.querySelector('.menu-toggle');
    const mainNav = document.querySelector('.main-nav');
    const overlay = document.querySelector('.overlay');

    if (menuToggle && mainNav && overlay) {
        menuToggle.addEventListener('click', () => {
            mainNav.classList.toggle('menu-open');
            mainNav.classList.toggle('active'); 
            overlay.classList.toggle('active');
        });

        // Fecha o menu se o usuário clicar no overlay
        overlay.addEventListener('click', () => {
            mainNav.classList.remove('menu-open', 'active');
            overlay.classList.remove('active');
        });
    }

    // --- 3. FUNCIONALIDADE DO MODAL DE DOAÇÃO ---
    const openModalBtn = document.getElementById('open-donation-modal');
    const closeModalBtn = document.getElementById('close-donation-modal');
    const modalOverlay = document.getElementById('donation-modal');

    // Verifica se todos os elementos do modal existem na página
    if (openModalBtn && closeModalBtn && modalOverlay) {

        // Função para abrir o modal
        const openModal = () => {
            modalOverlay.classList.add('active');
        };

        // Função para fechar o modal
        const closeModal = () => {
            modalOverlay.classList.remove('active');
        };

        // Adiciona os eventos aos botões
        openModalBtn.addEventListener('click', openModal);
        closeModalBtn.addEventListener('click', closeModal);

        // Fecha o modal se o usuário clicar no fundo escuro (overlay)
        modalOverlay.addEventListener('click', (event) => {
            if (event.target === modalOverlay) {
                closeModal();
            }
        });

        // Fecha o modal se o usuário pressionar a tecla "Escape"
        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape' && modalOverlay.classList.contains('active')) {
                closeModal();
            }
        });
    }
});