import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Match } from '../models/match.model';
import { MatchService } from '../services/match.service';

@Component({
  selector: 'app-update-score-match',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './update-score-match.component.html',
  styleUrl: './update-score-match.component.css'
})
export class UpdateScoreMatchComponent implements OnInit {
  scoreForm!: FormGroup;
  match!: Match;
  matchId!: string;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private fb: FormBuilder,
    private matchService: MatchService
  ) {
    this.scoreForm = this.fb.group({
      scoreEquipeA: [0, [Validators.required, Validators.min(0)]],
      scoreEquipeB: [0, [Validators.required, Validators.min(0)]]
    });
  }

  ngOnInit(): void {
    this.matchId = this.route.snapshot.paramMap.get('id') || '';
    
    if (this.matchId) {
      this.matchService.getMatchById(this.matchId).subscribe({
        next: (data) => {
          this.match = data;
          this.scoreForm.patchValue({
            scoreEquipeA: this.match.score.equipeA,
            scoreEquipeB: this.match.score.equipeB
          });
        },
        error: (error) => {
          console.error('Erreur lors du chargement du match:', error);
          alert('Match non trouvé');
          this.router.navigate(['/matchs']);
        }
      });
    }
  }

  onSubmit(): void {
    if (this.scoreForm.valid && this.match) {
      const formValue = this.scoreForm.value;
      
      const updatedMatch: Match = {
        ...this.match,
        score: {
          equipeA: formValue.scoreEquipeA,
          equipeB: formValue.scoreEquipeB
        }
      };

      this.matchService.updateMatch(this.matchId, updatedMatch).subscribe({
        next: () => {
          alert('Score modifié avec succès!');
          this.router.navigate(['/matchs']);
        },
        error: (error) => {
          console.error('Erreur lors de la modification du score:', error);
          alert('Erreur lors de la modification du score');
        }
      });
    }
  }
}
