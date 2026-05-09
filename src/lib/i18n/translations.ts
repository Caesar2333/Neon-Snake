export const translations = {
  en: {
    hero: {
      badge: "Modern Snake Arcade",
      title: "Cyber Snake",
      subtitle:
        "A fast arcade board with crisp controls, glowing food, and a local best score tuned for desktop and touch play.",
      startPlaying: "Start Playing",
      howToPlay: "How to play",
    },
    features: {
      fastRounds: {
        title: "Fast rounds",
        desc: "Start instantly, pause cleanly, and restart without losing rhythm.",
      },
      localHighScore: {
        title: "Local high score",
        desc: "Your best score persists safely in browser storage.",
      },
      mobileFriendly: {
        title: "Mobile friendly",
        desc: "Large touch controls plus swipe support keep the board playable.",
      },
      smoothMotion: {
        title: "Smooth motion",
        desc: "Score pops, food appears with snap, and reduced motion is respected.",
      },
    },
    howToPlay: {
      badge: "How it works",
      title: "Simple rules, tight timing.",
      subtitle: "Classic Snake rules with responsive controls and clear game states.",
      steps: [
        { title: "Steer", desc: "Use Arrow keys, WASD, swipe, or the mobile direction pad." },
        { title: "Eat", desc: "Reach glowing food to grow the snake and add ten points." },
        { title: "Survive", desc: "Avoid walls and your own body. Direct reversal is blocked." },
        { title: "Climb", desc: "Pick a faster difficulty and push the local high score." },
      ],
    },
    game: {
      arcadeBoard: "Arcade Board",
      boardSize: "18 x 18",
      score: "Score",
      best: "Best",
      mode: "Mode",
      start: "Start",
      pause: "Pause",
      resume: "Resume",
      restart: "Restart",
      gameOver: "Game Over",
      scoreBest: "Score {{score}} · Best {{highScore}}",
      playAgain: "Play again",
      difficulty: { easy: "Easy", normal: "Normal", hard: "Hard" },
    },
    controls: {
      moveUp: "Move up",
      moveDown: "Move down",
      moveLeft: "Move left",
      moveRight: "Move right",
    },
  },
  zh: {
    hero: {
      badge: "现代贪吃蛇街机",
      title: "赛博贪吃蛇",
      subtitle: "快速街机面板，精准控制，发光食物，本地最高分，专为桌面和触屏优化。",
      startPlaying: "开始游戏",
      howToPlay: "玩法说明",
    },
    features: {
      fastRounds: {
        title: "快速对局",
        desc: "即时开始，流畅暂停，随时重开，节奏不中断。",
      },
      localHighScore: {
        title: "本地最高分",
        desc: "最高分安全保存在浏览器存储中。",
      },
      mobileFriendly: {
        title: "移动友好",
        desc: "大尺寸触控按钮配合滑动手势，手机上也同样畅玩。",
      },
      smoothMotion: {
        title: "流畅动效",
        desc: "得分弹跳、食物出现干净利落，支持减弱动效模式。",
      },
    },
    howToPlay: {
      badge: "玩法介绍",
      title: "规则简单，时机要紧。",
      subtitle: "经典贪吃蛇规则，响应灵敏，状态清晰。",
      steps: [
        { title: "转向", desc: "使用方向键、WASD、滑动手势或移动方向面板。" },
        { title: "进食", desc: "吃到发光食物，蛇身增长，加十分。" },
        { title: "生存", desc: "避开墙壁和自身身体，不能直接掉头。" },
        { title: "攀登", desc: "选择更高难度，挑战本地最高分。" },
      ],
    },
    game: {
      arcadeBoard: "街机面板",
      boardSize: "18 x 18",
      score: "得分",
      best: "最高",
      mode: "模式",
      start: "开始",
      pause: "暂停",
      resume: "继续",
      restart: "重新开始",
      gameOver: "游戏结束",
      scoreBest: "得分 {{score}} · 最高 {{highScore}}",
      playAgain: "再来一局",
      difficulty: { easy: "简单", normal: "普通", hard: "困难" },
    },
    controls: {
      moveUp: "向上移动",
      moveDown: "向下移动",
      moveLeft: "向左移动",
      moveRight: "向右移动",
    },
  },
} as const;

export type Locale = keyof typeof translations;
