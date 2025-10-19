// Toggle section visibility when header is clicked
const sections = document.querySelectorAll('.toggle-section');

sections.forEach(section => {
    section.addEventListener('click', () => {
        const ul = section.nextElementSibling;
        ul.style.display = ul.style.display === 'none' ? 'block' : 'none';
    });
});