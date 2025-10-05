import { Component, inject } from '@angular/core';
import { GameStateService } from '../state/game-state.service';
import { Cell } from './cell/cell';

@Component({
  selector: 'app-board',
  imports: [Cell],
  templateUrl: './board.html',
  styleUrl: './board.scss'
})
export class Board {
  protected readonly gameStateService: GameStateService = inject(GameStateService);
}
