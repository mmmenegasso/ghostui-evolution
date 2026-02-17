/* dashboard2.js - Dashboard Analytics - requer login e tema do index */
(function() {
    if (typeof requireLogin === 'function' && !requireLogin()) return;

    Chart.defaults.color = 'rgba(255, 255, 255, 0.5)';
    Chart.defaults.borderColor = 'rgba(255, 255, 255, 0.1)';
    Chart.defaults.backgroundColor = 'rgba(255, 255, 255, 0.05)';

    var salesCtx = document.getElementById('salesChart');
    if (salesCtx) {
        new Chart(salesCtx.getContext('2d'), {
            type: 'bar',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                datasets: [{
                    label: 'Sales',
                    data: [12000, 19000, 15000, 25000, 22000, 30000],
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    borderColor: 'rgba(255, 255, 255, 0.3)',
                    borderWidth: 1,
                    borderRadius: 8,
                    borderSkipped: false
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        backgroundColor: 'rgba(10, 10, 10, 0.9)',
                        borderColor: 'rgba(255, 255, 255, 0.2)',
                        padding: 12,
                        titleColor: 'rgba(255, 255, 255, 0.9)',
                        bodyColor: 'rgba(255, 255, 255, 0.7)',
                        displayColors: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: { color: 'rgba(255, 255, 255, 0.05)', drawBorder: false },
                        ticks: { color: 'rgba(255, 255, 255, 0.4)', font: { size: 11, family: 'Inter' } }
                    },
                    x: {
                        grid: { display: false, drawBorder: false },
                        ticks: { color: 'rgba(255, 255, 255, 0.4)', font: { size: 11, family: 'Inter' } }
                    }
                }
            }
        });
    }

    var categoryCtx = document.getElementById('categoryChart');
    if (categoryCtx) {
        new Chart(categoryCtx.getContext('2d'), {
            type: 'bar',
            data: {
                labels: ['Electronics', 'Clothing', 'Food', 'Services', 'Other'],
                datasets: [{
                    label: 'Revenue',
                    data: [45000, 32000, 28000, 15000, 4500],
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    borderColor: 'rgba(255, 255, 255, 0.3)',
                    borderWidth: 1,
                    borderRadius: 8,
                    borderSkipped: false
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        backgroundColor: 'rgba(10, 10, 10, 0.9)',
                        borderColor: 'rgba(255, 255, 255, 0.2)',
                        padding: 12,
                        titleColor: 'rgba(255, 255, 255, 0.9)',
                        bodyColor: 'rgba(255, 255, 255, 0.7)',
                        displayColors: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: { color: 'rgba(255, 255, 255, 0.05)', drawBorder: false },
                        ticks: { color: 'rgba(255, 255, 255, 0.4)', font: { size: 11, family: 'Inter' } }
                    },
                    x: {
                        grid: { display: false, drawBorder: false },
                        ticks: { color: 'rgba(255, 255, 255, 0.4)', font: { size: 11, family: 'Inter' } }
                    }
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
