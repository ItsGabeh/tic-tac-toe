import { Component, inject } from '@angular/core';
import { GameStateService } from '../state/game-state.service';
import { Cell } from './cell/cell';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-board',
  imports: [Cell, MatButtonModule],
  templateUrl: './board.html',
  styleUrl: './board.scss'
})
export class Board {
  protected readonly gameStateService: GameStateService = inject(GameStateService);
}
