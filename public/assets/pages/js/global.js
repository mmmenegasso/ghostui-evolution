/* =========================================
   GLOBAL.JS - Utilitários (todas as páginas)
   ========================================= */

function hexToRgb(hex) {
    if (!hex || typeof hex !== 'string') return '139, 92, 246';
    var r = parseInt(hex.slice(1, 3), 16);
    var g = parseInt(hex.slice(3, 5), 16);
    var b = parseInt(hex.slice(5, 7), 16);
    return r + ', ' + g + ', ' + b;
}

/** Retorna { r, g, b } para uso em gradientes. */
function hexToRgbObject(hex) {
    if (!hex || typeof hex !== 'string') return { r: 139, g: 92, b: 246 };
    return {
        r: parseInt(hex.slice(1, 3), 16),
        g: parseInt(hex.slice(3, 5), 16),
        b: parseInt(hex.slice(5, 7), 16)
    };
}

/** Padrão único: atualiza orbs e variáveis de tema. Use em todas as páginas ao receber themeChange e no load. */
function applyOrbsTheme(color) {
    var rgb = hexToRgbObject(color);
    var rgbStr = rgb.r + ', ' + rgb.g + ', ' + rgb.b;
    var orb1 = document.querySelector('.orb-1');
    var orb2 = document.querySelector('.orb-2');
    if (orb1) orb1.style.background = 'radial-gradient(circle, rgba(' + rgb.r + ',' + rgb.g + ',' + rgb.b + ',0.5) 0%, transparent 65%)';
    if (orb2) orb2.style.background = 'radial-gradient(circle, rgba(' + rgb.r + ',' + rgb.g + ',' + rgb.b + ',0.35) 0%, transparent 65%)';
    document.documentElement.style.setProperty('--primary-color', color);
    document.documentElement.style.setProperty('--theme-rgb', rgbStr);
    document.documentElement.style.setProperty('--theme-accent', color);
    document.documentElement.style.setProperty('--theme-accent-rgb', rgbStr);
}

/** Verifica se o usuário está logado (objeto "logado" no localStorage). Se não estiver e a página estiver no iframe, pede ao parent que mostre o login. */
function requireLogin() {
    try {
        if (!localStorage.getItem('logado')) {
            if (window.parent && window.parent !== window) {
                window.parent.postMessage({ type: 'requireLogin' }, '*');
            }
            return false;
        }
        return true;
    } catch (e) {
        return false;
    }
}
