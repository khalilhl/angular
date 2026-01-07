# Examen 2 — API publique (TypeScript / Angular)

## Configuration & routing

### `appConfig` (`src/app/app.config.ts`)

- **Fournisseurs**:
  - `provideRouter(routes)`
  - `provideHttpClient()`

### `routes` (`src/app/app.routes.ts`)

| Path | Composant | Notes |
|---|---|---|
| `''` | `HomeComponent` | page par défaut |
| `'albums'` | `ListAlbumsComponent` | liste + suppression + navigation |
| `'albums/photos/:id'` | `ListPhotosComponent` | photos d’un album |
| `'archives'` | `ArchivesComponent` | albums archivés |
| `'add-album'` | `AddAlbumComponent` | création d’album |

## Modèles (exportés)

### `Album` (`src/app/models/album.model.ts`)

```ts
export interface Album {
  id: number;
  title: string;
  creationDate: string; // "YYYY-MM-DD"
  archived: number; // 0 ou 1
  coverPicture: string;
}
```

### `Photo` (`src/app/models/photo.model.ts`)

```ts
export interface Photo {
  id: number;
  title: string;
  creationDate: string; // "YYYY-MM-DD"
  description: string;
  source: string; // URL ou chemin
  idAlbum: number;
}
```

## Services (Injectables)

### `AlbumService` (`src/app/services/album.service.ts`)

- **Endpoint**: `http://localhost:3000/albums`

#### `getAlbums(): Observable<Album[]>`

```ts
this.albumService.getAlbums().subscribe((albums) => (this.albums = albums));
```

#### `getAlbumById(id: number): Observable<Album>`

```ts
this.albumService.getAlbumById(1).subscribe((album) => (this.album = album));
```

#### `getArchivedAlbums(): Observable<Album[]>`

Filtre via query string `?archived=1` (supporté par json-server).

```ts
this.albumService.getArchivedAlbums().subscribe((albums) => (this.albums = albums));
```

#### `addAlbum(album: Album): Observable<Album>`

```ts
const newAlbum: Album = {
  id: 10,
  title: "Vacances2026",
  creationDate: "2026-01-07",
  archived: 0,
  coverPicture: "/images/ete2023.svg"
};

this.albumService.addAlbum(newAlbum).subscribe();
```

#### `deleteAlbum(id: number): Observable<void>`

```ts
this.albumService.deleteAlbum(10).subscribe(() => this.loadAlbums());
```

### `PhotoService` (`src/app/services/photo.service.ts`)

- **Endpoint**: `http://localhost:3000/photos`

#### `getPhotosByAlbumId(albumId: number): Observable<Photo[]>`

Filtre via query string `?idAlbum=<albumId>`.

```ts
this.photoService.getPhotosByAlbumId(3).subscribe((photos) => (this.photos = photos));
```

## Composants (public surface)

### `AppComponent` (`src/app/app.component.ts`)

- **Selector**: `app-root`
- **Rôle**: layout root (`<app-header>`, `<router-outlet>`, `<app-footer>`)
- **Public**:
  - `title: string = 'examen-2'`

### `HeaderComponent` (`src/app/header/header.component.ts`)

- **Selector**: `app-header`
- **Navigation** (`header.component.html`):
  - `/albums`, `/archives`, `/add-album`

### `FooterComponent` (`src/app/footer/footer.component.ts`)

- **Selector**: `app-footer`
- **Affichage**: “Laboratoire de photos les twins, Ghazela”

### `HomeComponent` (`src/app/home/home.component.ts`)

- **Selector**: `app-home`
- **Affichage**: image via `public/images/photo-lab.svg` (template `home.component.html`)

### `ListAlbumsComponent` (`src/app/list-albums/list-albums.component.ts`)

- **Selector**: `app-list-albums`
- **Route**: `/albums`
- **Dépendances**: `AlbumService`
- **Public**:
  - `albums: Album[] = []`
  - `errorMessage: string = ''`
  - `isLoading: boolean = true`
  - `ngOnInit()`: appelle `loadAlbums()`
  - `loadAlbums()`: charge `getAlbums()` et gère loading/erreurs
  - `deleteAlbum(id: number)`: confirme puis appelle `deleteAlbum()` et recharge la liste
- **Template**:
  - suppression: `(click)="deleteAlbum(album.id)"`
  - navigation: `[routerLink]="['/albums/photos', album.id]"`

### `ListPhotosComponent` (`src/app/list-photos/list-photos.component.ts`)

- **Selector**: `app-list-photos`
- **Route**: `/albums/photos/:id`
- **Dépendances**: `ActivatedRoute`, `PhotoService`, `AlbumService`
- **Public**:
  - `photos: Photo[] = []`
  - `album: Album | null = null`
  - `albumId: number`
  - `isLoading: boolean = true`
  - `errorMessage: string = ''`
  - `ngOnInit()`: lit `albumId` depuis l’URL, charge `album`, puis `loadPhotos()`
  - `loadPhotos()`: charge `getPhotosByAlbumId(albumId)`

### `PhotoComponent` (`src/app/photo/photo.component.ts`)

- **Selector**: `app-photo`
- **Rôle**: rendu d’une photo (image + titre)
- **Inputs**:
  - `@Input() photo!: Photo`

Exemple d’utilisation (déjà fait dans `ListPhotosComponent`) :

```html
<app-photo [photo]="photo"></app-photo>
```

### `ArchivesComponent` (`src/app/archives/archives.component.ts`)

- **Selector**: `app-archives`
- **Route**: `/archives`
- **Dépendances**: `AlbumService`
- **Public**:
  - `albums: Album[] = []`
  - `errorMessage: string = ''`
  - `isLoading: boolean = true`
  - `ngOnInit()`: charge `getArchivedAlbums()`

### `AddAlbumComponent` (`src/app/add-album/add-album.component.ts`)

- **Selector**: `app-add-album`
- **Route**: `/add-album`
- **Dépendances**: `FormBuilder`, `AlbumService`, `Router`
- **Public**:
  - `albumForm: FormGroup`
  - `albums: Album[] = []` (utilisé pour calculer le prochain `id`)
  - `lettersOrNumbersOnlyValidator(control: AbstractControl): ValidationErrors | null`
  - `minLengthIfProvidedValidator(minLength: number): (control: AbstractControl) => ValidationErrors | null`
  - `getFieldError(fieldName: string): string` (messages: “Titre obligatoire”, “Le titre…”, “Minimum 5 caractères”)
  - `onSubmit()`: construit un `Album` (`archived: 0`, `creationDate` aujourd’hui), appelle `addAlbum()`, puis navigue `/albums`

