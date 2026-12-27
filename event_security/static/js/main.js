// Main JavaScript for EventSecure
document.addEventListener('DOMContentLoaded', function () {
    console.log('✅ EventSecure website loaded successfully');

    /* ---------- Bootstrap tooltips ---------- */
    const tooltipTriggerList = [].slice.call(
        document.querySelectorAll('[data-bs-toggle="tooltip"]')
    );
    tooltipTriggerList.forEach(el => new bootstrap.Tooltip(el));

    /* ---------- Bootstrap popovers ---------- */
    const popoverTriggerList = [].slice.call(
        document.querySelectorAll('[data-bs-toggle="popover"]')
    );
    popoverTriggerList.forEach(el => new bootstrap.Popover(el));

    /* ---------- Scroll reveal ---------- */
    const revealEls = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window && revealEls.length) {
        const io = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
        );
        revealEls.forEach(el => io.observe(el));
    } else {
        // Fallback: show everything
        revealEls.forEach(el => el.classList.add('visible'));
    }

    /* ---------- Animated number counters (stat cards) ---------- */
    const counters = document.querySelectorAll('.stat-value[data-count]');
    if ('IntersectionObserver' in window && counters.length) {
        const countObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach(entry => {
                    if (!entry.isIntersecting) return;
                    const el = entry.target;
                    const target = parseInt(el.dataset.count, 10) || 0;
                    const duration = 1200;
                    const start = performance.now();

                    function tick(now) {
                        const progress = Math.min((now - start) / duration, 1);
                        // ease-out
                        const eased = 1 - Math.pow(1 - progress, 3);
                        el.textContent = Math.floor(eased * target).toLocaleString();
                        if (progress < 1) requestAnimationFrame(tick);
                        else el.textContent = target.toLocaleString();
                    }
                    requestAnimationFrame(tick);
                    observer.unobserve(el);
                });
            },
            { threshold: 0.4 }
        );
        counters.forEach(el => countObserver.observe(el));
    }

    /* ---------- Active nav link highlighting ---------- */
    const currentPath = window.location.pathname;
    document.querySelectorAll('.navbar .nav-link').forEach(link => {
        const href = link.getAttribute('href');
        if (!href || href === '#') return;
        if (currentPath === href || currentPath.startsWith(href + '/')) {
            link.classList.add('active');
        }
    });
});