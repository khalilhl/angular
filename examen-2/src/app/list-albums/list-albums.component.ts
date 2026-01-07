import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Album } from '../models/album.model';
import { AlbumService } from '../services/album.service';

@Component({
  selector: 'app-list-albums',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './list-albums.component.html',
  styleUrl: './list-albums.component.css'
})
export class ListAlbumsComponent implements OnInit {
  albums: Album[] = [];
  errorMessage: string = '';
  isLoading: boolean = true;

  constructor(private albumService: AlbumService) { }

  ngOnInit(): void {
    this.loadAlbums();
  }

  loadAlbums(): void {
    this.isLoading = true;
    this.albumService.getAlbums().subscribe({
      next: (data) => {
        this.albums = data;
        this.isLoading = false;
        if (data.length === 0) {
          this.errorMessage = 'Aucun album trouvé. Assurez-vous que json-server est démarré.';
        }
      },
      error: (error) => {
        console.error('Erreur lors du chargement des albums:', error);
        this.errorMessage = 'Erreur lors du chargement des albums. Vérifiez que json-server est démarré sur http://localhost:3000';
        this.isLoading = false;
      }
    });
  }

  deleteAlbum(id: number): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer cet album ?')) {
      this.albumService.deleteAlbum(id).subscribe({
        next: () => {
          alert('Album supprimé avec succès!');
          this.loadAlbums(); // Recharger la liste
        },
        error: (error) => {
          console.error('Erreur lors de la suppression de l\'album:', error);
          alert('Erreur lors de la suppression de l\'album');
        }
      });
    }
  }
}
