import { computed, inject, Injectable, signal } from '@angular/core';
import { Board, PlayerTurnSymbol } from '../types/game.types';
import { Router } from '@angular/router';

const WIN_LINES = [
    [0,1,2],[3,4,5],[6,7,8], // rows
    [0,3,6],[1,4,7],[2,5,8], // columns
    [0,4,8],[2,4,6]          // diagonals
  ];

const AVALIABLE_CHARACTERS = [
  "Destiny", "Brian", "Christopher", "Liam", "Nolan", "Aiden", "Chase",
  "Luis", "Jack", "Eliza", "Kimberly", "Eden", "Emery", "Liliana", "Leo", "Ryan",
  "Viviam", "Mackenzie", "Sophia", "Oliver"
]

@Injectable({
  providedIn: 'root'
})
export class GameStateService {
  router = inject(Router)
  board = signal<Board>(Array(9).fill(""))
  currentPlayerTurnSymbol = signal<PlayerTurnSymbol>("X")
  moves = signal<number>(0)
  winner = computed<PlayerTurnSymbol | null>(() => {
    const b = this.board();
    for (const [a,b1,c] of WIN_LINES) {
      if (b[a] && b[a] === b[b1] && b[a] === b[c]) return b[a];
    }
    return null;
  });
  isDraw = computed<boolean>(() => !this.winner() && this.moves() === 9)

  defaultCharacter = AVALIABLE_CHARACTERS[0]
  player1SelectedCharacter = signal<string>(this.defaultCharacter)
  player2SelectedCharacter = signal<string>(this.defaultCharacter)

  playCell(index: number) {
    // check if the cell is already plaaced on "X" or "O"
    if (this.board()[index] !== "") {
      return;
    }

    // Create a copy of the board and assign the new board to the actual board
    const newBoard = this.board().slice();
    newBoard[index] = this.currentPlayerTurnSymbol();
    this.board.set(newBoard);

    // change current player symbol to the next turn
    this.currentPlayerTurnSymbol.update(symbol => symbol === "X" ? "O" : "X")
    // count a new move
    this.moves.update(moves => moves + 1)
  }

  reset() {
    // fill the board with empty string
    this.board.set(Array(9).fill(""))
    // reset current player symbol to "X"
    this.currentPlayerTurnSymbol.set("X")
    // reset moves to 0
    this.moves.set(0)
  }

  redirectToGame(){
    console.log("redirecting to game")
    this.router.navigateByUrl("/game")
  }

  redirectToHome() {
    this.router.navigateByUrl("/")
  }
}
