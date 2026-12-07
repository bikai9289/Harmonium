# playharmonium.com 词量复盘与策略调整（2026-12-07）

> 口径：Google Ads 关键字规划师，印度地区，数据截止 `2026-10`；KD 为哥飞版印度口径；流量底盘为 SimilarWeb 截止 `2026-10`。

## 1. 关键词词量与处置表

| 关键词 | 月搜索（印度 12 月均值） | 最新一月（2026-10） | 判断 | 处置 |
| --- | ---: | ---: | --- | --- |
| `web harmonium` | 90,500 | 33,100 | 12 个月均值被 2026-03 高点（450,000）拉高，实际在回落 | 首页继续打，按月盯住是否继续跌 |
| `harmonium notes` | 2,400 | 2,400 | 平稳，KD 40.5 中等 | `/harmonium-notes` 做主页面，`/notes` 301 过去 |
| `sargam notes` | 1,300 | 1,600 | 平稳 | 笔记类第二战场 |
| `hanuman chalisa harmonium notes` | 260 | 260 | 稳中有涨（+15%） | 歌曲页里优先做 |
| `tum hi ho harmonium notes` | 170 | 140 | 平稳 | 歌曲页里优先做 |
| `channa mereya harmonium notes` | 40 | 30 | 平稳 | 不当流量来源，维持即可 |
| `kesariya harmonium notes` | 20 | 30 | 平稳 | 不当流量来源，维持即可 |
| `kabira harmonium notes` | 10 | 10 | 下降（-40%） | 不当流量来源，维持即可 |

## 2. 核心结论与两处纠偏

整站技术无短板（首页体检 99/100），**真正瓶颈是域名权重/外链，不是页面结构**。本轮官方数据修正了两项此前判断：

1. **`web harmonium` 并非仍在上涨，而是已过峰回落**
   - 原本基线仅 300~480/月，2026-03 爆发到 450,000/月，此后连跌 7 个月至 2026-10 的 33,100/月。
   - 这解释了 `web-harmonium.com`、`web-harmonium.app` 等 7~8 个月新域能快速站住的原因——这是一个 2026-03 才形成的新盘面。
   - 最新一月 33,100 仍是全站最大机会（约为 `harmonium notes` 的 13 倍），值得继续打，但需按月复查曲线；若连续 2~3 个月跌破 10,000，则整体重心转向 `harmonium notes` + `sargam notes`（合计 3,700/月，波动小、基本盘稳）。
2. **歌曲页优化范围从 27 页收缩到 2 页**
   - 仅 `hanuman chalisa harmonium notes`（260/月）与 `tum hi ho harmonium notes`（170/月）有实际搜索量；`channa mereya`（40）、`kesariya`（20）、`kabira`（10）基本无量。
   - 仅重点维护 `/songs/hanuman-chalisa` 与 `/songs/tum-hi-ho`，其余歌曲页作为内容资产维持即可，不再投入批量优化精力。

## 3. 竞争与流量底盘依据

- **`harmonium notes` 难度（哥飞版 KD，印度）**：`40.5`（中等），进前十约需 40~85 个引用域（中值 55）。第 1 名 `notationsworld.com` 为 DR 21 内页，第 5 名 `web-harmonium.app` 为 DR 18、注册 7 个月、月流量 5.4 万；前十中 YouTube（2 席）、Scribd、Pinterest 占 4 席，可争席位约 6 个。
- **站内结构**：四个工具页（`online` / `virtual` / `laptop` / `keyboard`）TDK 已区分，不动；原 `/notes` 与 `/harmonium-notes` 及两篇同族博客的内部竞争问题已在 2026-12-03/04 上线修复。
- **流量底盘（SimilarWeb，截止 2026-10）**：月访问 1,482（较 9 月 515 增长 +187.8%）、DR 0.2、域龄 0.7 年（2026-03-29 注册）；来源分布为直接访问 39.1%、自然搜索 36.3%、引荐 10.7%；地区分布为印度 64.5%、巴基斯坦 35.5%；整站 11 词有排名（前 3 位 1 个），估算自然搜索流量 41/月。

## 4. 优先级执行清单与当前落地状态

1. **合并 notes 族，确立 `/harmonium-notes` 为主页面** — ✅ 已代码落地并部署
   - `/notes`、`/en/notes` 301 重定向至 `/harmonium-notes`，`sitemap.ts` 移除 `/notes`，内链统一指向 `/harmonium-notes`。
   - 两篇同族博客（`harmonium-keyboard-notes-for-beginners.mdx` 与 `sargam-notes-on-web-harmonium-complete-guide.mdx`）已按不同意图拆分并链回 `/harmonium-notes`。
2. **首页继续打 `web harmonium`，按月盯曲线** — 🔄 持续监控
   - 每月复查规划师/GSC 数据，作为“正在缩小的机会”而非“上升期机会”管理。
3. **歌曲页聚焦 `/songs/hanuman-chalisa` 与 `/songs/tum-hi-ho`** — ✅ 已代码落地并部署
   - 统一 Title 为 `{song.title} Harmonium Notes (Sargam) | Play Harmonium`，配备 PDF 谱与学习模块并链回 `/songs`。
   - 其余 25 首维持现状，不再继续扩做。
4. **外链建设（唯一核心瓶颈）** — ⏳ 待执行
   - 目标：20 个引用域起步，40~85 个稳进前十。
   - 优先推 `/harmonium-notes` 和首页 `/`，来源优先印度音乐教学站、乐器博客、工具收录站。
5. **变现方向（暂不定方案）** — 📌 备忘
   - 广告单价偏低（`harmonium notes` 顶部出价 $0.66、`web harmonium` $0.38，受众以印度/巴基斯坦为主），后续优先调研 PDF 谱子、教学课、乐器导购方向。
