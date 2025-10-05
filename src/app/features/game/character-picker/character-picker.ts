import { Component, effect, inject } from '@angular/core';
import { Character } from "./character/character";
import { GameStateService } from '../state/game-state.service';
import { FormControl, FormGroup,FormsModule, ReactiveFormsModule } from '@angular/forms';
import {MatInputModule} from '@angular/material/input';
import {MatSelectModule} from '@angular/material/select';
import {MatFormFieldModule} from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-character-picker',
  imports: [Character, MatInputModule, MatSelectModule, MatFormFieldModule, FormsModule, ReactiveFormsModule, MatButtonModule],
  templateUrl: './character-picker.html',
  styleUrl: './character-picker.scss'
})
export class CharacterPicker {
  protected readonly gameStateService: GameStateService = inject(GameStateService);

  protected AVALIABLE_CHARACTERS = [
    "Destiny", "Brian", "Christopher", "Liam", "Nolan", "Aiden", "Chase",
    "Luis", "Jack", "Eliza", "Kimberly", "Eden", "Emery", "Liliana", "Leo", "Ryan",
    "Viviam", "Mackenzie", "Sophia", "Oliver"
  ]

  player1Control = new FormControl(this.AVALIABLE_CHARACTERS[0]);
  player2Control = new FormControl(this.AVALIABLE_CHARACTERS[0]);

  form = new FormGroup({
    player1: this.player1Control,
    player2: this.player2Control
  })

  onSubmit() {
    // Send the game state the selected characters
    this.gameStateService.player1SelectedCharacter.set(this.form.value.player1!)
    this.gameStateService.player2SelectedCharacter.set(this.form.value.player2!)
    // Redirect to the game
    this.gameStateService.redirectToGame()
  }
}
