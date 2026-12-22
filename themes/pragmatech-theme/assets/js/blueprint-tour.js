document.addEventListener('DOMContentLoaded', () => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const tour = document.querySelector('#blueprint');
    const stage = tour.querySelector('.blueprint__stage');
    const controls = stage.querySelector('.blueprint__switch');
    const buttons = [...controls.querySelectorAll('button')];
    const views = [...stage.querySelectorAll('[data-view]')];
    const links = [...stage.querySelectorAll('a[href^="#layer-"]')];
    const steps = [...tour.querySelectorAll('[data-step]')];
    const drawing = stage.querySelector('[data-drawing]');
    const guides = stage.querySelector('[data-guides]');
    const kit = stage.querySelector('[data-kit]');
    const tools = kit.querySelector('[data-tools]');
    const flow = stage.querySelector('[data-flow]');
    const parts = [...drawing.querySelectorAll('[data-engine-part]')].map(node => ({
        node,
        index: Number(node.dataset.enginePart),
        open: node.transform.baseVal.getItem(0).matrix.f,
        closed: Number(node.dataset.closed),
        leader: node.querySelector('[data-leader]')
    }));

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

    const clamp = n => Math.max(0, Math.min(1, n));
    let frame;
    let selected = 0;
    let previousStep;

    const observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
            stage.setAttribute('data-visible', '');
            observer.disconnect();
        }
    }, { threshold: 0.4 });
    observer.observe(stage);
    controls.hidden = false;
    buttons.forEach((button, index) => {
        button.addEventListener('click', () => {
            selected = index;
            buttons.forEach(item => item.setAttribute('aria-pressed', item === button));
            schedule();
        });
    });

    function draw() {
        frame = null;
        const bounds = tour.getBoundingClientRect();
        if (!motion.matches && (bounds.bottom < 0 || bounds.top > innerHeight)) return;

        // On phones the text scrolls through the space below the pinned illustration.
        const stacked = getComputedStyle(stage.parentElement).display !== 'grid';
        const focus = (innerHeight + (stacked ? stage.offsetHeight : 0)) / 2;
        const centers = steps.map(step => {
            const rect = step.getBoundingClientRect();
            return rect.top + rect.height / 2;
        });
        const last = centers.length - 1;
        const next = centers.findIndex(y => y > focus);
        const position = next < 0 ? last : next === 0 ? 0 :
            next - (centers[next] - focus) / (centers[next] - centers[next - 1]);

        const current = Math.round(position);
        const reveal = current >= parts.length;
        controls.style.visibility = reveal ? 'hidden' : '';
        views.forEach((view, i) => {
            view.hidden = i !== (reveal ? 0 : selected);
        });
        if (current !== previousStep) {
            previousStep = current;
            links.forEach(link => {
                if (link.hash === `#layer-${current + 1}`) link.setAttribute('aria-current', 'step');
                else link.removeAttribute('aria-current');
            });
            steps.forEach((step, i) => step.toggleAttribute('data-active', i === current));
        }
        if (views[0].hidden) return;

        // The drawing folds into the Kit, then opens as the team's assembled engine.
        const fold = motion.matches ? Number(current === last - 1) : clamp(1.2 - Math.abs(position - (last - 1)) * 1.5);
        const entry = clamp((innerHeight - bounds.top) / (innerHeight * 0.75));
        const spread = motion.matches ? Number(!reveal) : entry * clamp((last - 1 - position) * 1.5);
        drawing.style.transform = `scale(${1 - fold * 0.6}, ${1 - fold * 0.9}) rotate(${fold * -6}deg)`;
        drawing.style.opacity = clamp(1 - fold * 1.5);
        kit.style.opacity = clamp(fold * 2 - 0.6);
        tools.setAttribute('transform', `translate(0 ${70 * (1 - fold)})`);
        flow.style.opacity = motion.matches ? Number(current === last) : clamp((position - last + 0.5) * 2);
        guides.style.opacity = spread * 0.8;
        parts.forEach(({ node, index, open, closed, leader }) => {
            const emphasis = Number(index === current);
            const y = closed + spread * (open - closed);
            node.setAttribute('transform', `translate(${motion.matches ? 100 : 100 + 10 * emphasis} ${y})`);
            node.style.setProperty('--ink', 1 - spread * (1 - emphasis) * 0.85);
            node.style.opacity = 1 - spread * (1 - emphasis) * 0.6;
            leader.style.opacity = spread;
        });
    }

    function schedule() {
        if (!frame) frame = requestAnimationFrame(draw);
    }

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    motion.addEventListener('change', schedule);
    schedule();
});
