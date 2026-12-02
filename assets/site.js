const track = document.querySelector('.showcase-track');

if (track) {
    const controls = document.querySelector('.gallery-controls');
    const previous = controls.querySelector('[data-prev]');
    const next = controls.querySelector('[data-next]');
    const cards = [...track.querySelectorAll('.showcase-card')];
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    function refreshControls() {
        previous.disabled = track.scrollLeft < 2;
        next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
    }

    function move(direction) {
        const step = cards[1].offsetLeft - cards[0].offsetLeft;
        track.scrollBy({ left: direction * step, behavior: reducedMotion.matches ? 'instant' : 'smooth' });
    }

    controls.hidden = false;
    previous.addEventListener('click', () => move(-1));
    next.addEventListener('click', () => move(1));
    track.addEventListener('scroll', refreshControls, { passive: true });
    window.addEventListener('resize', refreshControls);
    refreshControls();

    const dialog = document.querySelector('.gallery-dialog');
    if (typeof dialog.showModal === 'function') {
        const preview = dialog.querySelector('.preview-image');
        const close = dialog.querySelector('.close-preview');
        let opener;

        dialog.hidden = false;
        track.addEventListener('click', event => {
            const link = event.target.closest('[data-preview]');
            if (!link || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            opener = link;
            preview.src = link.href;
            preview.alt = link.querySelector('img').alt;
            dialog.showModal();
            close.focus();
        });

        close.addEventListener('click', () => dialog.close());
        dialog.addEventListener('click', event => {
            if (event.target !== dialog) return;
            const bounds = dialog.getBoundingClientRect();
            if (event.clientX < bounds.left || event.clientX > bounds.right ||
                event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
        });
        dialog.addEventListener('close', () => opener?.focus());
    }
}
