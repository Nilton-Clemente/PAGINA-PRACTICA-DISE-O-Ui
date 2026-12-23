(() => {
    const section = document.querySelector('#estados-humedad');
    if (!section || !window.matchMedia || !window.requestAnimationFrame) return;
    const states = [...section.querySelectorAll('.light-state')];
    if (states.length !== 3) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pinnedLayout = window.matchMedia('(min-width: 701px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)');
    const clamp = value => Math.max(0, Math.min(1, value));
    let scheduled = false;

    const update = () => {
        scheduled = false;
        section.classList.toggle('light-scroll', pinnedLayout.matches);
        const mobile = window.matchMedia('(max-width: 700px)').matches;
        const top = section.getBoundingClientRect().top;
        const progress = pinnedLayout.matches
            ? clamp(-top / Math.max(1, section.offsetHeight - window.innerHeight))
            : clamp((window.innerHeight * .85 - top) / (window.innerHeight * 1.05));
        states.forEach((state, index) => {
            const pot = state.querySelector('.state-pot');
            if (reducedMotion.matches) {
                pot.style.removeProperty('transform');
                state.style.removeProperty('--reveal');
                return;
            }
            const reveal = mobile
                ? clamp((window.innerHeight * .9 - state.getBoundingClientRect().top) / (window.innerHeight * .4))
                : clamp(progress * 3 - index);
            state.style.setProperty('--reveal', reveal);
            pot.style.transform = `translateY(calc(${110 * (1 - reveal)}% + ${20 * reveal}px))`;
        });
    };
    const schedule = () => {
        if (scheduled) return;
        scheduled = true;
        window.requestAnimationFrame(update);
    };
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    reducedMotion.addEventListener('change', schedule);
    update();
})();