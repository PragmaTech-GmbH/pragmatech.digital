const readCodeWithoutLineNumbers = (codeFigure) => {
    const codeClone = codeFigure.querySelector('pre code').cloneNode(true);
    codeClone.querySelectorAll('.ln').forEach((lineNumber) => lineNumber.remove());
    return codeClone.textContent;
};

const setupCopyButtons = () => {
    document.querySelectorAll('.blog-code__copy').forEach((copyButton) => {
        copyButton.addEventListener('click', async () => {
            try {
                await navigator.clipboard.writeText(readCodeWithoutLineNumbers(copyButton.closest('.blog-code')));
                copyButton.textContent = 'Copied';
            } catch (error) {
                copyButton.textContent = 'Copy failed';
            }
            setTimeout(() => { copyButton.textContent = 'Copy'; }, 2000);
        });
    });
};

const setupShowFullButtons = () => {
    document.querySelectorAll('.blog-code__more').forEach((moreButton) => {
        const codeFigure = moreButton.closest('.blog-code');
        moreButton.addEventListener('click', () => {
            const isFolded = codeFigure.classList.toggle('blog-code--collapsed');
            moreButton.setAttribute('aria-expanded', String(!isFolded));
            moreButton.firstChild.textContent = isFolded
                ? moreButton.dataset.labelCollapsed
                : moreButton.dataset.labelExpanded;
        });
    });
};

// Copies the Markdown copy of the post (full text and all code) for pasting into a coding agent.
// The clipboard item gets a promise, so Safari still sees the click as the trigger while the fetch runs.
const fetchMarkdown = async (markdownUrl) => {
    const response = await fetch(markdownUrl);
    if (!response.ok) {
        throw new Error(`Markdown request failed: ${response.status}`);
    }
    return response.text();
};

const copyMarkdown = async (markdownUrl) => {
    const markdownPromise = fetchMarkdown(markdownUrl);
    if (window.ClipboardItem && navigator.clipboard.write) {
        const textBlobPromise = markdownPromise.then((markdown) => new Blob([markdown], { type: 'text/plain' }));
        await navigator.clipboard.write([new ClipboardItem({ 'text/plain': textBlobPromise })]);
    } else {
        await navigator.clipboard.writeText(await markdownPromise);
    }
};

const setupCopyForAgentButton = () => {
    const agentButton = document.querySelector('.blog-copy-agent');
    if (!agentButton) {
        return;
    }
    const buttonLabel = agentButton.querySelector('.blog-copy-agent__label');
    const defaultLabel = buttonLabel.textContent;
    agentButton.addEventListener('click', async () => {
        try {
            await copyMarkdown(agentButton.dataset.markdownUrl);
            buttonLabel.textContent = 'Copied';
        } catch (error) {
            buttonLabel.textContent = 'Copy failed';
        }
        setTimeout(() => { buttonLabel.textContent = defaultLabel; }, 2000);
    });
};

document.addEventListener('DOMContentLoaded', () => {
    setupCopyButtons();
    setupShowFullButtons();
    setupCopyForAgentButton();
});
