import type {
	DirectionItem,
	FooterGroup,
	RecruitmentData,
	SiteLink,
} from '../types/content';

// 首屏数字雨彩蛋。修改后重新构建，点击狼眼处的 2 查看。
export const rainFlag = 'XHUCTF{w0lf_in_the_ra1n}';

export const navigationLinks: SiteLink[] = [
	{ href: '#top', label: '首页' },
	{ href: '#directions', label: '研究方向' },
	{ href: '#honor', label: '比赛成绩' },
	{ href: '#member', label: '现役成员' },
	{ href: '#retired', label: '退役成员' },
	{ href: '#lookfor', label: '加入我们' },
];

// 实验室方向
export const directions: DirectionItem[] = [
	{
		title: '网络安全',
		description: '在授权环境里测试网站安全，写测试报告，提出修复建议。',
	},
	{
		title: '内核安全',
		description: '从汇编语言学起，练习分析桌面端和移动端的二进制程序。',
	},
	{
		title: '网络与服务器',
		description: '学习网络协议，搭建和维护服务器，排查网络故障。',
	},
	{
		title: '网站开发',
		description: '研究浏览器的工作原理，动手写网页、做接口、搭建网站。',
	},
];

export const footerGroups: FooterGroup[] = [
	{
		title: '页面导航',
		links: [
			{ href: '#top', label: '返回顶部' },
			{ href: '#directions', label: '研究方向' },
			{ href: '#member', label: '现役成员' },
			{ href: '#retired', label: '退役成员' },
		],
	},
	{
		title: '友情链接',
		links: [
			{ href: 'https://github.com/covteam', label: 'GitHub', external: true },
			{
				href: 'https://ctftime.org/team/35801',
				label: 'CTFtime',
				external: true,
			},
			{
				href: 'https://ctftime.org/team/411206',
				label: 'CTFtime New',
				external: true,
			},
		],
	},
	{
		title: '其他资源',
		links: [{ href: 'mailto:contact@covteam.org', label: '联系我们' }],
	},
];

// 获得的奖项
export const achievements: string[] = [
	'2026 第三届网络安全防护治理赛项国内决赛 三等奖',
	'2026 第三届网络安全防护治理赛项西部赛区 二等奖',
	'2026 四川省大学生信息安全竞赛二等奖',
	'2026 四川省大学生信息安全竞赛三等奖',
	'2026 中国工业互联网安全大赛三等奖',
	'2026 第十届御网杯网络安全大赛一等奖',
	'2026 全国大学生信息安全竞赛重庆赛区三等奖',
	'2025 四川省大学生信息安全竞赛三等奖',
	'2024 全国大学生信息安全竞赛西南赛区二等奖',
	'2023 全国大学生信息安全竞赛全国三等奖',
	'2023 全国大学生信息安全竞赛西南赛区一等奖',
	'2022 全国大学生信息安全竞赛全国二等奖',
	'2021 四川省大学生信息安全竞赛三等奖',
	'2021 全国大学生信息安全竞赛全国三等奖',
	'2021 全国大学生信息安全竞赛西南赛区一等奖',
	'XCTF-SCTF 2019 第 24 名',
	'XCTF-WMCTF 2020 第 35 名',
	'2020 全国密码数学挑战赛国赛三等奖',
	'2020 四川省安洵杯信息安全大赛省二等奖',
	'2019 全国大学生信息安全竞赛西南赛区三等奖',
	'2019 四川省三叶草信息安全大赛省一等奖',
];

export const recruitment: RecruitmentData = {
	features: [
		'学习氛围浓厚，定期技术分享交流',
		'资源积淀丰富',
		'专人负责新人培养',
		'团队成员风趣幽默',
		'招新面向全校',
		'独立实验室',
		'环境整洁',
	],
	gains: [
		'自由分享的互联网精神',
		'解决问题的能力',
		'Web 常见漏洞攻击与防御',
		'安全研发技能',
		'汇编语言',
		'各平台二进制安全知识',
		'一群人的友谊',
	],
	hopes: [
		'积极向上，乐观开朗',
		'团结队友，善待同学',
		'热爱互联网，喜欢信息安全',
		'具备通过搜索引擎解决问题的能力',
		'可以随时访问 Google',
		'拥有独立的技术博客',
		'肯于钻研',
	],
	news: ['通常在每学期期中招新，具体时间以招新群通知为准。'],
};
