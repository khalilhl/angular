import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { ListeEquipesComponent } from './liste-equipes/liste-equipes.component';
import { ListeMatchsComponent } from './liste-matchs/liste-matchs.component';
import { MatchComponent } from './match/match.component';
import { UpdateScoreMatchComponent } from './update-score-match/update-score-match.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'equipes', component: ListeEquipesComponent },
  { path: 'matchs', component: ListeMatchsComponent },
  { path: 'ajouter-match', component: MatchComponent },
  { path: 'modifier-score/:id', component: UpdateScoreMatchComponent },
  { 
    path: 'resultat', 
    loadChildren: () => import('./resultat/resultat.module').then(m => m.ResultatModule)
  }
];
