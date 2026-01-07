import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Album } from '../models/album.model';
import { AlbumService } from '../services/album.service';

@Component({
  selector: 'app-archives',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './archives.component.html',
  styleUrl: './archives.component.css'
})
export class ArchivesComponent implements OnInit {
  albums: Album[] = [];
  errorMessage: string = '';
  isLoading: boolean = true;

  constructor(private albumService: AlbumService) { }

  ngOnInit(): void {
    this.albumService.getArchivedAlbums().subscribe({
      next: (data) => {
        this.albums = data;
        this.isLoading = false;
        if (data.length === 0) {
          this.errorMessage = 'Aucun album archivé trouvé.';
        }
      },
      error: (error) => {
        console.error('Erreur lors du chargement des albums archivés:', error);
        this.errorMessage = 'Erreur lors du chargement des albums archivés. Vérifiez que json-server est démarré sur http://localhost:3000';
        this.isLoading = false;
      }
    });
  }
}
