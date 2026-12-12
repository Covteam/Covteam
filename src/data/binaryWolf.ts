import sharp from 'sharp';
import logo from '../assets/brand/Covteam_logo.svg?raw';

// 构建时把队标中的白狼按等宽字符的宽高比采样。以二进制消息循环填满轮廓。
export async function binaryWolf(flag: string) {
	if (!flag.trim()) throw new Error('src/data/site.ts 中的 rainFlag 不能为空');
	const bytes = new TextEncoder().encode(flag);
	const columns = 78;
	const rows = 46;
	const mask = await sharp(new TextEncoder().encode(logo))
		.resize(columns, rows, { fit: 'fill' })
		.flatten({ background: '#000' })
		.greyscale()
		.raw()
		.toBuffer();
	const bits = Array.from(bytes, (byte) =>
		byte.toString(2).padStart(8, '0'),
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
	if (cursor < bits.length) {
		throw new Error(
			`src/data/site.ts 中的 rainFlag 占 ${bytes.length} 字节，当前狼形最多容纳 ${Math.floor(cursor / 8)} 个 UTF-8 字节`,
		);
	}
	return { columns, rows, text: lines.join('\n'), byteLength: bytes.length };
}
