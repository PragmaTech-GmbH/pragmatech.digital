document.addEventListener('DOMContentLoaded', () => {
    const card = document.querySelector('[data-scorecard]');
    const dialog = card.querySelector('dialog');
    const form = dialog.querySelector('[data-questions]');
    const questions = [...form.querySelectorAll('fieldset')];
    const back = form.querySelector('[data-back]');
    const results = dialog.querySelector('[data-results]');
    const rows = [...results.querySelectorAll('[data-next-step]')];
    let current = 0;
    let furthest = -1;

    function track(step) {
        window._paq?.push(['trackEvent', 'CourseV2', 'Scorecard', step]);
    }

    const impression = new IntersectionObserver(([entry], observer) => {
        if (!entry.isIntersecting) return;
        track('view');
        observer.disconnect();
    });
    impression.observe(card.querySelector('[data-start]'));

    function showQuestion(index) {
        current = index;
        results.hidden = true;
        form.hidden = false;
        questions.forEach((question, i) => {
            question.disabled = question.hidden = i !== index;
        });
        back.disabled = index === 0;
        form.querySelector('[data-next]').textContent = index === questions.length - 1 ? 'See my score' : 'Next →';
        questions[index].querySelector('legend').focus();
        if (index > furthest) {
            furthest = index;
            track(`question-${index + 1}`);
        }
    }

    function showResults() {
        const scores = questions.map(question => Number(question.querySelector(':checked').value));
        const total = scores.reduce((sum, score) => sum + score, 0);
        results.querySelector('[data-score]').textContent = `${total}/${scores.length * 2}`;
        rows.forEach((row, i) => {
            row.querySelector('progress').value = scores[i];
            row.querySelector('strong').textContent = `${scores[i]}/2`;
        });
        const lowest = Math.min(...scores);
        const focus = rows[scores.indexOf(lowest)];
        results.querySelector('[data-focus]').textContent = lowest === 2
            ? 'Compare notes with your team'
            : `Where to start: ${focus.querySelector('span').textContent}`;
        results.querySelector('[data-advice]').textContent = lowest === 2
            ? 'Ask a teammate to take the assessment independently. Discuss any differences using your last release as an example.'
            : focus.dataset.nextStep;
        form.hidden = true;
        results.hidden = false;
        results.querySelector('h3').focus();
        track('results');
    }

    card.querySelector('[data-start]').addEventListener('click', () => {
        dialog.showModal();
        track(furthest === -1 ? 'start' : 'reopen');
        if (results.hidden) showQuestion(current);
    });
    dialog.addEventListener('close', () => {
        if (results.hidden) track(`close-question-${current + 1}`);
    });
    back.addEventListener('click', () => showQuestion(current - 1));
    form.addEventListener('submit', event => {
        event.preventDefault();
        if (current === questions.length - 1) showResults();
        else showQuestion(current + 1);
    });
    results.querySelector('[data-restart]').addEventListener('click', () => {
        track('retake');
        furthest = -1;
        form.reset();
        showQuestion(0);
    });
    card.hidden = false;
});
