import { Component, input, output } from '@angular/core';
import { PlayerTurnSymbol } from '../../types/game.types';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-cell',
  imports: [MatButtonModule],
  templateUrl: './cell.html',
  styleUrl: './cell.scss'
})
export class Cell {
  symbol = input<PlayerTurnSymbol | "">()
  clicked = output();
}
