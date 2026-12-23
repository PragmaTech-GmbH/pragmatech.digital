document.addEventListener('DOMContentLoaded', () => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    document.querySelectorAll('[data-cycle]').forEach(cycle => {
        const svg = cycle.querySelector('svg');
        const control = cycle.querySelector('[data-control]');
        let paused = motion.matches;
        let visible = false;

        function sync() {
            if (visible && !paused) svg.unpauseAnimations();
            else svg.pauseAnimations();
            if (control) control.textContent = paused ? 'Play' : 'Pause';
        }

        control?.classList.remove('hidden');
        control?.addEventListener('click', () => {
            paused = !paused;
            sync();
        });
        motion.addEventListener('change', () => {
            paused = motion.matches;
            sync();
        });
        new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            sync();
        }).observe(cycle);
        sync();
    });
});
