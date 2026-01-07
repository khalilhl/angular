export interface Photo {
  id: number;
  title: string;
  creationDate: string; // Format: "YYYY-MM-DD"
  description: string;
  source: string; // URL or path to the image
  idAlbum: number;
}

