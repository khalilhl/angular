import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Match } from '../models/match.model';
import { MatchService } from '../services/match.service';

interface EquipeGagnante {
  matchNum: number;
  equipeNom: string;
}

@Component({
  selector: 'app-resultat',
  standalone: false,
  templateUrl: './resultat.component.html',
  styleUrl: './resultat.component.css'
})
export class ResultatComponent implements OnInit {
  equipesGagnantes: EquipeGagnante[] = [];

  constructor(private matchService: MatchService) { }

  ngOnInit(): void {
    this.matchService.getMatchs().subscribe({
      next: (matchs) => {
        this.equipesGagnantes = matchs.map((match, index) => {
          let equipeGagnante: EquipeGagnante;
          
          if (match.score.equipeA > match.score.equipeB) {
            equipeGagnante = {
              matchNum: index + 1,
              equipeNom: match.equipeA.nom
            };
          } else if (match.score.equipeB > match.score.equipeA) {
            equipeGagnante = {
              matchNum: index + 1,
              equipeNom: match.equipeB.nom
            };
          } else {
            // En cas d'égalité, on prend la première équipe
            equipeGagnante = {
              matchNum: index + 1,
              equipeNom: match.equipeA.nom
            };
          }
          
          return equipeGagnante;
        });
      },
      error: (error) => {
        console.error('Erreur lors du chargement des matchs:', error);
      }
    });
  }
}
