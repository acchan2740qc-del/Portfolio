document.addEventListener('DOMContentLoaded', () => {
    const navLinks = document.querySelectorAll('nav a');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href');
            if (targetId.startsWith('#')) {
                e.preventDefault();
                document.querySelector(targetId).scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        const images = document.querySelectorAll('.hero-img');
        
        images.forEach(img => {
            // Dahan-dahang gumagalaw ang image habang nag-scroll
            img.style.transform = `translateY(${scrolled * 0.1}px)`;
        });
    });

    console.log("Layout 3: Split Screen Active!");
});