const themeToggle = document.querySelector<HTMLButtonElement>('.theme-toggle');

if (themeToggle) {
	const root = document.documentElement;
	const color = document.querySelector<HTMLMetaElement>(
		'meta[name="theme-color"]',
	);
	const key = 'covteam:theme';
	const applyTheme = (theme: 'light' | 'dark') => {
		root.dataset.theme = theme;
		const label = theme === 'dark' ? '切换到日间模式' : '切换到夜间模式';
		themeToggle.setAttribute('aria-label', label);
		themeToggle.title = label;
		if (color)
			color.content = getComputedStyle(root)
				.getPropertyValue('--page-bg')
				.trim();
	};

	applyTheme(root.dataset.theme === 'dark' ? 'dark' : 'light');
	themeToggle.hidden = false;
	themeToggle.addEventListener('click', () => {
		const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
		applyTheme(next);
		try {
			localStorage.setItem(key, next);
		} catch {
			// 即使浏览器限制存储，本页仍可切换。
		}
	});
	window.addEventListener('storage', (event) => {
		if (event.key === key || event.key === null)
			applyTheme(event.newValue === 'dark' ? 'dark' : 'light');
	});
}
