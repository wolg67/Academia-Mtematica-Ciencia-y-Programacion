// Archivo: main.js
// Descripción: Lógica JS para la plataforma AprendeYa

document.addEventListener('DOMContentLoaded', function() {
    // Menú responsive (conserva el comportamiento existente)
    const menuBtn = document.getElementById('menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
    }

    // Tema oscuro: toggle y persistencia
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');
    const rootEl = document.documentElement || document.getElementById('page-body');

    const THEME_KEY = 'aprendeya_theme'; // 'dark' | 'light'

    function applyTheme(theme) {
        if (theme === 'dark') {
            document.documentElement.classList.add('dark-theme');
            // actualizar icono
            if (themeIcon) themeIcon.className = 'fas fa-sun text-lg';
        } else {
            document.documentElement.classList.remove('dark-theme');
            if (themeIcon) themeIcon.className = 'fas fa-moon text-lg';
        }
    }

    function getPreferredTheme() {
        // Prioridad: localStorage > prefer-color-scheme
        const stored = localStorage.getItem(THEME_KEY);
        if (stored === 'dark' || stored === 'light') return stored;
        const mq = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)');
        return (mq && mq.matches) ? 'dark' : 'light';
    }

    // Inicializar tema
    try {
        applyTheme(getPreferredTheme());
    } catch (e) {
        console.error('Error aplicando tema:', e);
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const current = document.documentElement.classList.contains('dark-theme') ? 'dark' : 'light';
            const next = current === 'dark' ? 'light' : 'dark';
            applyTheme(next);
            try { localStorage.setItem(THEME_KEY, next); } catch (e) { /* IE / privacidad */ }
        });
    }

    // Escuchar cambios en la preferencia del sistema y actualizarlos si el usuario no tiene una preferencia explícita
    if (window.matchMedia) {
        const mq = window.matchMedia('(prefers-color-scheme: dark)');
        mq.addEventListener && mq.addEventListener('change', e => {
            const stored = localStorage.getItem(THEME_KEY);
            if (!stored) {
                applyTheme(e.matches ? 'dark' : 'light');
            }
        });
    }
});
