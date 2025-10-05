import { Routes } from '@angular/router';

/* Defne roures
 * According to angular tips, it is encouraged to use lazy loading
 * when loading sinle routes features
*/
export const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./features/home/home-page/home-page').then(m => m.HomePage)
    },
    {
        path: 'game',
        loadComponent: () => import('./features/game/board/board').then(m => m.Board)
    },
    {
        path: 'picker',
        loadComponent: () => import('./features/game/character-picker/character-picker').then(m => m.CharacterPicker)
    }
];
