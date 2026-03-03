/**
 * 游戏逻辑类 - 处理游戏规则和胜负判定
 */
export class Game {
  // 构造函数 - 初始化游戏
  constructor(board) {
    this.board = board;           // 棋盘实例
    this.currentPlayer = 1;       // 当前玩家（1黑棋，2白棋）
    this.gameOver = false;        // 游戏是否结束
    this.winner = null;           // 获胜者

    // 四个方向的偏移量（横、竖、左斜、右斜）
    this.directions = [
      [0, 1],   // 横向
      [1, 0],   // 竖向
      [1, 1],   // 左斜（\）
      [1, -1]   // 右斜（/）
    ];
  }

  /**
   * 处理玩家点击棋盘事件
   * @param {number} x - 点击的x坐标
   * @param {number} y - 点击的y坐标
   * @returns {Object|null} - 落子结果
   */
  handleClick(x, y) {
    // 如果游戏已结束，直接返回
    if (this.gameOver) {
      return null;
    }

    // 获取点击位置对应的棋盘索引
    const col = this.board.getIndex(x);
    const row = this.board.getIndex(y);

    // 尝试放置棋子
    if (!this.board.placePiece(row, col, this.currentPlayer)) {
      return null;
    }

    // 检查是否获胜
    if (this.checkWin(row, col)) {
      this.gameOver = true;
      this.winner = this.currentPlayer;
      return {
        type: 'win',
        player: this.currentPlayer,
        row,
        col
      };
    }

    // 检查是否平局（棋盘已满）
    if (this.checkDraw()) {
      this.gameOver = true;
      return {
        type: 'draw',
        row,
        col
      };
    }

    // 切换玩家
    const lastPlayer = this.currentPlayer;
    this.currentPlayer = this.currentPlayer === 1 ? 2 : 1;

    return {
      type: 'move',
      player: lastPlayer,
      row,
      col
    };
  }

  /**
   * 检查是否获胜
   * @param {number} row - 最后落子的行
   * @param {number} col - 最后落子的列
   * @returns {boolean} - 是否获胜
   */
  checkWin(row, col) {
    const player = this.board.getPiece(row, col);

    // 检查四个方向
    for (const [dx, dy] of this.directions) {
      let count = 1; // 当前棋子算1个

      // 向正方向检查
      count += this.countDirection(row, col, dx, dy, player);

      // 向反方向检查
      count += this.countDirection(row, col, -dx, -dy, player);

      // 如果连成5子，获胜
      if (count >= 5) {
        return true;
      }
    }

    return false;
  }

  /**
   * 统计某个方向上连续相同棋子的数量
   * @param {number} row - 起始行
   * @param {number} col - 起始列
   * @param {number} dx - 行方向偏移
   * @param {number} dy - 列方向偏移
   * @param {number} player - 玩家
   * @returns {number} - 连续棋子数
   */
  countDirection(row, col, dx, dy, player) {
    let count = 0;
    let r = row + dx;
    let c = col + dy;

    // 在边界内且棋子属于同一玩家时继续计数
    while (
      r >= 0 && r < this.board.size &&
      c >= 0 && c < this.board.size &&
      this.board.getPiece(r, c) === player
    ) {
      count++;
      r += dx;
      c += dy;
    }

    return count;
  }

  /**
   * 检查是否平局
   * @returns {boolean} - 是否平局
   */
  checkDraw() {
    // 检查是否还有空位
    for (let i = 0; i < this.board.size; i++) {
      for (let j = 0; j < this.board.size; j++) {
        if (this.board.isEmpty(i, j)) {
          return false;
        }
      }
    }
    return true;
  }

  /**
   * 重新开始游戏
   */
  restart() {
    this.currentPlayer = 1;
    this.gameOver = false;
    this.winner = null;
    this.board.clear();
  }

  /**
   * 获取当前玩家信息
   * @returns {Object} - 玩家信息
   */
  getCurrentPlayerInfo() {
    return {
      player: this.currentPlayer,
      name: this.currentPlayer === 1 ? '黑棋' : '白棋',
      color: this.currentPlayer === 1 ? '黑色' : '白色'
    };
  }

  /**
   * 获取获胜者信息
   * @returns {Object|null} - 获胜者信息
   */
  getWinnerInfo() {
    if (!this.winner) {
      return null;
    }
    return {
      player: this.winner,
      name: this.winner === 1 ? '黑棋' : '白棋'
    };
  }
}
