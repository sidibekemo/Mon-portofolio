// Animation au survol
document.querySelectorAll('.experience-item').forEach(item => {
    item.addEventListener('mouseover', () => {
        item.style.cursor = 'pointer';
    });
});

// Affichage de la durée au clic
document.querySelectorAll('.experience-item').forEach(item => {
    item.addEventListener('click', () => {
        const dateElement = item.querySelector('.date');
        if (dateElement) {
            alert(`Durée: ${dateElement.textContent}`);
        }
    });
});