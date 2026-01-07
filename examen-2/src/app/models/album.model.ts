export interface Album {
  id: number;
  title: string;
  creationDate: string; // Format: "YYYY-MM-DD"
  archived: number; // 0 ou 1
  coverPicture: string;
}

