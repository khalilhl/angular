import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Photo } from '../models/photo.model';
import { Album } from '../models/album.model';
import { PhotoService } from '../services/photo.service';
import { AlbumService } from '../services/album.service';
import { PhotoComponent } from '../photo/photo.component';

@Component({
  selector: 'app-list-photos',
  standalone: true,
  imports: [CommonModule, RouterLink, PhotoComponent],
  templateUrl: './list-photos.component.html',
  styleUrl: './list-photos.component.css'
})
export class ListPhotosComponent implements OnInit {
  photos: Photo[] = [];
  album: Album | null = null;
  albumId!: number;
  isLoading: boolean = true;
  errorMessage: string = '';

  constructor(
    private route: ActivatedRoute,
    private photoService: PhotoService,
    private albumService: AlbumService
  ) { }

  ngOnInit(): void {
    this.albumId = +this.route.snapshot.paramMap.get('id')!;
    
    // Charger l'album pour afficher le titre
    this.albumService.getAlbumById(this.albumId).subscribe({
      next: (album) => {
        this.album = album;
        this.loadPhotos();
      },
      error: (error) => {
        console.error('Erreur lors du chargement de l\'album:', error);
        this.loadPhotos();
      }
    });
  }

  loadPhotos(): void {
    this.photoService.getPhotosByAlbumId(this.albumId).subscribe({
      next: (data) => {
        this.photos = data;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Erreur lors du chargement des photos:', error);
        this.errorMessage = 'Erreur lors du chargement des photos';
        this.isLoading = false;
      }
    });
  }
}
