// Riha Likom — progressive enhancement. The site works fully without JS.

document.addEventListener('DOMContentLoaded', function () {

    // ── Confirm before destructive form submissions ──────────────────
    document.querySelectorAll('form[data-confirm]').forEach(function (form) {
        form.addEventListener('submit', function (ev) {
            if (!window.confirm(form.getAttribute('data-confirm'))) {
                ev.preventDefault();
            }
        });
    });

    // ── Sticky header shadow on scroll ───────────────────────────────
    var header = document.querySelector('.site-header');
    if (header) {
        window.addEventListener('scroll', function () {
            header.style.boxShadow = window.scrollY > 20
                ? '0 4px 24px rgba(0,0,0,.35)'
                : 'none';
        }, { passive: true });
    }

    // ── Mobile nav: close when clicking a link ───────────────────────
    var nav = document.querySelector('.site-nav');
    if (nav) {
        nav.querySelectorAll('a').forEach(function (a) {
            a.addEventListener('click', function () {
                nav.classList.remove('open');
            });
        });
        // Close on outside click
        document.addEventListener('click', function (ev) {
            if (!nav.contains(ev.target) && !ev.target.closest('.mobile-menu-btn')) {
                nav.classList.remove('open');
            }
        });
    }

});
