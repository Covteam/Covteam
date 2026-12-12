import sharp from 'sharp';
import logo from '../assets/brand/Covteam_logo.svg?raw';

// 构建时把队标中的白狼按等宽字符的宽高比采样。以二进制消息循环填满轮廓。
export async function binaryWolf() {
	const columns = 78;
	const rows = 46;
	const mask = await sharp(new TextEncoder().encode(logo))
		.resize(columns, rows, { fit: 'fill' })
		.flatten({ background: '#000' })
		.greyscale()
		.raw()
		.toBuffer();
	const bits = Array.from('XHUCTF{w0lf_in_the_ra1n}', (char) =>
		char.charCodeAt(0).toString(2).padStart(8, '0'),
	).join('');
	let cursor = 0;
	const lines = Array.from({ length: rows }, (_, y) => {
		let line = '';
		for (let x = 0; x < columns; x++) {
			const i = y * columns + x;
			// 眼睛的位置留给那颗不合群的数字。
			const eye =
				x >= 0.54 * columns &&
				x < 0.67 * columns &&
				y >= 0.29 * rows &&
				y < 0.36 * rows;
			if (mask[i] < 110 || eye) line += ' ';
			else line += bits[cursor++ % bits.length];
		}
		return line;
	});
	if (cursor < bits.length) throw new Error('狼形区域容不下完整彩蛋');
	return { columns, rows, text: lines.join('\n') };
}
