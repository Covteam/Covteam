// 兼容“2026 赛事 一等奖”和“XCTF-SCTF 2019 第 24 名”两种历史写法。
export function parseAchievement(text: string) {
	const year = text.match(/\b20\d{2}\b/)?.[0] ?? '';
	const event = text.replace(year, '').trim();
	const result =
		event.match(/\s+(\S+奖)$/)?.[1] ??
		event.match(/(?:全国|省)?[一二三]等奖$|第\s*\d+\s*名$/)?.[0] ??
		'';
	return {
		year,
		name: event.slice(0, event.length - result.length).trim(),
		result,
	};
}
