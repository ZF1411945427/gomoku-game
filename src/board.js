/**
 * 棋盘类 - 负责绘制棋盘和处理落子逻辑
 */
export class Board {
  // 构造函数 - 初始化棋盘
  constructor(canvas, size = 15) {
    this.canvas = canvas;              // 画布元素
    this.ctx = canvas.getContext('2d'); // 2D绘图上下文
    this.size = size;                   // 棋盘大小（15x15）
    this.cellSize = canvas.width / (size + 1); // 每个格子的大小
    this.pieces = [];                   // 存储所有棋子的数组

    // 初始化空棋盘
    this.initPieces();
  }

  /**
   * 初始化棋子数组 - 创建二维数组存储棋盘状态
   * 0表示空位，1表示黑棋，2表示白棋
   */
  initPieces() {
    for (let i = 0; i < this.size; i++) {
      this.pieces[i] = [];
      for (let j = 0; j < this.size; j++) {
        this.pieces[i][j] = 0;
      }
    }
  }

  /**
   * 绘制棋盘 - 绘制网格线和星位
   */
  draw() {
    // 清空画布
    this.ctx.fillStyle = '#deb887';
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

    // 绘制网格线
    this.ctx.strokeStyle = '#333';
    this.ctx.lineWidth = 1;

    // 绘制横线和竖线
    for (let i = 0; i < this.size; i++) {
      const pos = this.getPosition(i);

      // 横线
      this.ctx.beginPath();
      this.ctx.moveTo(this.cellSize, pos);
      this.ctx.lineTo(this.canvas.width - this.cellSize, pos);
      this.ctx.stroke();

      // 竖线
      this.ctx.beginPath();
      this.ctx.moveTo(pos, this.cellSize);
      this.ctx.lineTo(pos, this.canvas.height - this.cellSize);
      this.ctx.stroke();
    }

    // 绘制星位（天元和四角）
    this.drawStarPoints();

    // 绘制所有已放置的棋子
    this.drawPieces();
  }

  /**
   * 绘制星位点 - 五子棋棋盘上的标记点
   */
  drawStarPoints() {
    this.ctx.fillStyle = '#333';
    const starPoints = [
      [3, 3], [3, 11], [7, 7], [11, 3], [11, 11]
    ];

    for (const [row, col] of starPoints) {
      const x = this.getPosition(col);
      const y = this.getPosition(row);

      this.ctx.beginPath();
      this.ctx.arc(x, y, 4, 0, Math.PI * 2);
      this.ctx.fill();
    }
  }

  /**
   * 绘制所有已放置的棋子
   */
  drawPieces() {
    for (let i = 0; i < this.size; i++) {
      for (let j = 0; j < this.size; j++) {
        if (this.pieces[i][j] !== 0) {
          this.drawPiece(i, j, this.pieces[i][j]);
        }
      }
    }
  }

  /**
   * 绘制单个棋子
   * @param {number} row - 行索引
   * @param {number} col - 列索引
   * @param {number} player - 玩家（1黑棋，2白棋）
   */
  drawPiece(row, col, player) {
    const x = this.getPosition(col);
    const y = this.getPosition(row);
    const radius = this.cellSize * 0.4;

    // 绘制棋子阴影
    this.ctx.beginPath();
    this.ctx.arc(x + 2, y + 2, radius, 0, Math.PI * 2);
    this.ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
    this.ctx.fill();

    // 绘制棋子主体
    this.ctx.beginPath();
    this.ctx.arc(x, y, radius, 0, Math.PI * 2);

    // 根据玩家选择颜色
    if (player === 1) {
      // 黑棋渐变
      const gradient = this.ctx.createRadialGradient(
        x - radius/3, y - radius/3, 0,
        x, y, radius
      );
      gradient.addColorStop(0, '#666');
      gradient.addColorStop(1, '#000');
      this.ctx.fillStyle = gradient;
    } else {
      // 白棋渐变
      const gradient = this.ctx.createRadialGradient(
        x - radius/3, y - radius/3, 0,
        x, y, radius
      );
      gradient.addColorStop(0, '#fff');
      gradient.addColorStop(1, '#ccc');
      this.ctx.fillStyle = gradient;
    }

    this.ctx.fill();
  }

  /**
   * 将数组索引转换为画布坐标
   * @param {number} index - 索引（0-14）
   * @returns {number} - 画布坐标
   */
  getPosition(index) {
    return (index + 1) * this.cellSize;
  }

  /**
   * 将画布坐标转换为数组索引
   * @param {number} pos - 画布坐标
   * @returns {number} - 数组索引
   */
  getIndex(pos) {
    const index = Math.round(pos / this.cellSize) - 1;
    // 添加边界检查，防止索引越界
    return Math.max(0, Math.min(index, this.size - 1));
  }

  /**
   * 在指定位置放置棋子
   * @param {number} row - 行索引
   * @param {number} col - 列索引
   * @param {number} player - 玩家（1或2）
   * @returns {boolean} - 是否放置成功
   */
  placePiece(row, col, player) {
    // 检查位置是否有效
    if (row < 0 || row >= this.size || col < 0 || col >= this.size) {
      return false;
    }

    // 检查位置是否已被占用
    if (this.pieces[row][col] !== 0) {
      return false;
    }

    // 放置棋子
    this.pieces[row][col] = player;
    this.drawPiece(row, col, player);
    return true;
  }

  /**
   * 检查指定位置是否为空
   * @param {number} row - 行索引
   * @param {number} col - 列索引
   * @returns {boolean} - 是否为空
   */
  isEmpty(row, col) {
    return this.pieces[row]?.[col] === 0;
  }

  /**
   * 获取指定位置的棋子
   * @param {number} row - 行索引
   * @param {number} col - 列索引
   * @returns {number} - 棋子值（0空，1黑，2白）
   */
  getPiece(row, col) {
    return this.pieces[row]?.[col] ?? 0;
  }

  /**
   * 清空棋盘 - 重置游戏
   */
  clear() {
    this.initPieces();
    this.draw();
  }
}
