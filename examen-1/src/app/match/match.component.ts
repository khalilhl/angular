import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Equipe } from '../models/equipe.model';
import { Match } from '../models/match.model';
import { EquipeService } from '../services/equipe.service';
import { MatchService } from '../services/match.service';

@Component({
  selector: 'app-match',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './match.component.html',
  styleUrl: './match.component.css'
})
export class MatchComponent implements OnInit {
  matchForm!: FormGroup;
  equipes: Equipe[] = [];
  errorMessage: string = '';

  constructor(
    private fb: FormBuilder,
    private equipeService: EquipeService,
    private matchService: MatchService,
    private router: Router
  ) {
    this.matchForm = this.fb.group({
      date: ['', Validators.required],
      heure: ['', Validators.required],
      lieu: ['', Validators.required],
      equipeA: ['', Validators.required],
      equipeB: ['', Validators.required]
    });
  }

  getFieldError(fieldName: string): string {
    const field = this.matchForm.get(fieldName);
    if (field && field.invalid && (field.dirty || field.touched)) {
      return 'Ce champ est obligatoire';
    }
    return '';
  }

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

  onSubmit(): void {
    this.errorMessage = '';

    if (this.matchForm.valid) {
      const formValue = this.matchForm.value;
      const equipeASelected = this.equipes.find(e => e.id === formValue.equipeA);
      const equipeBSelected = this.equipes.find(e => e.id === formValue.equipeB);

      if (!equipeASelected || !equipeBSelected) {
        return;
      }

      // Validation 1: La date doit être >= aujourd'hui
      const selectedDate = new Date(formValue.date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      selectedDate.setHours(0, 0, 0, 0);

      if (selectedDate < today) {
        this.errorMessage = 'La date doit être supérieure ou égale à la date d\'aujourd\'hui';
        return;
      }

      // Validation 2: Les équipes doivent être différentes
      if (formValue.equipeA === formValue.equipeB) {
        this.errorMessage = 'Il faut choisir deux équipes différentes';
        return;
      }

      // Validation 3: Les équipes doivent avoir le même natif
      if (equipeASelected.natif !== equipeBSelected.natif) {
        this.errorMessage = 'Les équipes doivent être de même natif';
        return;
      }

      const match: Match = {
        id: Date.now().toString(),
        date: formValue.date,
        heure: formValue.heure,
        lieu: formValue.lieu,
        equipeA: equipeASelected,
        equipeB: equipeBSelected,
        score: {
          equipeA: 0,
          equipeB: 0
        }
      };

      this.matchService.addMatch(match).subscribe({
        next: () => {
          alert('Match ajouté avec succès!');
          this.matchForm.reset();
          this.errorMessage = '';
          // Redirection vers ListeMatchsComponent
          this.router.navigate(['/matchs']);
        },
        error: (error) => {
          console.error('Erreur lors de l\'ajout du match:', error);
          alert('Erreur lors de l\'ajout du match');
        }
      });
    }
  }
}
