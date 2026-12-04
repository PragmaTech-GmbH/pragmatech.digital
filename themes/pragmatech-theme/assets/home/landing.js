// Homepage: feedback engine drawing on the first screen, section rail and the feedback engine video.

// The Fast Feedback Engine: changes from developers and coding agents run through four checks.
// Good changes go to production, a failing change goes back to its author with the reason.
const createFlow = (canvas, reducedMotion) => {
    const context = canvas.getContext('2d');
    // All coordinates below are on a 1000 x 700 board that scales with the canvas.
    const boardWidth = 1000;
    const boardHeight = 700;
    const colors = {
        grid: '#1b2740', panel: '#0f172a', line: '#334155', muted: '#94a3b8', text: '#cbd5e1', white: '#f8fafc',
        blue: '#38bdf8', green: '#34d399', red: '#fb7185', greenPanel: '#0c2a24', redPanel: '#331827',
    };
    const mono = "'JetBrains Mono', monospace";
    const sans = "Inter, sans-serif";
    const checks = ['Local Verification', 'Tests', 'Regression', 'Standards'];
    // failsAt is the index of the check that finds the problem.
    const changes = [
        { label: 'feat: payment retry', agent: true },
        { label: 'feat: discount rules', agent: false, failsAt: 2, reason: 'regression found' },
        { label: 'feat: invoice export', agent: false },
        { label: 'feat: user import', agent: true, failsAt: 1, reason: 'test failed' },
        { label: 'feat: search filter', agent: true },
        { label: 'feat: file upload', agent: true, failsAt: 0, reason: 'local check failed' },
    ];
    const slot = 3.2;
    const travel = 1;
    const checkTime = 0.45;
    const source = [140, 295];

    // Logos. One-colour SVG logos are tinted, so that they show on the dark background.
    const logo = (file, tint, size) => {
        const image = new Image();
        const tinted = document.createElement('canvas');
        tinted.width = size * 3;
        tinted.height = size * 3;
        const picture = { canvas: tinted, size, ready: false };
        image.onload = () => {
            const brush = tinted.getContext('2d');
            brush.drawImage(image, 0, 0, tinted.width, tinted.height);
            if (tint) {
                brush.globalCompositeOperation = 'source-in';
                brush.fillStyle = tint;
                brush.fillRect(0, 0, tinted.width, tinted.height);
            }
            picture.ready = true;
        };
        image.src = file;
        return picture;
    };
    const drawLogo = (picture, x, y) => {
        if (picture.ready) context.drawImage(picture.canvas, x - picture.size / 2, y - picture.size / 2, picture.size, picture.size);
    };
    const agentLogos = [
        logo('/images/logos/claude.svg', '#d97757', 32),
        logo('/images/logos/openai.svg', '#f8fafc', 32),
        logo('/images/logos/copilot.svg', '#f8fafc', 32),
    ];
    const springLogo = logo('/generated/images/logos/spring.webp', null, 40);
    const engine = [500, 295];
    const production = [880, 295];

    const clamp = (value) => Math.max(0, Math.min(1, value));
    const ease = (value) => clamp(value) * clamp(value) * (3 - 2 * clamp(value));
    const at = (index) => changes[((index % changes.length) + changes.length) % changes.length];
    const curve = ([startX, startY], [controlX, controlY], [endX, endY], share) => {
        const rest = 1 - share;
        return [
            rest * rest * startX + 2 * rest * share * controlX + share * share * endX,
            rest * rest * startY + 2 * rest * share * controlY + share * share * endY,
        ];
    };
    const box = (x, y, width, height, fill, stroke, glow = 0, radius = 12) => {
        context.beginPath();
        context.roundRect(x - width / 2, y - height / 2, width, height, radius);
        context.fillStyle = fill;
        context.shadowColor = stroke;
        context.shadowBlur = glow;
        context.fill();
        context.shadowBlur = 0;
        context.strokeStyle = stroke;
        context.lineWidth = 2;
        context.stroke();
    };
    const text = (value, x, y, color, size = 20, font = sans, align = 'center', weight = 700) => {
        context.font = `${weight} ${size}px ${font}`;
        context.textAlign = align;
        context.textBaseline = 'middle';
        context.fillStyle = color;
        context.fillText(value, x, y);
    };
    const lane = (from, control, to, color) => {
        context.beginPath();
        context.moveTo(...from);
        context.quadraticCurveTo(...control, ...to);
        context.strokeStyle = color;
        context.lineWidth = 2.5;
        context.setLineDash([7, 9]);
        context.stroke();
        context.setLineDash([]);
    };
    // A change is a small tag. Round mark: developer. Square mark: coding agent.
    const tag = (change, x, y, color, alpha = 1) => {
        context.globalAlpha = alpha;
        context.font = `700 18px ${mono}`;
        const width = context.measureText(change.label).width + 52;
        box(x, y, width, 38, colors.panel, color, 14, 9);
        context.fillStyle = color;
        context.beginPath();
        if (change.agent) context.roundRect(x - width / 2 + 13, y - 7, 14, 14, 3);
        else context.arc(x - width / 2 + 20, y, 8, 0, Math.PI * 2);
        context.fill();
        text(change.label, x + 14, y + 1, colors.white, 18, mono);
        context.globalAlpha = 1;
    };
    // One box: the team and its agents deliver features together.
    const sourceCard = (alarm) => {
        const [x, y] = source;
        box(x, y, 230, 176, alarm ? colors.redPanel : colors.panel, alarm ? colors.red : colors.line, alarm ? 24 : 0, 14);
        text('Your team', x, y - 56, colors.white, 24);
        text('+ AI agents', x, y - 24, colors.white, 24);
        agentLogos.forEach((picture, index) => drawLogo(picture, x + (index - 1) * 52, y + 22));
        text(alarm ? 'fix needed' : 'new features', x, y + 64, alarm ? colors.red : colors.muted, 18, mono, 'center', 400);
    };
    // How long the engine needs for a change, and when its result is known.
    const verdictTime = (change) => travel + checkTime * (change.failsAt === undefined ? checks.length : change.failsAt + 1);

    const render = (time) => {
        const current = Math.floor(time / slot);
        const age = time - current * slot;
        const change = at(current);
        const verdict = verdictTime(change);
        const failed = change.failsAt !== undefined;
        const decided = age >= verdict;
        const accent = !decided ? colors.blue : failed ? colors.red : colors.green;

        context.clearRect(0, 0, boardWidth, boardHeight);
        context.fillStyle = colors.grid;
        for (let x = 16; x < boardWidth; x += 32) {
            for (let y = 16; y < boardHeight; y += 32) context.fillRect(x, y, 2.5, 2.5);
        }

        text('FAST FEEDBACK ENGINE', 36, 46, colors.white, 22, mono, 'left');
        context.fillStyle = colors.green;
        context.globalAlpha = 0.6 + 0.4 * Math.sin(time * 4);
        context.beginPath();
        context.arc(944, 46, 7, 0, Math.PI * 2);
        context.fill();
        context.globalAlpha = 1;
        text('live', 926, 47, colors.green, 18, mono, 'right');

        lane([255, 295], [300, 295], [340, 295], colors.line);
        lane([660, 295], [720, 295], [785, 295], colors.green);

        sourceCard(failed && decided);

        const shipped = !failed && age > verdict + 0.7;
        box(production[0], production[1], 190, 110, shipped ? colors.greenPanel : colors.panel, shipped ? colors.green : colors.line, shipped ? 28 : 0);
        text('Production', production[0], production[1] - 18, colors.white, 23);
        text(shipped ? '✓ safe to ship' : 'waiting', production[0], production[1] + 20, shipped ? colors.green : colors.muted, 18, mono, 'center', 400);

        // The engine with its four checks.
        [[222, 0.25, [26, 18]], [204, -0.4, [4, 12]]].forEach(([radius, speed, dash]) => {
            context.beginPath();
            context.arc(...engine, radius, 0, Math.PI * 2);
            context.strokeStyle = accent;
            context.globalAlpha = 0.45;
            context.lineWidth = 3;
            context.setLineDash(dash);
            context.lineDashOffset = -time * speed * 90;
            context.stroke();
        });
        context.setLineDash([]);
        context.lineDashOffset = 0;
        context.globalAlpha = 1;
        box(engine[0], engine[1], 320, 300, colors.panel, accent, 30, 18);
        text(age < travel ? 'next change' : change.label, engine[0], 177, colors.white, 20, mono);
        checks.forEach((name, index) => {
            const y = 230 + index * 56;
            const started = age >= travel + checkTime * index;
            const finished = age >= travel + checkTime * (index + 1);
            const skipped = failed && index > change.failsAt;
            const broken = failed && index === change.failsAt && finished;
            const passed = finished && !skipped && !broken;
            const running = started && !finished && !skipped;
            const color = broken ? colors.red : passed ? colors.green : running ? colors.blue : colors.line;
            box(engine[0], y, 280, 44, broken ? colors.redPanel : passed ? colors.greenPanel : colors.panel, color, running ? 16 : 0, 9);
            text(name, engine[0] - 122, y + 1, started && !skipped ? colors.white : colors.muted, 20, sans, 'left');
            if (running) {
                context.beginPath();
                context.arc(engine[0] + 112, y, 10, time * 9, time * 9 + 4);
                context.strokeStyle = colors.blue;
                context.lineWidth = 3;
                context.stroke();
            } else if (passed || broken) {
                text(passed ? '✓' : '✕', engine[0] + 112, y + 1, color, 24);
            }
        });

        // The stack that the engine is made for.
        drawLogo(springLogo, source[0] - 64, 421);
        text('Spring Boot', source[0] - 34, 422, colors.white, 24, sans, 'left');

        // The incoming feature, and the next one that waits.
        if (age < travel) {
            const [x, y] = curve([source[0], source[1]], [250, 130], [engine[0] - 130, 177], ease(age / travel));
            tag(change, x, y, colors.blue);
        }
        tag(at(current + 1), source[0], source[1] - 120, colors.line, 0.7);

        // The result of this feature.
        const since = age - verdict;
        if (since >= 0) {
            if (failed) {
                // The feature comes to rest below the box, so the box stays readable.
                const rest = [source[0], source[1] + 180];
                lane([engine[0] - 160, 340], [300, 500], rest, colors.red);
                const [x, y] = curve([engine[0] - 160, 340], [300, 500], rest, ease(since / 0.6));
                tag(change, x, y, colors.red);
            } else if (since < 0.8) {
                const share = ease(since / 0.7);
                tag(change, engine[0] + 160 + share * 220, engine[1], colors.green, 1 - clamp((since - 0.55) / 0.25));
            }
        }

        // Feedback log: the latest results, newest first.
        box(500, 624, 928, 124, colors.panel, colors.line, 0, 14);
        const newest = decided ? current : current - 1;
        [0, 1, 2].forEach((row) => {
            const entry = at(newest - row);
            const bad = entry.failsAt !== undefined;
            const y = 592 + row * 32;
            context.globalAlpha = 1 - row * 0.28;
            text(bad ? '✕' : '✓', 66, y, bad ? colors.red : colors.green, 20);
            text(entry.label, 92, y + 1, colors.white, 18, mono, 'left');
            const message = bad ? `${entry.reason}, sent back` : 'all checks passed, shipped';
            text(message, 940, y + 1, bad ? colors.red : colors.green, 18, mono, 'right', 400);
        });
        context.globalAlpha = 1;
    };

    const resize = () => {
        const ratio = window.devicePixelRatio || 1;
        const width = canvas.clientWidth;
        const height = canvas.clientHeight;
        if (!width) return;
        canvas.width = width * ratio;
        canvas.height = height * ratio;
        const scale = Math.min(width / boardWidth, height / boardHeight) * ratio;
        context.setTransform(scale, 0, 0, scale, (canvas.width - boardWidth * scale) / 2, (canvas.height - boardHeight * scale) / 2);
        // The still picture shows a change that was sent back.
        if (reducedMotion) render(slot + 2.9);
    };
    new ResizeObserver(resize).observe(canvas);
    resize();
    document.fonts.ready.then(resize);
    if (reducedMotion) return;
    let start = null;
    const loop = (now) => {
        if (canvas.clientWidth > 0 && canvas.getBoundingClientRect().bottom > 0) {
            start ??= now;
            // Start after one full round, so that the log already has entries.
            render((now - start) / 1000 + slot * changes.length);
        }
        requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
};

document.addEventListener('DOMContentLoaded', () => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.querySelectorAll('[data-loop]').forEach((canvas) => createFlow(canvas, reducedMotion));

    const spyLinks = document.querySelectorAll('[data-spy]');
    const spyObserver = new IntersectionObserver((entries) => {
        entries.filter((entry) => entry.isIntersecting).forEach((entry) => {
            spyLinks.forEach((link) => link.classList.toggle('is-active', link.dataset.spy === entry.target.id));
        });
    }, { rootMargin: '-40% 0px -60% 0px' });
    spyLinks.forEach((link) => spyObserver.observe(document.getElementById(link.dataset.spy)));

    const video = document.querySelector('[data-scroll-video]');
    if (video && !reducedMotion) {
        new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) video.play().catch(() => {});
            else video.pause();
        }, { threshold: 0.4 }).observe(video);
    }
});
