import { Component, inject } from '@angular/core';
import { GameStateService } from '../state/game-state.service';
import { Cell } from './cell/cell';
import { MatButtonModule } from '@angular/material/button';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-board',
  imports: [Cell, MatButtonModule, NgClass],
  templateUrl: './board.html',
  styleUrl: './board.scss'
})
export class Board {
  protected readonly gameStateService: GameStateService = inject(GameStateService);
}
