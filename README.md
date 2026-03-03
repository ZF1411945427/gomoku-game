# 五子棋游戏 (Gomoku Game)

一个基于原生 JavaScript 和 HTML5 Canvas 开发的前端五子棋游戏。

## 功能特性

- 双人对弈模式（黑棋 vs 白棋）
- 15×15 标准棋盘
- 自动胜负判定（横、竖、斜四方向）
- 平局检测（棋盘填满无胜负）
- 重新开始功能

## 技术栈

- HTML5 Canvas - 棋盘绘制
- 原生 JavaScript (ES6+) - 游戏逻辑
- CSS3 - 界面样式
- 模块化架构 - 代码分离（board.js / game.js / main.js）

## 项目结构

```
gomoku-game/
├── index.html          # 主页面
├── package.json        # 项目配置
├── src/
│   ├── main.js         # 应用入口，UI 交互
│   ├── game.js         # 游戏核心逻辑
│   ├── board.js        # 棋盘绘制与管理
│   └── style.css       # 样式文件
└── README.md           # 项目说明
```

## 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建项目
npm run build

# 类型检查
npm run typecheck
```

## 游戏规则

1. 黑棋先行，双方轮流落子
2. 在棋盘空白处点击落子
3. 任意方向连成五子即获胜
4. 棋盘填满无胜负则为平局
5. 点击「重新开始」按钮可重置游戏

## 浏览器支持

- Chrome / Edge / Firefox / Safari 等现代浏览器
- 支持移动端浏览器

## 许可证

MIT License
