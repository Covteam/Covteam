export interface DirectionItem {
	title: string;
	description: string;
}

export interface SiteLink {
	href: string;
	label: string;
	external?: boolean;
}

export interface FooterGroup {
	title: string;
	links: SiteLink[];
}

export interface RecruitmentData {
	features: string[];
	gains: string[];
	hopes: string[];
	news: string[];
}

export interface Member {
	name: string;
	/** 入学年份，例如 2025。未提供时填 null。 */
	grade: number | null;
	role: string;
	/** src/assets/avatars/ 下的文件名，例如 'Spiral.jpg'；留空使用默认头像 */
	image?: string;
	link?: string;
	bio: string;
}
