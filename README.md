# 西华大学Covteam战队主页

站点地址由 `astro.config.mjs` 管理，当前基路径为 `/`。

当前方案为「晴空数雨」。首页重构见 [规格与验收范围](docs/home-redesign-spec.md) 和 [更新记录](docs/CHANGELOG.md)。

## 团队介绍

西华大学网络安全兴趣小组（Covteam）成立于 2005 年。以西华大学在校本科生、研究生为主力，依托于西华大学网络安全实验室，实验室主要负责网络和安全方向的研究，是培养我校在网络安全领域全面发展的人才的摇篮。

网络安全兴趣小组成员，涵盖四个年级各个学院。学习氛围浓厚，资源积淀丰富，独立实验室，空间大，高年级同学负责新人培养、团队管理、参与比赛、校内安全知识普及等事务。

网络安全兴趣小组大致分为四个方向：网络安全、内核安全、网络与服务器、网站开发。

### 网络安全

通过掌握的网络安全知识，模拟黑客攻击对企业进行渗透测试并撰写测试报告，提供漏洞解决方案。

### 内核安全

主要是逆向方面，学习汇编语言、Windows、Linux、Android、iOS 逆向知识。

### 网络与服务器

熟悉掌握计算机网络各层重要协议以及服务器相关知识。

### 网站开发

熟悉现代浏览器，如：Chrome、Firefox、Safari 等。制作一些专业性强的网站，比如说动态网页、ASP、PHP、JSP 网页。

## 技术栈

- Astro
- TypeScript

## 项目结构

当前项目的主要目录如下：

```text
/
├── public/
│   ├── favicon.ico
│   └── img/                        # 原样发布的图片（狼标、历史素材）
├── src/
│   ├── assets/                     # 由 Astro 构建时压缩的图片
│   │   ├── avatars/                # 成员头像（构建为 WebP）
│   │   └── brand/                  # 队标与网站图标源图
│   ├── components/
│   │   ├── SiteNav.astro           # 页面导航
│   │   └── team/
│   │       ├── AchievementsSection.astro
│   │       ├── DirectionsSection.astro
│   │       ├── HeroSection.astro
│   │       ├── MembersSection.astro
│   │       ├── RecruitmentSection.astro
│   │       ├── SectionHeading.astro
│   │       ├── MoreButton.astro
│   │       └── FooterSection.astro
│   ├── data/
│   │   ├── binaryWolf.ts           # 构建时将队标转换为数字
│   │   ├── covteam.ts              # 数据统一导出入口
│   │   ├── members.ts              # 现役与退役成员
│   │   ├── records.ts              # 解析已有的年份、赛事和名次
│   │   └── site.ts                 # 数字雨彩蛋、导航、方向、奖项与招新
│   ├── layouts/
│   │   └── Layout.astro            # 全局页面布局
│   ├── pages/
│       └── index.astro             # 首页入口，负责组装各区块
│   ├── scripts/                    # 数字雨、页内导航与列表交互
│   ├── styles/
│   │   ├── team.css                # 通用排版与组件样式
│   │   └── campus.css              # 晴空数雨
│   └── types/
│       └── content.ts              # 内容数据模型
├── astro.config.mjs
├── package.json
├── pnpm-lock.yaml
└── README.md
```

## 页面组织说明

- `src/pages/index.astro`
  负责引入数据与页面组件，是首页的装配层。
- `src/data/site.ts` 与 `src/data/members.ts`
  分别维护站点内容和成员资料，由 `src/data/covteam.ts` 统一导出。
- `src/components/team/`
  存放首页各个内容区块组件，便于拆分维护。
- `src/assets/avatars/`
  存放成员头像。构建时由 `astro:assets` + sharp 裁剪为 56px（含 2x）WebP，原图不会进入产物。
- `public/img/`
  存放无需处理、原样发布的图片素材，页面通过 `/img/...` 路径直接引用。

## 日间与夜间模式

首次访问使用日间模式。导航栏右侧的月亮按钮切到夜间，太阳按钮切回日间。偏好保存在当前浏览器的 `covteam:theme` 中。存储不可用时，切换在当前页面有效。夜间配色在 `src/styles/campus.css` 中维护。

## 数字雨

要换首屏彩蛋，修改 [src/data/site.ts](src/data/site.ts) 中的 `rainFlag`，保存后运行 `pnpm build`。点击狼眼处的数字 2 可查看新内容。支持中文，当前队标可容纳 94 个 UTF-8 字节。这个值可以从网页的二进制数字中读出，适合放公开彩蛋。

首屏用 Jersey 10 显示英文队名。构建时由 `src/data/binaryWolf.ts` 读取队标，将白色轮廓排成等宽的 0 和 1。二进制内容也是彩蛋的来源。替换队标后需检查轮廓和图中数字的位置。

浏览器中的 `src/scripts/rain.ts` 复用这些数字，缓存各列后在 Canvas 中移动。用户可以暂停播放，系统设置为减少动态效果时以静态画面打开。主要内容和链接由 Astro 直接输出。

## 本地开发

先安装依赖：

```bash
pnpm install
```

启动开发环境：

```bash
pnpm dev
```

默认会在本地启动开发服务器，你可以在浏览器中查看页面效果。

## 常用命令

```bash
pnpm dev
pnpm build
pnpm preview
pnpm check
pnpm format:check
pnpm astro -- --help
```

各命令用途：

- `pnpm dev`：启动本地开发服务器
- `pnpm build`：构建生产版本到 `dist/`
- `pnpm preview`：本地预览构建产物
- `pnpm check`：检查 Astro 组件与 TypeScript 类型
- `pnpm format:check`：检查代码格式
- `pnpm astro -- --help`：查看 Astro CLI 帮助

## 维护建议

- 成员的 `grade` 填入学年份（如 `2025`），未知填 `null`。`bio` 只写简介，留空时不占行。方向填 `role`，配色在 `src/styles/team.css` 的 `.member-role` 下维护。
- 比赛记录在 `src/data/site.ts` 的 `achievements` 中维护，每条按 `年份 赛事名称 奖项或名次` 填写，如 `2023 四川省大学生信息安全技术大赛 二等奖`。使用空格分隔字段，赛区、组别或奖项不同的成绩分行填写。页面默认选中最新年份。
- 新增成员时把头像放入 `src/assets/avatars/`，并在 `src/data/members.ts` 的 `image` 字段填写文件名（如 `'Spiral.jpg'`，留空使用默认头像；文件名写错会导致构建失败）；奖项、方向与招新信息修改 `src/data/site.ts`
- 调整首页结构时，优先在 `src/components/team/` 中拆分和维护
- 如果后续要清理图片资源，建议统一 `public/img/` 中的命名风格

## 本地视觉优化与跨平台环境

2026 年 10 月版本的规格与验收记录保留在 `docs/taste-redesign-spec.md` 和 `docs/taste-redesign-validation.md`。

macOS（zsh，先启用 fnm 环境）与 Windows（PowerShell，先执行
`fnm env --use-on-cd --shell powershell | Out-String | Invoke-Expression`）
均使用以下命令。macOS 可以执行 `eval "$(fnm env --use-on-cd --shell zsh)"`。

```text
fnm install 22
fnm use 22
npm install --global pnpm@10.33.2
pnpm install --frozen-lockfile
pnpm dev
```

构建与检查：`pnpm check`、`pnpm build`、`pnpm format:check`。
页面路径为 `/`，请使用终端打印的完整地址。
当前项目无需 Python 运行环境；使用 Python 维护工具时通过 conda 或 uv 管理。

修改应保留在本地功能分支。未经维护者明确允许，不得 push 到 remote；
后续获得授权后再通过 PR 合并到 main。
