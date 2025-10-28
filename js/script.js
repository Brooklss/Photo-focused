const nav = document.querySelector('.site-nav');
const toggle = document.querySelector('.nav-toggle');

if (nav && toggle) {
	toggle.addEventListener('click', () => {
		const isOpen = nav.classList.toggle('open');
		toggle.setAttribute('aria-expanded', String(isOpen));
	});

	nav.addEventListener('click', (event) => {
		if (event.target instanceof HTMLAnchorElement) {
			nav.classList.remove('open');
			toggle.setAttribute('aria-expanded', 'false');
		}
	});
}

const searchInput = document.querySelector('#menu-search');
const menuCards = document.querySelectorAll('.menu-card');
const menuCategories = document.querySelectorAll('.menu-category');
const emptyState = document.querySelector('.menu-empty');

if (searchInput) {
	const filterMenu = () => {
		const query = searchInput.value.trim().toLowerCase();
		const terms = query.split(/\s+/).filter(Boolean);
		let visibleCards = 0;

		// Filter menu cards by search keywords.
		menuCards.forEach((card) => {
			const description = card.querySelector('p')?.textContent ?? '';
			const haystack = [card.dataset.name, card.dataset.category, card.dataset.tags, description]
				.filter(Boolean)
				.join(' ')
				.toLowerCase();
			const matches = terms.length === 0 || terms.every((term) => haystack.includes(term));
			card.hidden = !matches;
			if (matches) {
				visibleCards += 1;
			}
		});

		menuCategories.forEach((category) => {
			const hasVisibleCards = category.querySelector('.menu-card:not([hidden])') !== null;
			category.classList.toggle('is-hidden', !hasVisibleCards);
		});

		if (emptyState) {
			emptyState.hidden = visibleCards !== 0;
		}
	};

	searchInput.addEventListener('input', filterMenu);
	searchInput.addEventListener('search', filterMenu);
	filterMenu();
}
