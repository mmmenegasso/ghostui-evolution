/* usuarios.js - Gestão de Usuários - integração com index (modal, toasts, tema) */
(function() {
    if (typeof requireLogin === 'function' && !requireLogin()) return;

    /** Abre a modal "Meus Dados" do index (visualizar cadastro). */
    function visualizarUsuario(id) {
        if (window.parent && window.parent !== window) {
            window.parent.postMessage({ type: 'openModal' }, '*');
        }
    }

    /** Simula edição (toast). */
    function editarUsuario(id) {
        if (window.parent && window.parent !== window) {
            window.parent.postMessage({
                type: 'showToast',
                title: 'Editar usuário',
                message: 'Edição em breve. ID: ' + id
            }, '*');
        }
    }

    /** Simula exclusão: oculta a linha da tabela. */
    function excluirUsuario(btn) {
        var row = btn && btn.closest('tr');
        if (row) {
            row.classList.add('row-excluida');
            if (window.parent && window.parent !== window) {
                window.parent.postMessage({
                    type: 'showToast',
                    title: 'Usuário excluído',
                    message: 'Linha removida da listagem (simulação).'
                }, '*');
            }
        }
    }

    window.visualizarUsuario = visualizarUsuario;
    window.editarUsuario = editarUsuario;
    window.excluirUsuario = excluirUsuario;

    window.addEventListener('message', function(event) {
        if (event.data && event.data.type === 'themeChange' && typeof applyOrbsTheme === 'function') {
            applyOrbsTheme(event.data.color);
        }
    });

    window.addEventListener('DOMContentLoaded', function() {
        if (typeof applyOrbsTheme === 'function') applyOrbsTheme('#8b5cf6');
        if (window.parent) window.parent.postMessage({ type: 'requestTheme' }, '*');

        var novoBtn = document.getElementById('novoUsuarioBtn');
        if (novoBtn) {
            novoBtn.addEventListener('click', function() {
                if (window.parent) {
                    window.parent.postMessage({
                        type: 'showToast',
                        title: 'Novo usuário',
                        message: 'Formulário em breve.'
                    }, '*');
                }
            });
        }
    });
})();
