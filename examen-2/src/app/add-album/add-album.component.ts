import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, AbstractControl, ValidationErrors } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Album } from '../models/album.model';
import { AlbumService } from '../services/album.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-album',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './add-album.component.html',
  styleUrl: './add-album.component.css'
})
export class AddAlbumComponent implements OnInit {
  albumForm!: FormGroup;
  albums: Album[] = [];

  constructor(
    private fb: FormBuilder,
    private albumService: AlbumService,
    private router: Router
  ) {
    this.albumForm = this.fb.group({
      title: ['', [Validators.required, this.lettersOrNumbersOnlyValidator]],
      coverPicture: ['', [this.minLengthIfProvidedValidator(5)]]
    });
  }

  ngOnInit(): void {
    // Charger tous les albums pour déterminer le prochain ID
    this.albumService.getAlbums().subscribe({
      next: (data) => {
        this.albums = data;
      },
      error: (error) => {
        console.error('Erreur lors du chargement des albums:', error);
      }
    });
  }

  // Validateur personnalisé : seulement des lettres ou des chiffres
  lettersOrNumbersOnlyValidator(control: AbstractControl): ValidationErrors | null {
    if (!control.value) {
      return null; // La validation required gère le cas vide
    }
    const value = control.value.toString();
    const lettersOrNumbersRegex = /^[a-zA-Z0-9]+$/;
    if (!lettersOrNumbersRegex.test(value)) {
      return { lettersOrNumbersOnly: true };
    }
    return null;
  }

  // Validateur personnalisé : minimum 5 caractères si le champ est rempli
  minLengthIfProvidedValidator(minLength: number) {
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.value || control.value.trim() === '') {
        return null; // Le champ est optionnel
      }
      if (control.value.length < minLength) {
        return { minLength: { requiredLength: minLength, actualLength: control.value.length } };
      }
      return null;
    };
  }

  getFieldError(fieldName: string): string {
    const field = this.albumForm.get(fieldName);
    if (field && field.invalid && (field.dirty || field.touched)) {
      if (field.hasError('required')) {
        return fieldName === 'title' ? 'Titre obligatoire' : '';
      }
      if (field.hasError('lettersOrNumbersOnly')) {
        return 'Le titre ne doit contenir que des lettres ou des chiffres';
      }
      if (field.hasError('minLength')) {
        return 'Minimum 5 caractères';
      }
    }
    return '';
  }

  onSubmit(): void {
    if (this.albumForm.valid) {
      const formValue = this.albumForm.value;
      
      // Calculer le prochain ID (auto-increment)
      const maxId = this.albums.length > 0 
        ? Math.max(...this.albums.map(a => a.id)) 
        : 0;
      const nextId = maxId + 1;

      // Date d'aujourd'hui au format YYYY-MM-DD
      const today = new Date();
      const creationDate = today.toISOString().split('T')[0];

      const newAlbum: Album = {
        id: nextId,
        title: formValue.title,
        creationDate: creationDate,
        archived: 0,
        coverPicture: formValue.coverPicture || ''
      };

      this.albumService.addAlbum(newAlbum).subscribe({
        next: () => {
          alert('Album ajouté avec succès!');
          this.albumForm.reset();
          this.router.navigate(['/albums']);
        },
        error: (error) => {
          console.error('Erreur lors de l\'ajout de l\'album:', error);
          alert('Erreur lors de l\'ajout de l\'album');
        }
      });
    }
  }
}
