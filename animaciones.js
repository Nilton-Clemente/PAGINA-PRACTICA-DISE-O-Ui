(() => {
    const section = document.querySelector('#caracteristicas');
    const surface = document.querySelector('#como-funciona');
    if (!section || !surface || !('IntersectionObserver' in window)) return;

    const cards = [...section.querySelectorAll('.grid .card')];
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reducedMotion.matches || cards.some(card => typeof card.animate !== 'function')) return;

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;

            const card = entry.target;
            observer.unobserve(card);
            // The top of the following section is the visual surface of emergence.
            const distance = Math.max(0, surface.getBoundingClientRect().top - card.getBoundingClientRect().top);
            const delay = window.matchMedia('(max-width: 700px)').matches ? 0 : cards.indexOf(card) * 130;
            const animation = card.animate([
                { transform: `translateY(${distance}px)`, opacity: 0 },
                { transform: 'translateY(-10px)', opacity: 1, offset: 0.78 },
                { transform: 'translateY(3px)', opacity: 1, offset: 0.9 },
                { transform: 'translateY(0)', opacity: 1 }
            ], { duration: 900, delay, easing: 'ease-out', fill: 'both' });
            animation.onfinish = () => {
                card.classList.remove('reveal-pending');
                animation.cancel();
            };
        });
    }, { threshold: 0.1 });

    cards.forEach(card => {
        card.classList.add('reveal-pending');
        observer.observe(card);
    });

    reducedMotion.addEventListener('change', event => {
        if (!event.matches) return;
        observer.disconnect();
        cards.forEach(card => {
            card.getAnimations().forEach(animation => animation.cancel());
            card.classList.remove('reveal-pending');
        });
    });
})();