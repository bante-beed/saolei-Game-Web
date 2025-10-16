class Minesweeper {
  constructor(container) {
    this.container = container;
    this.timerEl = document.getElementById(timer);
    this.minesLeftEl = document.getElementById(minesLeft);
    this.difficultyEl = document.getElementById(difficulty);
    this.restartBtn = document.getElementById(restart);

    this.configs = {
      easy: { cols: 9, rows: 9, mines: 10 },
      medium: { cols: 16, rows: 16, mines: 40 },
      hard: { cols: 30, rows: 16, mines: 99 },
    };

    this.bindEvents();
    this.newGame();
  }

  bindEvents() {
    this.restartBtn.addEventListener(click, () => this.newGame());
    this.difficultyEl.addEventListener(change, () => this.newGame());

    // 禁用上下文菜单（右键）
    this.container.addEventListener(contextmenu, e => e.preventDefault());
  }

  newGame() {
    const conf = this.configs[this.difficultyEl.value];
    this.cols = conf.cols; this.rows = conf.rows; this.totalMines = conf.mines;
    this.firstReveal = true; this.gameOver = false; this.flags = 0; this.revealed = 0;
    this.startTime = 0; this.timerId = null; this.updateTimer(0);

    this.grid = Array.from({ length: this.rows }, () => Array.from({ length: this.cols }, () => ({
      mine: false, revealed: false, flag: false, count: 0
    })));

    // 动态网格
    this.container.style.gridTemplateColumns = `repeat(${this.cols}, 1fr)`;
    this.container.innerHTML = ;

    for (let r = 0; r < this.rows; r++) {
      for (let c = 0; c < this.cols; c++) {
        const cell = document.createElement(button);
        cell.className = cell
