# 贪吃蛇 (Snake Game)

纯前端 TypeScript 贪吃蛇游戏，使用 Vite 构建。

## 功能

- 键盘方向键 / WASD 操控蛇的移动方向
- 移动端触摸滑动操控
- 吃食物加速，难度递增
- 分数系统：每吃一个食物 +10 分
- 最高分自动保存到浏览器 localStorage
- 撞墙或撞到自己则游戏结束
- 空格键暂停 / 继续
- 游戏结束后按 R 键重新开始
- 支持点击覆盖层开始 / 继续 / 重开

## 技术栈

| 技术 | 用途 |
|------|------|
| Vite 7 | 构建工具 |
| TypeScript 5 | 类型安全 |
| Canvas API | 游戏渲染 |
| localStorage | 最高分持久化 |

## 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build
```

然后在浏览器中打开 `http://localhost:5173`。

## 项目结构

```
snake/
├── src/
│   ├── main.ts              # 入口：创建组件、绑定事件
│   ├── game/
│   │   ├── Game.ts          # 游戏控制器（状态机、tick 调度）
│   │   ├── Snake.ts         # 蛇逻辑：移动、生长、碰撞检测
│   │   ├── Food.ts          # 食物逻辑：随机生成位置
│   │   ├── SpeedManager.ts  # 速度计算：随吃到的食物数量递增
│   │   ├── GameState.ts     # 类型定义（Coord, Direction, GameState）
│   │   └── GameConfig.ts    # 配置常量（网格大小、初始速度等）
│   ├── input/
│   │   └── InputController.ts  # 键盘 + 触摸输入统一抽象
│   ├── ui/
│   │   ├── Board.ts           # Canvas 渲染器
│   │   └── UI.ts              # DOM 覆盖层、分数显示
│   ├── styles/
│   │   └── main.css           # 全局样式
│   └── vite-env.d.ts
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## 架构说明

- **Game.ts** 是核心协调器，管理 `IDLE → PLAYING → PAUSED → GAME_OVER` 状态机
- **GameLoop** 使用 `setTimeout` 递归调度而非 `requestAnimationFrame`，因为蛇是离散网格游戏，tick 间隔随速度动态变化
- **方向输入**通过 `nextDirection` 队列处理，防止同一 tick 内快速按键导致 180° 自杀
- **渲染**使用 Canvas 而非 DOM 网格，20×20 = 400 个格子一次绘制完成，无 DOM 重排
