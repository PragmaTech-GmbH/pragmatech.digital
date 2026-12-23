document.addEventListener('DOMContentLoaded', () => {
    const demo = document.querySelector('[data-hero-demo]');
    const previews = [...demo.querySelectorAll('[data-preview]')];
    const switcher = demo.querySelector('[data-switcher]');
    const pause = switcher.querySelector('[data-pause]');
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let paused = motion.matches;

    const ci = demo.querySelector('[data-preview="ci"]');
    const duration = ci.querySelector('#ci-wait');
    function updateBuildTime() {
        const wait = duration.valueAsNumber;
        // Both paths include two minutes to code and two to fix the regression.
        const total = wait + 4;
        const saved = wait - 1;
        ci.style.setProperty('--ci-wait', `${wait}fr`);
        ci.style.setProperty('--ci-gain', `${saved}fr`);
        ci.style.setProperty('--ci-finish', `${500 / total}%`);
        duration.setAttribute('aria-valuetext', `${wait} min`);
        ci.querySelector('[data-ci-wait]').textContent = `${wait} min`;
        ci.querySelector('[data-ci-duration]').textContent = wait;
        ci.querySelector('[data-ci-total]').textContent = `${total} min`;
        ci.querySelector('[data-ci-gain]').textContent = saved
            ? `Bug fixed ${saved} minute${saved === 1 ? '' : 's'} earlier`
            : 'Both paths take five minutes';
    }
    duration.addEventListener('input', updateBuildTime);
    updateBuildTime();

    function updateMotion() {
        demo.toggleAttribute('data-playing', !paused);
        pause.textContent = paused ? 'Play' : 'Pause';
    }

    function selectPreview() {
        const requested = new URLSearchParams(location.search).get('hero');
        const selected = previews.find(item => item.dataset.preview === requested) ?? previews[0];
        previews.forEach(item => item.hidden = item !== selected);
        switcher.querySelectorAll('a').forEach(link => {
            const active = new URL(link.href).searchParams.get('hero') === selected.dataset.preview;
            link.setAttribute('aria-current', active ? 'page' : 'false');
        });
        pause.hidden = selected.dataset.preview === 'original';
    }

    switcher.addEventListener('click', event => {
        const link = event.target.closest('a');
        if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        const url = new URL(location.href);
        url.searchParams.set('hero', new URL(link.href).searchParams.get('hero'));
        history.pushState(null, '', url);
        selectPreview();
    });
    pause.addEventListener('click', () => {
        paused = !paused;
        updateMotion();
    });
    motion.addEventListener('change', () => {
        paused = motion.matches;
        updateMotion();
    });
    window.addEventListener('popstate', selectPreview);
    selectPreview();
    updateMotion();
    switcher.hidden = false;
});
