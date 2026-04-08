/** PL77239 */

const themeBtn = document.getElementById('theme-btn');
const themeStyle = document.getElementById('theme-style');

const toggleBtn = document.getElementById('toggle-btn');
const projectsSection = document.getElementById('projects-section');

themeBtn.addEventListener('click', () => {
    const currentTheme = themeStyle.getAttribute('href');

    if (currentTheme === 'red.css') {
        themeStyle.setAttribute('href', 'green.css');
        themeBtn.textContent = 'Zmieñ na Czerwony';
        themeBtn.style.backgroundColor = '#f44336';
    } else {
        themeStyle.setAttribute('href', 'red.css');
        themeBtn.textContent = 'Zmieñ na Zielony';
        themeBtn.style.backgroundColor = '#4caf50'; 
    }
});

toggleBtn.addEventListener('click', () => {
    projectsSection.classList.toggle('hidden');

    if (projectsSection.classList.contains('hidden')) {
        toggleBtn.textContent = 'Poka¿ Projekty';
    } else {
        toggleBtn.textContent = 'Ukryj Projekty';
    }
});