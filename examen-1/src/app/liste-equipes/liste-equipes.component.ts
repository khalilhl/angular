import { Component, OnInit } from '@angular/core';
import { Equipe } from '../models/equipe.model';
import { EquipeService } from '../services/equipe.service';

@Component({
  selector: 'app-liste-equipes',
  standalone: true,
  imports: [],
  templateUrl: './liste-equipes.component.html',
  styleUrl: './liste-equipes.component.css'
})
export class ListeEquipesComponent implements OnInit {
  equipes: Equipe[] = [];

  constructor(private equipeService: EquipeService) { }

  ngOnInit(): void {
    this.equipeService.getEquipes().subscribe({
      next: (data) => {
        this.equipes = data;
      },
      error: (error) => {
        console.error('Erreur lors du chargement des équipes:', error);
      }
    });
  }
}
