/* dashboard3.js - Análise Gerencial - requer login e tema do index */
(function() {
    if (typeof requireLogin === 'function' && !requireLogin()) return;

    Chart.defaults.color = 'rgba(255, 255, 255, 0.5)';
    Chart.defaults.borderColor = 'rgba(255, 255, 255, 0.1)';
    Chart.defaults.backgroundColor = 'rgba(255, 255, 255, 0.05)';

    var sectorCtx = document.getElementById('sectorChart');
    if (sectorCtx) {
        new Chart(sectorCtx.getContext('2d'), {
            type: 'doughnut',
            data: {
                labels: ['Suporte Técnico', 'Vendas', 'Financeiro', 'RH', 'Operações', 'TI'],
                datasets: [{
                    data: [3245, 2891, 1847, 892, 2156, 1816],
                    backgroundColor: ['rgba(118,185,0,0.2)', 'rgba(26,117,245,0.2)', 'rgba(139,92,246,0.2)', 'rgba(249,115,22,0.2)', 'rgba(236,72,153,0.2)', 'rgba(6,182,212,0.2)'],
                    borderColor: 'rgba(255,255,255,0.2)',
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { position: 'bottom', labels: { color: 'rgba(255,255,255,0.5)', font: { size: 11, family: 'Inter' }, padding: 12, usePointStyle: true } },
                    tooltip: { backgroundColor: 'rgba(10,10,10,0.9)', borderColor: 'rgba(255,255,255,0.2)', padding: 12, titleColor: 'rgba(255,255,255,0.9)', bodyColor: 'rgba(255,255,255,0.7)', displayColors: true }
                }
            }
        });
    }

    var performanceCtx = document.getElementById('performanceChart');
    if (performanceCtx) {
        new Chart(performanceCtx.getContext('2d'), {
            type: 'line',
            data: {
                labels: ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'],
                datasets: [{
                    label: 'SLA Cumprido',
                    data: [92.5, 94.2, 95.1, 93.8, 96.2, 94.5, 95.3],
                    borderColor: 'rgba(255,255,255,0.4)',
                    backgroundColor: 'rgba(255,255,255,0.05)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4,
                    pointRadius: 4,
                    pointBackgroundColor: 'rgba(255,255,255,0.6)',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false }, tooltip: { backgroundColor: 'rgba(10,10,10,0.9)', borderColor: 'rgba(255,255,255,0.2)', padding: 12, titleColor: 'rgba(255,255,255,0.9)', bodyColor: 'rgba(255,255,255,0.7)', displayColors: false } },
                scales: {
                    y: { beginAtZero: false, min: 85, max: 100, grid: { color: 'rgba(255,255,255,0.05)', drawBorder: false }, ticks: { color: 'rgba(255,255,255,0.4)', font: { size: 11, family: 'Inter' }, callback: function(v) { return v + '%'; } } },
                    x: { grid: { display: false, drawBorder: false }, ticks: { color: 'rgba(255,255,255,0.4)', font: { size: 11, family: 'Inter' } } }
                }
            }
        });
    }

    window.addEventListener('message', function(event) {
        if (event.data && event.data.type === 'themeChange' && typeof applyOrbsTheme === 'function') applyOrbsTheme(event.data.color);
    });
    var exportBtn = document.getElementById('exportBtn');
    if (exportBtn) exportBtn.addEventListener('click', function() {
        if (window.parent) window.parent.postMessage({ type: 'openExportModal' }, '*');
    });
    window.addEventListener('DOMContentLoaded', function() {
        if (typeof applyOrbsTheme === 'function') applyOrbsTheme('#8b5cf6');
        if (window.parent) window.parent.postMessage({ type: 'requestTheme' }, '*');
    });
})();
