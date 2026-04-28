class ConnectFour {
    constructor() {
        this.rows = 6;
        this.cols = 7;
        this.board = [];
        this.currentPlayer = 1;
        this.gameActive = true;
        this.scores = { 1: 0, 2: 0 };
        
        this.initializeBoard();
        this.setupEventListeners();
        this.updateDisplay();
    }

    initializeBoard() {
        this.board = [];
        for (let row = 0; row < this.rows; row++) {
            this.board[row] = [];
            for (let col = 0; col < this.cols; col++) {
                this.board[row][col] = 0;
            }
        }
        this.generateBoard();
    }

    generateBoard() {
        const gameBoard = document.getElementById('gameBoard');
        gameBoard.innerHTML = '';
        
        for (let row = 0; row < this.rows; row++) {
            for (let col = 0; col < this.cols; col++) {
                const cell = document.createElement('div');
                cell.className = 'cell';
                cell.dataset.row = row;
                cell.dataset.col = col;
                gameBoard.appendChild(cell);
            }
        }
    }

    setupEventListeners() {
        const gameBoard = document.getElementById('gameBoard');
        const resetBtn = document.getElementById('resetBtn');
        const dropIndicator = document.getElementById('dropIndicator');

        // Handle cell clicks
        gameBoard.addEventListener('click', (e) => {
            if (e.target.classList.contains('cell')) {
                const col = parseInt(e.target.dataset.col);
                this.makeMove(col);
            }
        });

        // Handle hover effects
        gameBoard.addEventListener('mouseover', (e) => {
            if (e.target.classList.contains('cell') && this.gameActive) {
                const col = parseInt(e.target.dataset.col);
                this.showDropIndicator(col);
            }
        });

        gameBoard.addEventListener('mouseout', () => {
            this.hideDropIndicator();
        });

        // Reset button
        resetBtn.addEventListener('click', () => {
            this.resetGame();
        });

        // Keyboard controls
        document.addEventListener('keydown', (e) => {
            if (!this.gameActive) return;
            
            const key = e.key;
            if (key >= '1' && key <= '7') {
                const col = parseInt(key) - 1;
                this.makeMove(col);
            } else if (key === 'r' || key === 'R') {
                this.resetGame();
            }
        });
    }

    showDropIndicator(col) {
        const dropIndicator = document.getElementById('dropIndicator');
        const gameBoard = document.getElementById('gameBoard');
        const boardRect = gameBoard.getBoundingClientRect();
        const cellWidth = 68; // cell width + gap
        const offsetX = col * cellWidth + 20; // 20px is board padding
        
        dropIndicator.style.left = `${offsetX}px`;
        dropIndicator.style.opacity = '1';
        dropIndicator.style.background = this.currentPlayer === 1 ? 
            'rgba(255, 107, 107, 0.5)' : 'rgba(254, 202, 87, 0.5)';
    }

    hideDropIndicator() {
        const dropIndicator = document.getElementById('dropIndicator');
        dropIndicator.style.opacity = '0';
    }

    makeMove(col) {
        if (!this.gameActive) return;
        
        const row = this.getLowestEmptyRow(col);
        if (row === -1) return; // Column is full
        
        this.board[row][col] = this.currentPlayer;
        this.updateCell(row, col);
        
        if (this.checkWin(row, col)) {
            this.handleWin();
        } else if (this.checkDraw()) {
            this.handleDraw();
        } else {
            this.switchPlayer();
        }
        
        this.updateDisplay();
    }

    getLowestEmptyRow(col) {
        for (let row = this.rows - 1; row >= 0; row--) {
            if (this.board[row][col] === 0) {
                return row;
            }
        }
        return -1; // Column is full
    }

    updateCell(row, col) {
        const cells = document.querySelectorAll('.cell');
        const index = row * this.cols + col;
        const cell = cells[index];
        
        cell.classList.remove('player1', 'player2');
        cell.classList.add(`player${this.board[row][col]}`);
    }

    checkWin(row, col) {
        const player = this.board[row][col];
        
        // Check horizontal
        if (this.checkDirection(row, col, 0, 1, player) + 
            this.checkDirection(row, col, 0, -1, player) >= 3) {
            return true;
        }
        
        // Check vertical
        if (this.checkDirection(row, col, 1, 0, player) + 
            this.checkDirection(row, col, -1, 0, player) >= 3) {
            return true;
        }
        
        // Check diagonal (top-left to bottom-right)
        if (this.checkDirection(row, col, 1, 1, player) + 
            this.checkDirection(row, col, -1, -1, player) >= 3) {
            return true;
        }
        
        // Check diagonal (top-right to bottom-left)
        if (this.checkDirection(row, col, 1, -1, player) + 
            this.checkDirection(row, col, -1, 1, player) >= 3) {
            return true;
        }
        
        return false;
    }

    checkDirection(row, col, rowDir, colDir, player) {
        let count = 0;
        let currentRow = row + rowDir;
        let currentCol = col + colDir;
        
        while (currentRow >= 0 && currentRow < this.rows && 
               currentCol >= 0 && currentCol < this.cols && 
               this.board[currentRow][currentCol] === player) {
            count++;
            currentRow += rowDir;
            currentCol += colDir;
        }
        
        return count;
    }

    checkDraw() {
        for (let col = 0; col < this.cols; col++) {
            if (this.board[0][col] === 0) {
                return false;
            }
        }
        return true;
    }

    handleWin() {
        this.gameActive = false;
        this.scores[this.currentPlayer]++;
        this.highlightWinningCells();
        
        const gameStatus = document.getElementById('gameStatus');
        gameStatus.textContent = `Player ${this.currentPlayer} wins! 🎉`;
        gameStatus.classList.add('winner');
        
        setTimeout(() => {
            this.showWinAnimation();
        }, 500);
    }

    handleDraw() {
        this.gameActive = false;
        
        const gameStatus = document.getElementById('gameStatus');
        gameStatus.textContent = "It's a draw! 🤝";
        gameStatus.classList.add('winner');
    }

    highlightWinningCells() {
        // This would highlight the winning combination
        // For now, we'll just show the winner message
    }

    showWinAnimation() {
        const cells = document.querySelectorAll('.cell');
        cells.forEach((cell, index) => {
            setTimeout(() => {
                cell.style.transform = 'scale(1.1)';
                setTimeout(() => {
                    cell.style.transform = 'scale(1)';
                }, 200);
            }, index * 50);
        });
    }

    switchPlayer() {
        this.currentPlayer = this.currentPlayer === 1 ? 2 : 1;
    }

    updateDisplay() {
        // Update current player indicator
        const currentPlayerEl = document.getElementById('currentPlayer');
        currentPlayerEl.textContent = this.currentPlayer === 1 ? '🔴' : '🟡';
        
        // Update scores
        document.getElementById('player1Score').textContent = this.scores[1];
        document.getElementById('player2Score').textContent = this.scores[2];
        
        // Update game status
        if (this.gameActive) {
            const gameStatus = document.getElementById('gameStatus');
            gameStatus.textContent = `Player ${this.currentPlayer}'s turn`;
            gameStatus.classList.remove('winner');
        }
    }

    resetGame() {
        this.gameActive = true;
        this.currentPlayer = 1;
        this.initializeBoard();
        
        const gameStatus = document.getElementById('gameStatus');
        gameStatus.textContent = "Drop your piece to start the game!";
        gameStatus.classList.remove('winner');
        
        this.hideDropIndicator();
        this.updateDisplay();
    }
}

// Initialize the game when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new ConnectFour();
    
    // Add some helpful instructions
    console.log('🎮 Connect Four Game Controls:');
    console.log('• Click on any column to drop a piece');
    console.log('• Use number keys 1-7 to drop pieces');
    console.log('• Press R to reset the game');
    console.log('• Hover over columns to see drop preview');
}); 