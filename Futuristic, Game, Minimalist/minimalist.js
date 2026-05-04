/**
 * Parallax Effect for Cards
 * This follows the mouse movement to create a 3D depth effect.
 */
document.addEventListener('mousemove', (e) => {
    const cards = document.querySelectorAll('.browser-mockup');
    
    // Calculate mouse position relative to center (from -0.5 to 0.5)
    const mouseX = e.clientX / window.innerWidth - 0.5;
    const mouseY = e.clientY / window.innerHeight - 0.5;

    cards.forEach((card, index) => {
        // Higher index = faster movement for depth perception
        const speed = (index + 1) * 25;
        const x = mouseX * speed;
        const y = mouseY * speed;
        
        // Define original rotations to match CSS
        const rotations = [-8, 2, -4];
        const baseRotation = rotations[index];
        
        // Apply movement while keeping the base rotation
        // We only apply this if the card is NOT being hovered
        if (!card.matches(':hover')) {
            card.style.transform = `translate(calc(${index === 0 ? '-18%' : index === 2 ? '18%' : '0%'} + ${x}px), calc(${index === 0 ? '12%' : index === 2 ? '-12%' : '0%'} + ${y}px) rotate(${baseRotation}deg)`;
        }
    });
});

console.log("OLFU Minimalist Archive Loaded Successfully.");