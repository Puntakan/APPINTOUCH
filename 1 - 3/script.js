document.addEventListener('DOMContentLoaded', () => {
	const list = document.querySelector('.recipe-list');
	if (!list) return;

	list.style.overflowX = 'auto';
	list.style.scrollBehavior = 'smooth';

	list.addEventListener('wheel', (e) => {
		if (e.shiftKey) return;
		if (list.scrollWidth <= list.clientWidth) return;
		e.preventDefault();
		list.scrollBy({ left: e.deltaY, top: 0 });
	}, { passive: false });

	if (list.dataset.duplicate === 'true') {
		const dupCount = parseInt(list.dataset.dupCount || '1', 10);
		if (dupCount > 0) {
			const originals = Array.from(list.children);
			for (let i = 0; i < dupCount; i++) {
				originals.forEach(li => {
					const clone = li.cloneNode(true);
					clone.classList.add('is-duplicate');
					list.appendChild(clone);
				});
			}
		}
	}
});
