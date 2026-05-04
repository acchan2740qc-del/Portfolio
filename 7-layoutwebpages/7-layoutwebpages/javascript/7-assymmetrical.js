document.addEventListener('DOMContentLoaded', () => {
    const navLinks = document.querySelectorAll('nav ul a');
    const pages = document.querySelectorAll('.page');
    const modal = document.getElementById('modal');
    const openModalBtn = document.getElementById('openModalBtn');
    const closeModalBtn = document.getElementById('closeModalBtn');
    const logoHome = document.getElementById('logoHome');
    const heroBtns = document.querySelectorAll('.hero-btns button');

    // PAGE SWITCHING LOGIC
    function showPage(pageId) {
        pages.forEach(page => {
            page.classList.remove('active');
            if (page.id === `page-${pageId}`) {
                page.classList.add('active');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-page') === pageId) {
                link.classList.add('active');
            }
        });

        window.scrollTo(0, 0);
    }

    // Nav Click Events
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = link.getAttribute('data-page');
            showPage(target);
        });
    });

    // Logo Click
    logoHome.addEventListener('click', () => showPage('home'));

    // Hero Button Clicks
    heroBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const target = btn.getAttribute('data-target');
            showPage(target);
        });
    });

    // MODAL LOGIC
    const openModal = () => modal.classList.add('open');
    const closeModal = () => modal.classList.remove('open');

    openModalBtn.addEventListener('click', openModal);
    closeModalBtn.addEventListener('click', closeModal);

    // Close modal on outside click
    window.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });
});