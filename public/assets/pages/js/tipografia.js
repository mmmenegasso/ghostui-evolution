/* tipografia.js - Style Guide Tipografia - requer login e tema do index */
(function() {
    if (typeof requireLogin === 'function' && !requireLogin()) return;
    window.addEventListener('message', function(e) {
        if (e.data && e.data.type === 'themeChange' && typeof applyOrbsTheme === 'function') applyOrbsTheme(e.data.color);
    });
    window.addEventListener('DOMContentLoaded', function() {
        if (typeof applyOrbsTheme === 'function') applyOrbsTheme('#8b5cf6');
        if (window.parent) window.parent.postMessage({ type: 'requestTheme' }, '*');
    });
})();
