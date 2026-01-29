import { Component, computed, signal, WritableSignal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  readonly title = signal('Tic-Tac-Toe Extended (5-in-a-row)');
  
  // Game Configuration
  readonly rows = 15;
  readonly cols = 15;
  readonly winCondition = 5;

  // Game State
  board: WritableSignal<string[][]> = signal([]);
  currentPlayer: WritableSignal<'X' | 'O'> = signal('X');
  winner: WritableSignal<string | null> = signal(null);
  isDraw: WritableSignal<boolean> = signal(false);

  constructor() {
    this.initializeBoard();
  }

  initializeBoard() {
    const newBoard = Array.from({ length: this.rows }, () => 
      Array(this.cols).fill('')
    );
    this.board.set(newBoard);
    this.currentPlayer.set('X');
    this.winner.set(null);
    this.isDraw.set(false);
  }

  makeMove(row: number, col: number) {
    if (this.board()[row][col] !== '' || this.winner() || this.isDraw()) {
      return;
    }

    const currentBoard = this.board();
    const player = this.currentPlayer();
    
    // Create a new board array reference to trigger change detection if needed (though nested signal updates might need care)
    // For 2D arrays in signals, it's safer to copy.
    const newBoard = currentBoard.map(r => [...r]);
    newBoard[row][col] = player;
    this.board.set(newBoard);

    if (this.checkWin(row, col, player)) {
      this.winner.set(player);
    } else if (this.checkDraw()) {
      this.isDraw.set(true);
    } else {
      this.currentPlayer.set(player === 'X' ? 'O' : 'X');
    }
  }

  checkWin(row: number, col: number, player: string): boolean {
    const board = this.board();
    const directions = [
      [0, 1],  // Horizontal
      [1, 0],  // Vertical
      [1, 1],  // Diagonal \
      [1, -1]  // Diagonal /
    ];

    for (const [dr, dc] of directions) {
      let count = 1; // Count the current cell

      // Check positive direction
      for (let i = 1; i < this.winCondition; i++) {
        const r = row + dr * i;
        const c = col + dc * i;
        if (this.isValidCell(r, c) && board[r][c] === player) {
          count++;
        } else {
          break;
        }
      }

      // Check negative direction
      for (let i = 1; i < this.winCondition; i++) {
        const r = row - dr * i;
        const c = col - dc * i;
        if (this.isValidCell(r, c) && board[r][c] === player) {
          count++;
        } else {
          break;
        }
      }

      if (count >= this.winCondition) {
        return true;
      }
    }

    return false;
  }

  checkDraw(): boolean {
    return this.board().every(row => row.every(cell => cell !== ''));
  }

  isValidCell(row: number, col: number): boolean {
    return row >= 0 && row < this.rows && col >= 0 && col < this.cols;
  }
  
  resetGame() {
    this.initializeBoard();
  }
}
