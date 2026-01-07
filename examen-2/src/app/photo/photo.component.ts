import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Photo } from '../models/photo.model';

@Component({
  selector: 'app-photo',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './photo.component.html',
  styleUrl: './photo.component.css'
})
export class PhotoComponent {
  @Input() photo!: Photo;
}
