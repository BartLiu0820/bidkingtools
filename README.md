# 竞拍之王 - 仓库估价辅助工具

基于线索与大数据模拟的拍卖决策辅助系统，帮助玩家在「竞拍之王」游戏中估算神秘仓库的价值区间并给出出价建议。

---

## 项目简介

「竞拍之王」是一款多人竞拍游戏：玩家针对神秘仓库出价，价高者得。仓库内含多种物品，每轮竞拍前会揭晓新线索（公开线索、角色技能线索、道具线索）。

本项目是一个**维克托（角色）视角的辅助工具**，核心功能：
- 根据仓库类型与线索，估算最高价 / 最低价 / 概率分布
- 支持按品质（紫 / 金 / 红）统计物品数量、格数、平均价值
- 可添加已知物品，计算更精确的估值区间
- 提供建议出价，降低竞拍失败风险

---

## 文件结构

```
竞拍之王/
├── valuation.html              # 主估价页面（Tailwind CSS）
├── auction_tool.html           # 维克托视角专用估价工具（原生 CSS）
├── simple_server.js            # 本地 HTTP 服务器（Node.js）
├── extract_data.js             # 从游戏数据提取并生成 JSON 数据库
├── item_db_compact.js          # 精简后的物品数据库（JS 格式）
├── game_data.json              # 提取后的游戏数据
├── items_extracted.json        # 提取后的物品数据
├── scenes_extracted.json       # 提取后的场景/仓库数据
│
├── baseinfo.md                 # 游戏规则与玩法说明
├── task.md                     # 工具设计需求文档
├── BidMap_Database.md          # 仓库/场景数据库（125 个场景）
├── Item_Database.md            # 物品数据库（1157 个物品）
├── Hero_Database.md            # 人物/角色技能数据库
│
├── scripts/
│   ├── auction_tool.template.html  # 工具页面模板
│   ├── build_tool.py               # 构建脚本
│   └── test_sim.js                 # 模拟测试脚本
│
├── StreamingAssets/            # 游戏原始数据文件（Base64 编码）
├── Hero_HeadIcons/             # 角色头像资源
└── Icons_Collection/           # 图标资源
```

---

## 快速开始

### 1. 启动本地服务器

```bash
node simple_server.js
```

默认监听 `http://localhost:8080/`，自动打开 `valuation.html`。

### 2. 打开工具页面

浏览器访问：
- `http://localhost:8080/valuation.html` —— 通用估价系统
- `http://localhost:8080/auction_tool.html` —— 维克托专用估价工具

### 3. 使用步骤

1. **选择仓库类型**：选择大类与子仓库（必填）
2. **填入基础线索**：
   - 维克托技能显示的紫、金、红物品数量之和（必填）
   - 预估格数、预估物品数量（选填）
3. **补充品质详情**（选填，可展开）：
   - 某品质物品数量、占用格数、平均格数、平均价值
4. **添加已知物品**（选填，可展开）：
   - 选择品质 → 选择具体物品 → 填入占用格数
5. 点击**估值**，查看价格分布与建议出价

---

## 数据来源

工具数据来源于游戏客户端原始文件（`StreamingAssets/Tables/`）：

| 文件 | 说明 |
|------|------|
| `Item.txt` | 物品属性（品质、价值、标签） |
| `BidMap.txt` | 仓库/场景配置（格数、价格分布、物品标签分布） |
| `Hero.txt` | 角色与技能数据 |

使用 `extract_data.js` 解码 Base64 并导出为 Markdown / JSON：

```bash
node extract_data.js
```

---

## 游戏规则摘要

- **四轮出价**：第四轮最高价者得，若某轮最高出价 > 其余玩家出价 × 2，则直接拍得
- **成败判定**：藏品价值 > 出价 = 成功；反之失败
- **线索来源**：公开线索 + 角色技能线索（如维克托）+ 特殊道具线索
- **仓库类型**：不同类型仓库仅包含特定标签物品，详见 `BidMap_Database.md` 中的【物品标签分布】
- **物品范围**：仓库物品取自 `Item_Database.md` 中的 `[101]~[110]` 类型（家居日用、医疗用品、时尚潮流、武器装备等 10 大类）

> 历史命名说明：文档中的"橙色"品质等同"金色"。

---

## 技术栈

- **前端**：HTML5 + Vanilla JavaScript + Tailwind CSS（`valuation.html`）
- **后端**：Node.js 原生 `http` 模块（静态文件服务）
- **数据提取**：Node.js 脚本（Base64 解码 + TSV 解析）
- **浏览器支持**：Chrome / Edge / Firefox 现代版本

---

## 相关文档

- [游戏规则](baseinfo.md)
- [需求设计](task.md)
- [仓库数据库](BidMap_Database.md)
- [物品数据库](Item_Database.md)
- [人物数据库](Hero_Database.md)
