/* =========================================
   INDEX.JS - Shell (login, tema, modals, toasts, iframe)
   ========================================= */

(function() {
    var iframe = document.getElementById('mainIframe');
    var themeBtn = document.getElementById('themeBtn');
    var themeDrawer = document.getElementById('themeDrawer');
    var userBtn = document.getElementById('userBtn');
    var userDropdown = document.getElementById('userDropdown');
    var loginOverlay = document.getElementById('loginOverlay');
    var topBarAvatar = document.getElementById('topBarAvatar');
    var modalDataAvatar = document.getElementById('modalDataAvatar');

    var DEFAULT_TEMA = '#8b5cf6';
    var DEFAULT_PAGE = 'dashboard3.html';
    var DEFAULT_AVATAR = 'https://ui-avatars.com/api/?name=User&background=1a1a1a&color=fff';
    var DEFAULT_AVATAR_MODAL = 'https://ui-avatars.com/api/?name=User&background=1a1a1a&color=fff&size=128';

    function updateOrbs(color) {
        var rgb = hexToRgb(color);
        var orbPrimary = document.getElementById('orbPrimary');
        var orbSecondary = document.querySelector('.orb-secondary');
        var orbSidebar = document.getElementById('orbSidebar');
        if (orbPrimary) orbPrimary.style.background = 'radial-gradient(circle, rgba(' + rgb + ', 0.3) 0%, transparent 70%)';
        if (orbSecondary) orbSecondary.style.background = 'radial-gradient(circle, rgba(' + rgb + ', 0.1) 0%, transparent 70%)';
        if (orbSidebar) orbSidebar.style.background = 'radial-gradient(circle, rgba(' + rgb + ', 0.35) 0%, transparent 70%)';
    }

    function setTheme(color, element) {
        document.documentElement.style.setProperty('--primary-color', color);
        document.documentElement.style.setProperty('--theme-rgb', hexToRgb(color));
        updateOrbs(color);
        if (element) {
            document.querySelectorAll('.color-dot').forEach(function(dot) { dot.classList.remove('active'); });
            element.classList.add('active');
        }
        var logado = getLogado();
        if (logado) {
            logado.tema = color;
            localStorage.setItem('logado', JSON.stringify(logado));
        }
        themeDrawer.classList.remove('show');
        if (iframe.contentWindow) iframe.contentWindow.postMessage({ type: 'themeChange', color: color }, '*');
    }

    function getLogado() {
        try {
            var s = localStorage.getItem('logado');
            return s ? JSON.parse(s) : null;
        } catch (e) { return null; }
    }

    function checkLogin() {
        if (!localStorage.getItem('logado')) {
            loginOverlay.classList.add('active');
            iframe.src = 'about:blank';
            return;
        }
        var user = getLogado();
        if (user && user.tema) setTheme(user.tema);
        else updateOrbs(DEFAULT_TEMA);
        loginOverlay.classList.remove('active');
        var nameEl = document.getElementById('userName');
        var modalNameEl = document.getElementById('modalUserName');
        var displayName = (user.email && user.email.split('@')[0]) ? user.email.split('@')[0] : 'Usuário';
        if (displayName) displayName = displayName.charAt(0).toUpperCase() + displayName.slice(1);
        if (nameEl) nameEl.textContent = displayName;
        if (modalNameEl) modalNameEl.textContent = displayName;
        var avatarUrl = user.avatarUrl || DEFAULT_AVATAR;
        var avatarModalUrl = user.avatarUrl || DEFAULT_AVATAR_MODAL;
        if (topBarAvatar) topBarAvatar.src = avatarUrl;
        if (modalDataAvatar) modalDataAvatar.src = avatarModalUrl;
        if (!iframe.src || iframe.src === 'about:blank' || iframe.src.indexOf('about:') === 0) {
            iframe.src = DEFAULT_PAGE;
        }
    }

    function performLogin(e) {
        e.preventDefault();
        var emailEl = document.getElementById('loginEmail');
        var passEl = document.getElementById('loginPass');
        var email = emailEl ? emailEl.value.trim() : '';
        var user = {
            email: email || 'usuario',
            tema: DEFAULT_TEMA
        };
        localStorage.setItem('logado', JSON.stringify(user));
        loginOverlay.classList.remove('active');
        setTheme(user.tema);
        iframe.src = DEFAULT_PAGE;
        var nameEl = document.getElementById('userName');
        var modalNameEl = document.getElementById('modalUserName');
        var displayName = email ? email.split('@')[0] : 'Usuário';
        if (displayName) displayName = displayName.charAt(0).toUpperCase() + displayName.slice(1);
        if (nameEl) nameEl.textContent = displayName;
        if (modalNameEl) modalNameEl.textContent = displayName;
        if (topBarAvatar) topBarAvatar.src = user.avatarUrl || DEFAULT_AVATAR;
        if (modalDataAvatar) modalDataAvatar.src = user.avatarUrl || DEFAULT_AVATAR_MODAL;
        createToast({ title: 'Bem-vindo ao Sistema!', message: 'Login realizado com sucesso' }, 'success');
    }

    function toggleRecover() {
        var f1 = document.getElementById('loginForm');
        var f2 = document.getElementById('recoverForm');
        if (f1) f1.classList.toggle('hidden');
        if (f2) f2.classList.toggle('hidden');
    }

    function performRecovery(e) {
        e.preventDefault();
        createToast({ title: 'Link enviado!', message: 'Verifique sua caixa de entrada' }, 'success');
        setTimeout(toggleRecover, 2000);
    }

    function doLogout() {
        if (confirm('Sair?')) {
            localStorage.removeItem('logado');
            window.location.reload();
        }
    }

    function selectItem(el, url) {
        document.querySelectorAll('.sidebar-item').forEach(function(i) { i.classList.remove('active'); });
        if (el) el.classList.add('active');
        if (iframe && url) iframe.src = url;
    }

    var modal = document.getElementById('editModal');
    var photoModal = document.getElementById('photoModal');
    var exportModal = document.getElementById('exportModal');
    var fileInput = document.getElementById('fileInput');
    var cropImage = document.getElementById('cropImage');

    function openModal() {
        if (userDropdown) userDropdown.classList.remove('show');
        if (themeDrawer) themeDrawer.classList.remove('show');
        if (modal) modal.classList.add('active');
    }
    function closeModal() {
        if (modal) modal.classList.remove('active');
        if (photoModal) photoModal.classList.remove('active');
        if (exportModal) exportModal.classList.remove('active');
    }
    function openPhotoModal() {
        if (userDropdown) userDropdown.classList.remove('show');
        if (photoModal) photoModal.classList.add('active');
        if (cropImage) {
            var user = getLogado();
            var avatarUrl = (user && user.avatarUrl) ? user.avatarUrl : (topBarAvatar ? topBarAvatar.src : '');
            cropImage.src = avatarUrl || '';
            resetCropState();
        }
    }
    function closePhotoModal() {
        if (photoModal) photoModal.classList.remove('active');
    }
    function openExportModal() {
        if (exportModal) exportModal.classList.add('active');
    }
    function closeExportModal() {
        if (exportModal) exportModal.classList.remove('active');
    }
    function exportData(format) {
        createToast({ title: 'Exportação iniciada', message: 'Exportando dados em formato ' + (format || '').toUpperCase() + '...' }, 'success');
        closeExportModal();
    }

    var cropContainer = document.getElementById('cropContainer');
    var isDragging = false, currentX = 0, currentY = 0, initialX = 0, initialY = 0, scaleFactor = 1;

    function resetCropState() {
        scaleFactor = 1;
        currentX = 0;
        currentY = 0;
        updateImageTransform();
    }
    function updateImageTransform() {
        if (cropImage) cropImage.style.transform = 'translate(' + currentX + 'px, ' + currentY + 'px) scale(' + scaleFactor + ')';
    }
    if (cropContainer) {
        cropContainer.addEventListener('mousedown', function(e) {
            isDragging = true;
            initialX = e.clientX - currentX;
            initialY = e.clientY - currentY;
        });
        cropContainer.addEventListener('mousemove', function(e) {
            if (isDragging) {
                e.preventDefault();
                currentX = e.clientX - initialX;
                currentY = e.clientY - initialY;
                updateImageTransform();
            }
        });
        cropContainer.addEventListener('mouseup', function() { isDragging = false; });
        cropContainer.addEventListener('mouseleave', function() { isDragging = false; });
        cropContainer.addEventListener('wheel', function(e) {
            e.preventDefault();
            scaleFactor += e.deltaY * -0.001;
            scaleFactor = Math.min(Math.max(0.5, scaleFactor), 3);
            updateImageTransform();
        });
    }
    if (fileInput) {
        fileInput.addEventListener('change', function(e) {
            var file = e.target.files[0];
            if (file && cropImage) {
                var reader = new FileReader();
                reader.onload = function(ev) {
                    cropImage.src = ev.target.result;
                    resetCropState();
                };
                reader.readAsDataURL(file);
            }
        });
    }
    function exportCropToDataURL() {
        if (!cropImage || !cropImage.src || !cropImage.complete) return null;
        var nw = cropImage.naturalWidth;
        var nh = cropImage.naturalHeight;
        var size = 250;
        var sx = (nw / 2) * (1 - 1 / scaleFactor) - currentX / scaleFactor;
        var sy = (nh / 2) * (1 - 1 / scaleFactor) - currentY / scaleFactor;
        var sSize = size / scaleFactor;
        sx = Math.max(0, Math.min(sx, nw - sSize));
        sy = Math.max(0, Math.min(sy, nh - sSize));
        sSize = Math.min(sSize, nw - sx, nh - sy);
        if (sSize <= 0) return null;
        var out = 256;
        var canvas = document.createElement('canvas');
        canvas.width = out;
        canvas.height = out;
        var ctx = canvas.getContext('2d');
        ctx.save();
        ctx.beginPath();
        ctx.arc(out / 2, out / 2, out / 2, 0, Math.PI * 2);
        ctx.clip();
        ctx.drawImage(cropImage, sx, sy, sSize, sSize, 0, 0, out, out);
        ctx.restore();
        return canvas.toDataURL('image/jpeg', 0.9);
    }
    function savePhoto() {
        if (!cropImage || !cropImage.src) {
            closePhotoModal();
            return;
        }
        var dataUrl = exportCropToDataURL();
        if (!dataUrl) {
            createToast({ title: 'Erro', message: 'Não foi possível processar a imagem' }, 'error');
            return;
        }
        var user = getLogado();
        var email = (user && user.email) ? user.email : 'usuario';
        fetch('/api/avatar', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ image: dataUrl, email: email })
        }).then(function(r) {
            if (!r.ok) throw new Error('Upload falhou');
            return r.json();
        }).then(function(data) {
            var url = data.url;
            var urlFresh = url + (url.indexOf('?') === -1 ? '?' : '&') + 't=' + Date.now();
            if (topBarAvatar) topBarAvatar.src = urlFresh;
            if (modalDataAvatar) modalDataAvatar.src = urlFresh;
            if (user) {
                user.avatarUrl = url;
                localStorage.setItem('logado', JSON.stringify(user));
            }
            createToast({ title: 'Foto salva', message: 'Avatar atualizado com sucesso' }, 'success');
            closePhotoModal();
        }).catch(function() {
            createToast({ title: 'Erro', message: 'Não foi possível salvar a foto. Tente novamente.' }, 'error');
        });
    }

    window.addEventListener('message', function(e) {
        var d = e.data;
        if (!d || !d.type) return;
        if (d.type === 'showToast') {
            if (d.title && d.message) createToast({ title: d.title, message: d.message }, d.type || 'info');
            else createToast(d.message, d.type || 'info');
        }
        if (d.type === 'openModal') openModal();
        if (d.type === 'openExportModal') openExportModal();
        if (d.type === 'requireLogin') {
            loginOverlay.classList.add('active');
            if (iframe) iframe.src = 'about:blank';
        }
        if (d.type === 'requestTheme') {
            var color = getComputedStyle(document.documentElement).getPropertyValue('--primary-color').trim();
            if (iframe && iframe.contentWindow) iframe.contentWindow.postMessage({ type: 'themeChange', color: color || DEFAULT_TEMA }, '*');
        }
    });

    function createToast(msg, type, title) {
        type = type || 'info';
        var icons = { success: 'fa-circle-check', error: 'fa-circle-xmark', warning: 'fa-triangle-exclamation', info: 'fa-circle-info' };
        var iconClass = icons[type] || icons.info;
        var toastTitle, toastBody;
        if (typeof msg === 'object' && msg.title && msg.message) {
            toastTitle = msg.title;
            toastBody = msg.message;
        } else if (title) {
            toastTitle = title;
            toastBody = msg;
        } else {
            toastTitle = msg;
            toastBody = null;
        }
        var t = document.createElement('div');
        t.className = 'toast';
        t.innerHTML =
            '<div class="toast-header"><div class="toast-icon"><i class="fa-solid ' + iconClass + '"></i></div><div class="toast-title">' + toastTitle + '</div></div>' +
            (toastBody ? '<hr class="toast-divider"><div class="toast-body">' + toastBody + '</div>' : '');
        var container = document.getElementById('toastContainer');
        if (container) container.appendChild(t);
        setTimeout(function() { if (t.parentNode) t.remove(); }, 4000);
    }

    if (themeBtn) themeBtn.onclick = function(ev) {
        ev.stopPropagation();
        themeDrawer.classList.toggle('show');
        if (userDropdown) userDropdown.classList.remove('show');
    };
    if (userBtn) userBtn.onclick = function(ev) {
        ev.stopPropagation();
        userDropdown.classList.toggle('show');
        if (themeDrawer) themeDrawer.classList.remove('show');
    };
    document.addEventListener('click', function(ev) {
        if (!ev.target.closest('.theme-container') && themeDrawer) themeDrawer.classList.remove('show');
        if (!ev.target.closest('.user-container') && userDropdown) userDropdown.classList.remove('show');
    });

    if (iframe) {
        iframe.onload = function() {
            var color = getComputedStyle(document.documentElement).getPropertyValue('--primary-color').trim();
            if (iframe.contentWindow) iframe.contentWindow.postMessage({ type: 'themeChange', color: color || DEFAULT_TEMA }, '*');
        };
    }

    window.openExportModal = openExportModal;
    window.closeExportModal = closeExportModal;
    window.exportData = exportData;
    window.openModal = openModal;
    window.closeModal = closeModal;
    window.openPhotoModal = openPhotoModal;
    window.closePhotoModal = closePhotoModal;
    window.savePhoto = savePhoto;
    window.performLogin = performLogin;
    window.toggleRecover = toggleRecover;
    window.performRecovery = performRecovery;
    window.doLogout = doLogout;
    window.setTheme = setTheme;
    window.selectItem = selectItem;

    window.addEventListener('DOMContentLoaded', function() {
        var color = getComputedStyle(document.documentElement).getPropertyValue('--primary-color').trim() || DEFAULT_TEMA;
        updateOrbs(color);
        checkLogin();
    });
})();
