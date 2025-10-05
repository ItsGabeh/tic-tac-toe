import { Component, input } from '@angular/core';

@Component({
  selector: 'app-character',
  imports: [],
  templateUrl: './character.html',
  styleUrl: './character.scss'
})
export class Character {
  characterName = input.required<string>()
}
