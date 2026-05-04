document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Smooth Scroll
    const links = document.querySelectorAll('nav ul a');
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            const target = document.querySelector(link.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // 2. Active Section Highlight (Simple console feedback)
    window.addEventListener('scroll', () => {
        const rows = document.querySelectorAll('.z-row');
        rows.forEach(row => {
            const rect = row.getBoundingClientRect();
            if (rect.top >= 0 && rect.top <= 300) {
                row.style.borderColor = "var(--accent)";
            }
        });
    });

    console.log("Layout 5: Z-Shaped Layout Initialized.");
});