(() => {
    const section = document.querySelector('#como-funciona');
    if (!section || !window.requestAnimationFrame) return;

    const steps = [...section.querySelectorAll('.step')];
    if (steps.length !== 3) return;

    let active = -1;
    let scheduled = false;
    const update = () => {
        scheduled = false;
        const rect = section.getBoundingClientRect();
        const scrollable = Math.max(1, section.offsetHeight - window.innerHeight);
        const progress = Math.min(1, Math.max(0, -rect.top / scrollable));
        const index = Math.min(steps.length - 1, Math.floor(progress * steps.length));
        if (index === active) return;
        steps.forEach((step, i) => {
            step.classList.remove('is-active', 'is-animating');
            step.setAttribute('aria-hidden', i === index ? 'false' : 'true');
        });
        const current = steps[index];
        current.classList.add('is-active');
        if (active !== -1 || rect.top < window.innerHeight) current.classList.add('is-animating');
        active = index;
    };
    const schedule = () => {
        if (!scheduled) {
            scheduled = true;
            window.requestAnimationFrame(update);
        }
    };

    section.classList.add('steps-enhanced');
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
})();