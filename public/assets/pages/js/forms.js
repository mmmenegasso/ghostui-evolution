/* forms.js - Guia de Formulários - requer login e tema do index */
(function() {
    if (typeof requireLogin === 'function' && !requireLogin()) return;
    window.addEventListener('message', function(event) {
        if (event.data && event.data.type === 'themeChange' && typeof applyOrbsTheme === 'function') applyOrbsTheme(event.data.color);
    });
    window.addEventListener('DOMContentLoaded', function() {
        if (typeof applyOrbsTheme === 'function') applyOrbsTheme('#8b5cf6');
        if (window.parent) window.parent.postMessage({ type: 'requestTheme' }, '*');
    });
})();
