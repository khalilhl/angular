import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Match } from '../models/match.model';
import { MatchService } from '../services/match.service';

@Component({
  selector: 'app-liste-matchs',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './liste-matchs.component.html',
  styleUrl: './liste-matchs.component.css'
})
export class ListeMatchsComponent implements OnInit {
  matchs: Match[] = [];

  constructor(private matchService: MatchService) { }

  ngOnInit(): void {
    this.matchService.getMatchs().subscribe({
      next: (data) => {
        this.matchs = data;
      },
      error: (error) => {
        console.error('Erreur lors du chargement des matchs:', error);
      }
    });
  }
}
