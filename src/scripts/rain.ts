// 先把每列 0 和 1 排成渐淡的短条，播放时只移动缓存，不逐帧排字。
function createStreams(width: number, ratio: number, digits: string) {
	let seed = 2005;
	const random = () => {
		seed = (seed * 16807) % 2147483647;
		return seed / 2147483647;
	};
	const streams = [];
	let cursor = 0;
	const spacing = width < 700 ? 14 : 17;

	for (let x = -spacing; x < width; x += spacing) {
		const depth = random();
		const step = Math.round(11 + depth * 8.5);
		const count = Math.round(7 + random() * 15);
		const strip = document.createElement('canvas');
		strip.width = Math.ceil(step * ratio);
		strip.height = Math.ceil(step * count * ratio);
		const ink = strip.getContext('2d');
		if (!ink) continue;
		ink.scale(ratio, ratio);
		ink.font = step * 1.22 + 'px "Jersey 10", monospace';
		ink.textAlign = 'center';
		ink.textBaseline = 'middle';
		const white = random() < 0.17;
		const color = random() < 0.5 ? '#1e73e0' : '#398cf8';
		for (let n = 0; n < count; n++) {
			const intensity = (n + 1) / count;
			ink.fillStyle = white || n === count - 1 ? '#fff' : color;
			ink.globalAlpha = (0.36 + depth * 0.58) * intensity ** 1.15;
			ink.fillText(
				digits[cursor++ % digits.length],
				step * 0.5,
				(n + 0.52) * step,
			);
		}
		const length = count * step;
		const period = length + 40 + random() * 200;
		streams.push({
			strip,
			x,
			length,
			period,
			speed: 25 + depth * 38 + random() * 20,
			offset: random() * period,
		});
	}
	return streams;
}

function startRain(
	ctx: CanvasRenderingContext2D,
	control: HTMLButtonElement,
	digits: string,
) {
	const { canvas } = ctx;

	const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
	let paused = reduce.matches;
	let visible = false;
	let elapsed = 0;
	let previous = 0;
	let frame = 0;
	let ratio = 1;
	let streams: ReturnType<typeof createStreams> = [];

	function draw() {
		ctx.clearRect(0, 0, canvas.width, canvas.height);
		for (const { strip, x, length, speed, period, offset } of streams) {
			const start = ((offset + elapsed * speed) % period) - length;
			for (let y = start; y < canvas.height / ratio; y += period) {
				ctx.drawImage(strip, Math.round(x * ratio), Math.round(y * ratio));
			}
		}
	}
	function resize() {
		const { width, height } = canvas.getBoundingClientRect();
		ratio = Math.min(2, window.devicePixelRatio || 1);
		canvas.width = Math.round(width * ratio);
		canvas.height = Math.round(height * ratio);
		streams = createStreams(width, ratio, digits);
		draw();
	}
	function tick(time: number) {
		if (time - previous >= 1000 / 30 - 1) {
			elapsed += Math.min(100, time - previous) / 1000;
			previous = time;
			draw();
		}
		frame = requestAnimationFrame(tick);
	}
	function sync() {
		cancelAnimationFrame(frame);
		control.setAttribute('aria-label', paused ? '播放数字雨' : '暂停数字雨');
		control.classList.toggle('paused', paused);
		if (!paused && visible && !document.hidden) {
			previous = performance.now();
			frame = requestAnimationFrame(tick);
		}
	}
	control.hidden = false;
	control.addEventListener('click', () => {
		paused = !paused;
		sync();
	});
	reduce.addEventListener('change', () => {
		paused = reduce.matches;
		sync();
	});
	document.addEventListener('visibilitychange', sync);
	new ResizeObserver(resize).observe(canvas);
	new IntersectionObserver(([entry]) => {
		visible = entry.isIntersecting;
		sync();
	}).observe(canvas);
}

function enableDiscovery(wolf: HTMLElement, digits: string) {
	const trigger = wolf.querySelector<HTMLButtonElement>('.odd-bit');
	const message = wolf.querySelector<HTMLOutputElement>('output');
	if (!trigger || !message) return;
	const toggle = (show: boolean) => {
		if (show && !message.value) {
			// 狼形会循环填充，按原始字节数读取第一份完整消息。
			const bytes = new Uint8Array(Number(message.dataset.bytes));
			for (let i = 0; i < bytes.length; i++) {
				bytes[i] = parseInt(digits.slice(i * 8, i * 8 + 8), 2);
			}
			message.value = new TextDecoder().decode(bytes);
		}
		message.hidden = !show;
		trigger.setAttribute('aria-expanded', String(show));
	};
	trigger.hidden = false;
	trigger.addEventListener('click', () => toggle(message.hidden));
	document.addEventListener('keydown', (event) => {
		if (event.key === 'Escape' && !message.hidden) toggle(false);
	});
	document.addEventListener('pointerdown', (event) => {
		if (!message.hidden && !wolf.contains(event.target as Node)) toggle(false);
	});
}

const wolf = document.querySelector<HTMLElement>('.rain-wolf');
const digits = wolf?.querySelector('pre')?.textContent?.replace(/\s/g, '');
if (wolf && digits) {
	enableDiscovery(wolf, digits);
	// 落下的字符和狼形共用一段消息。等字体就绪后再绘制缓存，加载失败则用等宽字体。
	document.fonts
		.load('22px "Jersey 10"', '01')
		.catch(() => [])
		.then((faces) => {
			if (faces.length) wolf.classList.add('has-pixels');
			const ctx = document
				.querySelector<HTMLCanvasElement>('.rain')
				?.getContext('2d');
			const control =
				document.querySelector<HTMLButtonElement>('.rain-control');
			if (ctx && control) startRain(ctx, control, digits);
		});
}
