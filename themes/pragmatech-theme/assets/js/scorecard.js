document.addEventListener('DOMContentLoaded', () => {
    const { layers, verdicts } = JSON.parse(document.querySelector('#scorecard-data').textContent);
    const questions = layers.flatMap(layer => layer.questions);
    const quiz = document.querySelector('[data-quiz]');
    const key = 'ffe-scorecard-v1';
    const options = [0, 1, 2, 'u'];
    const track = step => window._paq?.push(['trackEvent', 'CourseV2', 'Scorecard', step]);
    let answers = [];
    try {
        const saved = JSON.parse(sessionStorage.getItem(key));
        if (Array.isArray(saved) && saved.length <= questions.length && saved.every(v => options.includes(v))) {
            answers = saved;
        }
    } catch {
        // Missing or inaccessible tab storage is handled on completion.
    }

    if (quiz) {
        const buttons = [...quiz.querySelectorAll('[data-answer]')];
        const heading = quiz.querySelector('[data-question]');
        const back = quiz.querySelector('[data-back]');
        if (answers.length === questions.length) answers = [];
        let current = answers.length;
        let furthest = current - 1;
        function showQuestion() {
            const question = questions[current];
            const layer = Math.floor(current / 2);
            quiz.querySelector('[data-progress]').textContent = `Question ${current + 1} of ${questions.length}`;
            quiz.querySelector('progress').value = current;
            quiz.querySelectorAll('[data-layer]').forEach((row, i) => {
                row.setAttribute('aria-current', i === layer ? 'step' : 'false');
                row.lastElementChild.textContent = `${Math.min(2, Math.max(0, current - i * 2))}/2`;
            });
            quiz.querySelector('[data-topic]').textContent = `${layers[layer].title} · ${question.label}`;
            heading.textContent = question.question;
            buttons.forEach((button, i) => {
                button.lastElementChild.textContent = question.answers[i] ?? 'Not sure';
                button.setAttribute('aria-pressed', answers[current] === options[i]);
            });
            back.disabled = !current;
            if (current > furthest) {
                furthest = current;
                track(`question-${current + 1}`);
            }
        }
        function navigate(index) {
            current = index;
            showQuestion();
            heading.focus({ preventScroll: true });
            if (heading.getBoundingClientRect().top < 0) heading.scrollIntoView({ block: 'center' });
        }
        back.addEventListener('click', () => navigate(current - 1));
        buttons.forEach((button, i) => button.addEventListener('click', () => {
            answers[current] = options[i];
            try {
                sessionStorage.setItem(key, JSON.stringify(answers.slice(0, current + 1)));
            } catch {
                document.querySelector('[data-error]').textContent = 'Enable tab storage to continue. Your answers stay in this tab.';
                return;
            }
            if (current + 1 < questions.length) navigate(current + 1);
            else window.location.assign(quiz.dataset.resultUrl);
        }));
        track(current ? 'reopen' : 'start');
        showQuestion();
        window.addEventListener('pagehide', () => {
            if (answers.length < questions.length) track(`close-question-${current + 1}`);
        });
        return;
    }

    if (answers.length !== questions.length) {
        document.querySelector('[data-empty]').hidden = false;
        return;
    }
    const report = document.querySelector('[data-report]');
    const sum = values => values.reduce((total, value) => total + (value === 'u' ? 0 : value), 0);
    const checks = [...report.querySelectorAll('[data-check]')];
    const editor = report.querySelector('[data-editor]');
    const edit = report.querySelector('[data-edit]');
    const choices = [...editor.querySelectorAll('[data-choice]')];
    const levels = {
        0: ['Missing', 'bg-red-700 text-white', '#ef4444'],
        1: ['Partial', 'bg-amber-400 text-slate-950', '#fbbf24'],
        2: ['Strong', 'bg-emerald-400 text-slate-950', '#34d399'],
        u: ['Not sure', 'bg-slate-300 text-slate-950', '#94a3b8'],
    };
    let selected;

    function selectCheck(index) {
        selected = index;
        const question = questions[index];
        const value = answers[index];
        checks.forEach((cell, i) => cell.setAttribute('aria-pressed', i === index));
        report.querySelector('[data-selected]').textContent = `${layers[Math.floor(index / 2)].title}: ${question.label}`;
        report.querySelector('[data-response]').textContent = question.answers[value] ?? 'Not sure';
        report.querySelector('[data-target-label]').textContent = value === 2 ? 'Keep it strong' : 'Aim for';
        report.querySelector('[data-target]').textContent = value === 2
            ? 'Revisit this check as your codebase and team grow.'
            : question.answers[2];
        editor.hidden = true;
        edit.hidden = false;
    }

    function renderReport() {
        const produce = sum(answers.slice(0, 6));
        const verify = sum(answers.slice(6));
        const [title, summary] = verdicts[`${Number(verify > 6)}${Number(produce > 6)}`];
        report.querySelector('[data-score]').textContent = produce + verify;
        report.querySelector('[data-verdict]').textContent = title;
        const unsure = answers.filter(v => v === 'u').length;
        report.querySelector('[data-summary]').textContent = (sum(answers) === 24
            ? 'You reported strong practices across all six layers. Compare answers with a teammate to check for blind spots.'
            : summary) + (unsure ? ` “Not sure” answers (${unsure}) count as zero until confirmed.` : '');
        report.querySelectorAll('[data-axis]').forEach((axis, i) => {
            axis.textContent = `${[produce, verify][i]}/12`;
        });
        const quadrant = (produce > 6 ? 0 : 2) + Number(verify > 6);
        report.querySelectorAll('[data-quadrant]').forEach((cell, i) => cell.setAttribute('aria-current', i === quadrant));
        const position = score => score > 6 ? 52 + (score - 6) * 7 : 6 + score * 40 / 6;
        const dot = report.querySelector('[data-dot]');
        dot.style.left = `${position(verify)}%`;
        dot.style.top = `${100 - position(produce)}%`;
        const segments = report.querySelectorAll('[data-segment]');
        checks.forEach((cell, i) => {
            const [label, colors, stroke] = levels[answers[i]];
            cell.classList.remove(...Object.values(levels).flatMap(level => level[1].split(' ')));
            cell.classList.add(...colors.split(' '));
            cell.querySelector('span').textContent = label;
            segments[i].setAttribute('stroke', stroke);
        });
        const totals = report.querySelectorAll('[data-subtotal]');
        const ranked = layers.map((layer, i) => {
            const values = answers.slice(i * 2, i * 2 + 2);
            totals[i].textContent = `${sum(values)} of 4`;
            // Unknown answers score zero but rank between missing and partial coverage.
            const ranks = values.map(v => v === 'u' ? 0.5 : v);
            return { ...layer, index: i, values, rank: sum(ranks), weakest: ranks[0] <= ranks[1] ? 0 : 1 };
        }).sort((a, b) => a.rank - b.rank || a.priority - b.priority);
        report.querySelector('[data-priority]').textContent = sum(answers) === 24 ? 'All six layers are strong' : 'Your first bottleneck';
        showLayers(ranked);
        selectCheck(selected ?? (sum(answers) === 24 ? 0 : ranked[0].index * 2 + ranked[0].weakest));
    }
    function showLayers(items) {
        const grid = report.querySelector('[data-layers]');
        grid.replaceChildren();
        for (const layer of items) {
            const card = document.querySelector('#layer-card').content.cloneNode(true);
            const score = sum(layer.values);
            card.querySelector('h3 span').textContent = layer.title;
            card.querySelector('h3 span:last-child').textContent = `${score}/4`;
            card.querySelector('progress').value = score;
            card.querySelector('[data-why]').textContent = layer.why;
            const prefix = layer.values[layer.weakest] === 'u' ? 'Confirm this with your team first. If there is a gap: ' : '';
            card.querySelector('[data-step]').textContent = score === 4
                ? 'Keep this practice in place. Check it again when you onboard a new teammate or agent.'
                : prefix + layer.questions[layer.weakest].step;
            layer.questions.forEach((question, i) => {
                const row = document.createElement('p');
                row.className = 'mt-3';
                row.textContent = `${question.label}: ${question.answers[layer.values[i]] ?? 'Not sure'}`;
                card.querySelector('details').append(row);
            });
            grid.append(card);
        }
    }
    checks.forEach((cell, i) => cell.addEventListener('click', () => selectCheck(i)));
    edit.addEventListener('click', () => {
        const question = questions[selected];
        editor.querySelector('[data-prompt]').textContent = question.question;
        choices.forEach((button, i) => {
            button.textContent = question.answers[i] ?? 'Not sure';
            button.setAttribute('aria-pressed', answers[selected] === options[i]);
        });
        edit.hidden = true;
        editor.hidden = false;
        choices[options.indexOf(answers[selected])].focus();
    });
    editor.querySelector('[data-cancel]').addEventListener('click', () => {
        selectCheck(selected);
        edit.focus();
    });
    choices.forEach((button, i) => button.addEventListener('click', () => {
        answers[selected] = options[i];
        sessionStorage.setItem(key, JSON.stringify(answers));
        renderReport();
        checks[selected].focus();
        track('answer-edited');
    }));
    renderReport();
    report.hidden = false;
    track('results');
    report.querySelector('[data-book]').addEventListener('click', () => track('booking-click'));
    report.querySelector('[data-unlock]').addEventListener('submit', event => {
        event.preventDefault();
        const form = event.currentTarget;
        form.reset();
        form.hidden = true;
        report.querySelector('[data-plan]').inert = false;
        report.querySelector('[data-full]').hidden = false;
        report.querySelector('[data-heading]').focus();
        track('report-preview');
    }, { once: true });
    report.querySelector('[data-print]').addEventListener('click', () => {
        report.querySelectorAll('details').forEach(item => item.open = true);
        window.print();
    });
    report.querySelector('[data-restart]').addEventListener('click', () => {
        sessionStorage.removeItem(key);
        track('retake');
    });
});
