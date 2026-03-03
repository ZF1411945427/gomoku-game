/**
 * 主入口文件 - 初始化游戏和绑定事件
 */
import { Board } from './board.js';
import { Game } from './game.js';

/**
 * 游戏应用类 - 管理UI和游戏实例
 */
class GomokuApp {
  // 构造函数 - 初始化应用
  constructor() {
    // 获取DOM元素
    this.canvas = document.getElementById('game-board');
    this.currentPlayerDisplay = document.getElementById('current-player');
    this.restartBtn = document.getElementById('restart-btn');
    this.winnerMessage = document.getElementById('winner-message');

    // 初始化画布尺寸（响应式）
    this.initCanvasSize();

    // 创建棋盘和游戏实例
    this.board = new Board(this.canvas, 15);
    this.game = new Game(this.board);

    // 初始化显示
    this.board.draw();
    this.updatePlayerDisplay();

    // 绑定事件
    this.bindEvents();
  }

  /**
   * 初始化画布尺寸 - 根据容器大小自适应
   */
  initCanvasSize() {
    const container = this.canvas.parentElement;
    const maxSize = Math.min(container.clientWidth - 60, 600);
    this.canvas.width = maxSize;
    this.canvas.height = maxSize;
    this.canvas.style.width = maxSize + 'px';
    this.canvas.style.height = maxSize + 'px';
  }

  /**
   * 绑定所有事件处理器
   */
  bindEvents() {
    // 绑定画布点击事件
    this.canvas.addEventListener('click', (e) => this.handleBoardClick(e));

    // 绑定重新开始按钮
    this.restartBtn.addEventListener('click', () => this.restart());

    // 绑定窗口大小变化事件（防抖处理）
    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => this.handleResize(), 250);
    });
  }

  /**
   * 处理窗口大小变化 - 重新计算画布尺寸并重绘
   */
  handleResize() {
    // 保存当前棋盘状态
    const pieces = this.board.pieces.map(row => [...row]);

    // 重新初始化画布尺寸
    this.initCanvasSize();

    // 重新计算格子大小
    this.board.cellSize = this.canvas.width / (this.board.size + 1);

    // 重绘棋盘
    this.board.draw();

    // 恢复棋子
    for (let i = 0; i < this.board.size; i++) {
      for (let j = 0; j < this.board.size; j++) {
        if (pieces[i][j] !== 0) {
          this.board.drawPiece(i, j, pieces[i][j]);
        }
      }
    }
  }

  /**
   * 处理棋盘点击事件
   * @param {MouseEvent} e - 鼠标事件
   */
  handleBoardClick(e) {
    // 获取点击位置相对于画布的坐标
    const rect = this.canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // 调用游戏逻辑处理点击
    const result = this.game.handleClick(x, y);

    // 如果没有有效落子，直接返回
    if (!result) {
      return;
    }

    // 处理不同结果
    switch (result.type) {
      case 'move':
        // 普通移动 - 切换玩家显示
        this.updatePlayerDisplay();
        break;

      case 'win':
        // 有玩家获胜
        this.showWinner(result.player);
        break;

      case 'draw':
        // 平局
        this.showDraw();
        break;
    }
  }

  /**
   * 更新当前玩家显示
   */
  updatePlayerDisplay() {
    const info = this.game.getCurrentPlayerInfo();
    this.currentPlayerDisplay.textContent = `当前玩家：${info.name}`;
  }

  /**
   * 显示获胜信息
   * @param {number} player - 获胜玩家
   */
  showWinner(player) {
    const winnerName = player === 1 ? '黑棋' : '白棋';
    this.winnerMessage.textContent = `🎉 ${winnerName}获胜！`;
    this.winnerMessage.classList.add('show');
    this.currentPlayerDisplay.textContent = '游戏结束';
  }

  /**
   * 显示平局信息
   */
  showDraw() {
    this.winnerMessage.textContent = '🤝 平局！';
    this.winnerMessage.classList.add('show');
    this.currentPlayerDisplay.textContent = '游戏结束';
  }

  /**
   * 重新开始游戏
   */
  restart() {
    // 重置游戏逻辑
    this.game.restart();

    // 重置UI显示
    this.winnerMessage.textContent = '';
    this.winnerMessage.classList.remove('show');
    this.updatePlayerDisplay();
  }
}

// 页面加载完成后初始化游戏
document.addEventListener('DOMContentLoaded', () => {
  new GomokuApp();
});
