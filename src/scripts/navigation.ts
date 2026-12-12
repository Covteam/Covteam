const header = document.querySelector<HTMLElement>('[data-site-nav]');
const toggle = document.querySelector<HTMLButtonElement>('[data-nav-toggle]');
const menu = document.querySelector<HTMLElement>('#site-menu');

if (header && toggle && menu) {
	const mobile = window.matchMedia('(max-width: 767px)');
	const label = toggle.querySelector<HTMLElement>('[data-nav-label]');
	const setOpen = (open: boolean) => {
		toggle.setAttribute('aria-expanded', String(open));
		if (label) label.textContent = open ? '收起' : '菜单';
		menu.hidden = mobile.matches && !open;
	};
	const syncLayout = () => {
		toggle.hidden = !mobile.matches;
		setOpen(false);
	};
	syncLayout();
	mobile.addEventListener('change', syncLayout);
	toggle.addEventListener('click', () => setOpen(menu.hidden));
	menu.addEventListener('click', (event) => {
		if ((event.target as Element).closest('a')) setOpen(false);
	});
	header.addEventListener('keydown', (event) => {
		if (event.key === 'Escape' && mobile.matches && !menu.hidden) {
			setOpen(false);
			toggle.focus();
		}
	});
	const closeOutside = (event: Event) => {
		if (
			mobile.matches &&
			!menu.hidden &&
			!header.contains(event.target as Node)
		)
			setOpen(false);
	};
	document.addEventListener('pointerdown', closeOutside);
	document.addEventListener('focusin', closeOutside);

	const links = Array.from(
		menu.querySelectorAll<HTMLAnchorElement>('a[href^="#"]'),
	);
	const sections = links
		.map((link) => document.getElementById(link.hash.slice(1)))
		.filter((section): section is HTMLElement => !!section);
	let currentId = '';
	const markCurrent = () => {
		// 最后的招新区可能不足一屏，滚动到底部时仍应选中它。
		const bottom =
			window.scrollY + window.innerHeight >=
			document.documentElement.scrollHeight - 2;
		const top = header.offsetHeight + 70;
		const current = bottom
			? sections.at(-1)
			: sections
					.filter((section) => section.getBoundingClientRect().top <= top)
					.at(-1);
		if (!current || current.id === currentId) return;
		currentId = current.id;
		for (const link of links) {
			if (link.hash === `#${currentId}`)
				link.setAttribute('aria-current', 'location');
			else link.removeAttribute('aria-current');
		}
	};
	const measureHeader = () => {
		document.documentElement.style.setProperty(
			'--nav-height',
			`${header.offsetHeight}px`,
		);
		markCurrent();
	};
	measureHeader();
	new ResizeObserver(measureHeader).observe(header);
	new ResizeObserver(markCurrent).observe(document.body);
	let scheduled = false;
	window.addEventListener(
		'scroll',
		() => {
			if (scheduled) return;
			scheduled = true;
			requestAnimationFrame(() => {
				markCurrent();
				scheduled = false;
			});
		},
		{ passive: true },
	);
}
