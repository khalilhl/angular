# Examen 2 - Gestion d'albums photo numériques

Application Angular pour la gestion d'albums photo numériques.

## Caractéristiques du projet

- **Angular version** : 18 (architecture modulaire standalone)
- **Backend simulé** : json-server
- **Architecture** : Standalone components

---

## Installation et configuration

### Prérequis

- Node.js installé
- Angular CLI installé globalement

### Installation des dépendances

```bash
cd examen-2
npm install
```

### Configuration json-server

json-server est installé comme dépendance de développement. Un script npm est disponible :

```bash
npm run json-server
```

---

## Question 1 : Création des composants Header et Footer

### Objectif
Créer et afficher `HeaderComponent` et `FooterComponent` au niveau du composant racine (AppComponent) comme illustré dans la Figure 1.

---

### Étapes de réalisation

#### Étape 1 : Créer HeaderComponent

**Commande :**
```bash
ng generate component header --standalone
```

**Fichier :** `src/app/header/header.component.html`

**Contenu :**
```html
<nav>
  <a routerLink="/albums">albums</a>
  <a routerLink="/archives">archives</a>
  <a routerLink="/add-album">add album</a>
</nav>
```

**Explication :**
- Trois liens de navigation : "albums", "archives", "add album"
- Utilisation de `routerLink` pour la navigation Angular

---

#### Étape 2 : Configurer HeaderComponent

**Fichier :** `src/app/header/header.component.ts`

**Code :**
```typescript
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {

}
```

**Explication :**
- `standalone: true` : Composant autonome (modulaire)
- `imports: [RouterLink]` : Import de RouterLink pour activer la navigation

---

#### Étape 3 : Créer FooterComponent

**Commande :**
```bash
ng generate component footer --standalone
```

**Fichier :** `src/app/footer/footer.component.html`

**Contenu :**
```html
<p>Laboratoire de photos les twins, Ghazela</p>
```

**Explication :**
- Affiche le texte demandé dans le footer

---

#### Étape 4 : Intégrer dans AppComponent

**Fichier :** `src/app/app.component.html`

**Contenu :**
```html
<app-header></app-header>
<router-outlet />
<app-footer></app-footer>
```

**Fichier :** `src/app/app.component.ts`

**Code :**
```typescript
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './header/header.component';
import { FooterComponent } from './footer/footer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, FooterComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'examen-2';
}
```

**Explication :**
- Header en haut avec les liens de navigation
- Router outlet au milieu pour afficher les composants routés
- Footer en bas avec le texte du laboratoire

---

### Résultat final

✅ **HeaderComponent créé** avec trois liens :
- albums (`/albums`)
- archives (`/archives`)
- add album (`/add-album`)

✅ **FooterComponent créé** avec le texte "Laboratoire de photos les twins, Ghazela"

✅ **Intégrés dans AppComponent** - Structure complète de l'application

---

### Structure finale de AppComponent

```
┌─────────────────────────┐
│   Header (3 liens)      │
├─────────────────────────┤
│                         │
│   Router Outlet         │
│   (contenu dynamique)   │
│                         │
├─────────────────────────┤
│   Footer (texte)        │
└─────────────────────────┘
```

---

## Question 2 : Création du HomeComponent

### Objectif
Créer et afficher le composant `HomeComponent` qui :
- S'affiche au chargement de l'application
- Est situé entre le composant header et le composant footer
- Affiche une image (de votre choix)

---

### Étapes de réalisation

#### Étape 1 : Créer HomeComponent

**Commande :**
```bash
ng generate component home --standalone
```

---

#### Étape 2 : Configurer la route par défaut

**Fichier :** `src/app/app.routes.ts`

**Code :**
```typescript
import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';

export const routes: Routes = [
  { path: '', component: HomeComponent }
];
```

**Explication :**
- `path: ''` : Route par défaut qui charge `HomeComponent` au démarrage de l'application
- Le composant s'affiche automatiquement au chargement

---

#### Étape 3 : Créer le dossier assets/images

**Commande :**
```bash
mkdir src/assets
mkdir src/assets/images
```

**Explication :**
- Dossier pour stocker les images statiques
- Les fichiers dans `assets` sont accessibles via `/assets/` dans l'application

---

#### Étape 4 : Ajouter une image

**Fichier :** `src/assets/images/photo-lab.svg`

Une image SVG a été créée comme placeholder. Vous pouvez la remplacer par n'importe quelle image de votre choix.

**Note :** Si vous avez une image sur votre machine, copiez-la dans le dossier `src/assets/images/`.

---

#### Étape 5 : Créer le template HTML

**Fichier :** `src/app/home/home.component.html`

**Code :**
```html
<div class="home-container">
  <img src="/images/photo-lab.svg" alt="Laboratoire de photos les twins, Ghazela" class="home-image">
</div>
```

**Explication :**
- Utilise la balise `<img>` pour afficher l'image
- `src="/images/photo-lab.svg"` : Chemin vers l'image dans le dossier public/images
- Texte alternatif pour l'accessibilité
- Dans Angular 18, les assets sont dans `public/` et accessibles directement à la racine

---

#### Étape 6 : Ajouter les styles CSS

**Fichier :** `src/app/home/home.component.css`

**Code :**
```css
.home-container {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
  min-height: 400px;
}

.home-image {
  max-width: 100%;
  height: auto;
  border-radius: 8px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}
```

**Explication :**
- Centrage de l'image dans le conteneur
- Image responsive (s'adapte à la largeur de l'écran)
- Styles visuels (coins arrondis, ombre)

---

### Résultat final

✅ **HomeComponent créé** avec affichage d'une image

✅ **Route par défaut configurée** - Le composant s'affiche au chargement de l'application

✅ **Positionnement correct** - Le composant est situé entre header et footer via `<router-outlet />`

✅ **Image affichée** - L'image est visible dans le composant

---

### Structure des fichiers créés/modifiés

```
examen-2/
├── src/
├── public/
│   └── images/
│       └── photo-lab.svg      ✅ Créé (image placeholder)
│   └── app/
│       ├── home/
│       │   ├── home.component.ts        ✅ Créé
│       │   ├── home.component.html      ✅ Modifié (image)
│       │   └── home.component.css       ✅ Modifié (styles)
│       └── app.routes.ts                ✅ Modifié (route par défaut)
```

---

### Structure finale de AppComponent

```
┌─────────────────────────┐
│   Header (3 liens)      │
├─────────────────────────┤
│                         │
│   HomeComponent         │
│   (avec image)          │
│                         │
├─────────────────────────┤
│   Footer (texte)        │
└─────────────────────────┘
```

---

### Remplacement de l'image

Pour remplacer l'image placeholder par une image de votre choix :

1. Copiez votre image dans `public/images/`
2. Modifiez le `src` dans `home.component.html` :
   ```html
   <img src="/images/votre-image.jpg" alt="..." class="home-image">
   ```

**Note importante :** Dans Angular 18, les assets sont dans le dossier `public/`, pas `src/assets/`. Les fichiers dans `public/` sont accessibles directement à la racine (ex: `/images/photo.svg`).

---

## Question 3 : Création des modèles de données

### Objectif
Créer les classes TypeScript décrivant les modèles de données `Album` et `Photo`.

---

### Modèle Album

**Fichier :** `src/app/models/album.model.ts`

**Code :**
```typescript
export class Album {
  id!: number;
  title!: string;
  creationDate!: Date;
  archived!: number;
  coverPicture!: string;
}
```

**Propriétés :**
- `id` : Identifiant unique de l'album (number, requis)
- `title` : Titre de l'album (string, requis)
- `creationDate` : Date de création (Date, requis)
- `archived` : Statut d'archivage (number, requis) - probablement 0 ou 1
- `coverPicture` : Image de couverture de l'album (string, requis)

---

### Modèle Photo

**Fichier :** `src/app/models/photo.model.ts`

**Code :**
```typescript
export class Photo {
  id!: number;
  title!: string;
  creationDate!: Date;
  description!: string;
  source!: string;
  idAlbum!: number;
}
```

**Propriétés :**
- `id` : Identifiant unique de la photo (number, requis)
- `title` : Titre de la photo (string, requis)
- `creationDate` : Date de création (Date, requis)
- `description` : Description de la photo (string, requis)
- `source` : Chemin ou URL de la photo (string, requis)
- `idAlbum` : Identifiant de l'album auquel appartient la photo (number, requis)

---

### Structure des fichiers créés

```
examen-2/
├── src/
│   └── app/
│       └── models/
│           ├── album.model.ts      ✅ Créé
│           └── photo.model.ts      ✅ Créé
```

---

### Utilisation des modèles

Pour utiliser ces modèles dans vos composants, importez-les ainsi :

```typescript
import { Album } from './models/album.model';
import { Photo } from './models/photo.model';

// Exemple d'utilisation
const album = new Album();
album.id = 1;
album.title = 'Vacances 2024';
album.creationDate = new Date();
album.archived = 0;
album.coverPicture = '/images/cover.jpg';

const photo = new Photo();
photo.id = 1;
photo.title = 'Photo 1';
photo.creationDate = new Date();
photo.description = 'Une belle photo';
photo.source = '/images/photo1.jpg';
photo.idAlbum = 1;
```

---

## Question 4 : Création du ListAlbumsComponent

### Objectif
Créer le composant `ListAlbumsComponent` qui se charge lorsqu'on clique sur le lien "albums" dans le `HeaderComponent`.

---

### Étapes de réalisation

#### Étape 1 : Créer ListAlbumsComponent

**Commande :**
```bash
ng generate component list-albums --standalone
```

**Résultat :**
Le composant est créé avec les fichiers suivants :
- `src/app/list-albums/list-albums.component.ts`
- `src/app/list-albums/list-albums.component.html`
- `src/app/list-albums/list-albums.component.css`
- `src/app/list-albums/list-albums.component.spec.ts`

---

#### Étape 2 : Configurer la route

**Fichier :** `src/app/app.routes.ts`

**Code :**
```typescript
import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { ListAlbumsComponent } from './list-albums/list-albums.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'albums', component: ListAlbumsComponent }
];
```

**Explication :**
- Ajout de la route `albums` qui charge `ListAlbumsComponent`
- Le lien dans `HeaderComponent` pointe déjà vers `/albums` via `routerLink="/albums"`

---

### Résultat final

✅ **ListAlbumsComponent créé** - Composant standalone prêt à être utilisé

✅ **Route configurée** - Route `/albums` configurée pour charger le composant

✅ **Navigation fonctionnelle** - Clic sur "albums" dans le header charge `ListAlbumsComponent`

✅ **Affichage correct** - Le composant s'affiche entre le header et le footer via `<router-outlet />`

---

### Structure des fichiers créés

```
examen-2/
├── src/
│   └── app/
│       ├── list-albums/
│       │   ├── list-albums.component.ts      ✅ Créé
│       │   ├── list-albums.component.html    ✅ Créé
│       │   └── list-albums.component.css     ✅ Créé
│       └── app.routes.ts                     ✅ Modifié (route albums)
```

---

### Fonctionnement

1. **Clic sur "albums"** dans le header → Navigation vers `/albums`
2. **Route détectée** → Angular charge `ListAlbumsComponent`
3. **Affichage** → Le composant s'affiche dans `<router-outlet />` entre header et footer

---

## Question 5 : Affichage de la liste des albums

### Objectif
Afficher la liste des albums dans `ListAlbumsComponent` avec pour chaque album la photo de couverture et le titre, en récupérant les données depuis json-server.

---

### Étapes de réalisation

#### Étape 1 : Configurer HttpClient

**Fichier :** `src/app/app.config.ts`

**Code :**
```typescript
import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }), 
    provideRouter(routes),
    provideHttpClient()
  ]
};
```

**Explication :**
- Import de `provideHttpClient()` depuis `@angular/common/http`
- Ajout dans le tableau `providers` pour activer HttpClient dans toute l'application

---

#### Étape 2 : Créer AlbumService

**Commande :**
```bash
ng generate service services/album
```

**Fichier :** `src/app/services/album.service.ts`

**Code :**
```typescript
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Album } from '../models/album.model';

@Injectable({
  providedIn: 'root'
})
export class AlbumService {
  private apiUrl = 'http://localhost:3000/albums';

  constructor(private http: HttpClient) { }

  getAlbums(): Observable<Album[]> {
    return this.http.get<Album[]>(this.apiUrl);
  }
}
```

**Explication :**
- `apiUrl` : URL de l'endpoint json-server pour les albums
- `getAlbums()` : Méthode qui retourne un Observable contenant la liste des albums
- Utilisation de `HttpClient` pour faire une requête GET vers l'API

---

#### Étape 3 : Modifier ListAlbumsComponent

**Fichier :** `src/app/list-albums/list-albums.component.ts`

**Code :**
```typescript
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Album } from '../models/album.model';
import { AlbumService } from '../services/album.service';

@Component({
  selector: 'app-list-albums',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './list-albums.component.html',
  styleUrl: './list-albums.component.css'
})
export class ListAlbumsComponent implements OnInit {
  albums: Album[] = [];

  constructor(private albumService: AlbumService) { }

  ngOnInit(): void {
    this.albumService.getAlbums().subscribe({
      next: (data) => {
        this.albums = data;
      },
      error: (error) => {
        console.error('Erreur lors du chargement des albums:', error);
      }
    });
  }
}
```

**Explication :**
- `albums: Album[]` : Tableau pour stocker les albums récupérés
- Injection de `AlbumService` dans le constructeur
- `ngOnInit()` : Appelle le service au chargement du composant
- `subscribe()` : Traite la réponse de l'API (succès ou erreur)

---

#### Étape 4 : Créer le template HTML

**Fichier :** `src/app/list-albums/list-albums.component.html`

**Code :**
```html
<div class="albums-container">
  @for (album of albums; track album.id) {
    <div class="album-item">
      <img [src]="album.coverPicture" [alt]="album.title" class="album-cover">
      <h3 class="album-title">{{ album.title }}</h3>
    </div>
  }
</div>
```

**Explication :**
- `@for` : Directive pour itérer sur les albums
- `[src]="album.coverPicture"` : Liaison de propriété pour l'image de couverture
- `[alt]="album.title"` : Texte alternatif avec le titre de l'album
- `{{ album.title }}` : Affichage du titre sous l'image

---

#### Étape 5 : Ajouter les styles CSS

**Fichier :** `src/app/list-albums/list-albums.component.css`

**Code :**
```css
.albums-container {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 20px;
  padding: 20px;
}

.album-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}

.album-cover {
  width: 100%;
  height: 200px;
  object-fit: cover;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.album-title {
  margin: 0;
  font-size: 18px;
  text-align: center;
  color: #333;
}
```

**Explication :**
- Grille responsive pour afficher les albums
- Images de couverture avec hauteur fixe et `object-fit: cover`
- Titre centré sous chaque image

---

#### Étape 6 : Créer le fichier db.json

**Fichier :** `db.json` (à la racine du projet)

**Contenu :**
```json
{
  "albums": [
    {
      "id": 1,
      "title": "Eté 2023",
      "creationDate": "2023-06-01",
      "archived": 0,
      "coverPicture": "/images/ete2023.jpg"
    },
    {
      "id": 2,
      "title": "Aid 20234",
      "creationDate": "2024-04-10",
      "archived": 0,
      "coverPicture": "/images/aid2024.jpg"
    },
    {
      "id": 3,
      "title": "Anniversaire Mai 2024",
      "creationDate": "2024-05-15",
      "archived": 0,
      "coverPicture": "/images/anniversaire.jpg"
    }
  ],
  "photos": []
}
```

**Explication :**
- Tableau `albums` avec 3 albums exemple
- Chaque album contient : id, title, creationDate, archived, coverPicture
- Tableau `photos` vide (sera rempli plus tard)

---

### Résultat final

✅ **HttpClient configuré** - Disponible dans toute l'application

✅ **AlbumService créé** - Service pour communiquer avec l'API json-server

✅ **ListAlbumsComponent fonctionnel** - Récupère et affiche les albums depuis l'API

✅ **Affichage conforme** - Pour chaque album : photo de couverture + titre

✅ **db.json créé** - Fichier de base de données avec des albums exemple

---

### Structure des fichiers créés/modifiés

```
examen-2/
├── db.json                              ✅ Créé (données albums)
├── public/
│   └── images/
│       ├── ete2023.jpg                  ✅ Créé (image placeholder)
│       ├── aid2024.jpg                  ✅ Créé (image placeholder)
│       └── anniversaire.jpg             ✅ Créé (image placeholder)
├── src/
│   └── app/
│       ├── services/
│       │   └── album.service.ts         ✅ Créé
│       ├── list-albums/
│       │   ├── list-albums.component.ts     ✅ Modifié
│       │   ├── list-albums.component.html   ✅ Modifié
│       │   └── list-albums.component.css    ✅ Modifié
│       └── app.config.ts                ✅ Modifié (HttpClient)
```

---

### Affichage attendu

Lorsque vous accédez à `/albums`, vous devriez voir une grille d'albums avec :
- Image de couverture de chaque album
- Titre de l'album sous l'image

---

### Prérequis

**Important :** json-server doit être démarré avant d'accéder à la page :

```bash
npm run json-server
```

Le serveur json-server doit être accessible sur `http://localhost:3000`

---

## Question 6 : Création et routage du composant ArchivesComponent

### Objectif
En cliquant sur le lien « archives » du composant HeaderComponent, le composant ArchivesComponent doit être chargé.

---

### Étapes de réalisation

#### Étape 1 : Créer ArchivesComponent

**Commande :**
```bash
ng generate component archives --standalone
```

**Fichiers créés :**
- `src/app/archives/archives.component.ts`
- `src/app/archives/archives.component.html`
- `src/app/archives/archives.component.css`
- `src/app/archives/archives.component.spec.ts`

---

#### Étape 2 : Configurer la route `/archives`

**Fichier :** `src/app/app.routes.ts`

**Code :**
```typescript
import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { ListAlbumsComponent } from './list-albums/list-albums.component';
import { ArchivesComponent } from './archives/archives.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'albums', component: ListAlbumsComponent },
  { path: 'archives', component: ArchivesComponent }
];
```

**Explication :**
- Import de `ArchivesComponent`
- Ajout de la route `{ path: 'archives', component: ArchivesComponent }`
- Le lien "archives" dans `HeaderComponent` pointe déjà vers `/archives` via `routerLink="/archives"`

---

### Résultat final

✅ **ArchivesComponent créé** - Composant standalone généré

✅ **Route configurée** - `/archives` charge `ArchivesComponent`

✅ **Navigation fonctionnelle** - Le lien "archives" dans le header charge le composant

---

## Question 7 : Affichage des albums archivés

### Objectif
Au chargement du composant ArchivesComponent, les albums archivés (l'attribut `archived` égal à 1) contenus dans le fichier db.json sont affichés.

---

### Étapes de réalisation

#### Étape 1 : Ajouter la méthode getArchivedAlbums dans AlbumService

**Fichier :** `src/app/services/album.service.ts`

**Code :**
```typescript
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Album } from '../models/album.model';

@Injectable({
  providedIn: 'root'
})
export class AlbumService {
  private apiUrl = 'http://localhost:3000/albums';

  constructor(private http: HttpClient) { }

  getAlbums(): Observable<Album[]> {
    return this.http.get<Album[]>(this.apiUrl);
  }

  getArchivedAlbums(): Observable<Album[]> {
    return this.http.get<Album[]>(`${this.apiUrl}?archived=1`);
  }
}
```

**Explication :**
- `getArchivedAlbums()` : Utilise un paramètre de requête `?archived=1` pour filtrer les albums archivés
- json-server filtre automatiquement les résultats selon les paramètres de requête

---

#### Étape 2 : Implémenter ArchivesComponent

**Fichier :** `src/app/archives/archives.component.ts`

**Code :**
```typescript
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
```

**Explication :**
- `albums: Album[]` : Tableau pour stocker les albums archivés
- Injection de `AlbumService` dans le constructeur
- `ngOnInit()` : Appelle `getArchivedAlbums()` au chargement du composant
- Gestion des états : `isLoading` et `errorMessage` pour améliorer l'expérience utilisateur

---

#### Étape 3 : Créer le template HTML

**Fichier :** `src/app/archives/archives.component.html`

**Code :**
```html
<h1>Albums Archivés</h1>
@if (isLoading) {
  <div class="loading">Chargement des albums archivés...</div>
} @else if (errorMessage) {
  <div class="error">{{ errorMessage }}</div>
} @else {
  <div class="albums-container">
    @if (albums.length === 0) {
      <p>Aucun album archivé disponible</p>
    } @else {
      @for (album of albums; track album.id) {
        <div class="album-item">
          <img [src]="album.coverPicture" [alt]="album.title" class="album-cover">
          <h3 class="album-title">{{ album.title }}</h3>
        </div>
      }
    }
  </div>
}
```

**Explication :**
- Affichage conditionnel selon l'état (`isLoading`, `errorMessage`, `albums`)
- Grille d'albums similaire à `ListAlbumsComponent`
- Affichage de l'image de couverture et du titre pour chaque album archivé

---

#### Étape 4 : Ajouter les styles CSS

**Fichier :** `src/app/archives/archives.component.css`

**Code :**
```css
.loading {
  text-align: center;
  padding: 50px;
  font-size: 18px;
  color: #666;
}

.error {
  text-align: center;
  padding: 50px;
  color: red;
  font-size: 16px;
  background-color: #ffe6e6;
  margin: 20px;
  border-radius: 5px;
  border: 1px solid #ff9999;
}

h1 {
  padding: 20px;
  margin: 0;
  font-size: 28px;
  color: #333;
}

.albums-container {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 20px;
  padding: 20px;
}

.album-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}

.album-cover {
  width: 100%;
  height: 200px;
  object-fit: cover;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.album-title {
  margin: 0;
  font-size: 18px;
  text-align: center;
  color: #333;
}
```

---

#### Étape 5 : Ajouter des albums archivés dans db.json

**Fichier :** `db.json`

**Exemple :**
```json
{
  "albums": [
    {
      "id": 1,
      "title": "Eté 2023",
      "creationDate": "2023-06-01",
      "archived": 0,
      "coverPicture": "assets/images/ete2023.svg"
    },
    {
      "id": 4,
      "title": "Vacances 2022",
      "creationDate": "2022-08-01",
      "archived": 1,
      "coverPicture": "assets/images/ete2023.svg"
    },
    {
      "id": 5,
      "title": "Noël 2023",
      "creationDate": "2023-12-25",
      "archived": 1,
      "coverPicture": "assets/images/aid2024.svg"
    }
  ]
}
```

**Explication :**
- Albums avec `archived: 1` sont considérés comme archivés
- Albums avec `archived: 0` sont des albums actifs

---

### Résultat final

✅ **Méthode getArchivedAlbums()** - Filtrer les albums archivés via l'API

✅ **ArchivesComponent fonctionnel** - Charge et affiche uniquement les albums archivés

✅ **Affichage conforme** - Grille d'albums avec photo de couverture et titre

✅ **db.json mis à jour** - Albums archivés avec `archived: 1`

---

### Structure des fichiers créés/modifiés

```
examen-2/
├── db.json                                    ✅ Modifié (albums archivés ajoutés)
└── src/
    └── app/
        ├── archives/
        │   ├── archives.component.ts          ✅ Créé
        │   ├── archives.component.html        ✅ Créé
        │   └── archives.component.css         ✅ Créé
        ├── services/
        │   └── album.service.ts               ✅ Modifié (getArchivedAlbums)
        └── app.routes.ts                      ✅ Modifié (route /archives)
```

---

### Affichage attendu

Lorsque vous accédez à `/archives`, vous devriez voir :
- Un titre "Albums Archivés"
- Une grille d'albums avec uniquement les albums ayant `archived: 1`
- Pour chaque album : image de couverture + titre
- Message si aucun album archivé n'est trouvé

---

## Question 9 : Formulaire d'ajout d'album avec validations

### Objectif
Créer un formulaire pour ajouter un album avec des validations spécifiques sur les champs "Titre" et "Photo de couverture".

---

### Contraintes de validation

#### Champ "Titre" :
- **Obligatoire** : Le champ doit être rempli
- **Format** : Ne doit contenir que des lettres ou des chiffres
- **Messages d'erreur** :
  - "Titre obligatoire" si le champ est vide
  - "Le titre ne doit contenir que des lettres ou des chiffres" si le format est incorrect

#### Champ "Photo de couverture" :
- **Optionnel** : Le champ n'est pas obligatoire
- **Si rempli** : Doit contenir au moins 5 caractères
- **Message d'erreur** :
  - "Minimum 5 caractères" si le champ est rempli mais contient moins de 5 caractères

---

### Étapes de réalisation

#### Étape 1 : Créer AddAlbumComponent

**Commande :**
```bash
ng generate component add-album --standalone
```

---

#### Étape 2 : Configurer la route

**Fichier :** `src/app/app.routes.ts`

**Code :**
```typescript
import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { ListAlbumsComponent } from './list-albums/list-albums.component';
import { ArchivesComponent } from './archives/archives.component';
import { AddAlbumComponent } from './add-album/add-album.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'albums', component: ListAlbumsComponent },
  { path: 'archives', component: ArchivesComponent },
  { path: 'add-album', component: AddAlbumComponent }
];
```

---

#### Étape 3 : Créer le formulaire réactif avec validations

**Fichier :** `src/app/add-album/add-album.component.ts`

**Code :**
```typescript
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
      // Logique d'ajout (voir Question 10)
    }
  }
}
```

**Explication :**
- `lettersOrNumbersOnlyValidator` : Validateur personnalisé utilisant une regex pour vérifier que le titre ne contient que des lettres ou des chiffres
- `minLengthIfProvidedValidator` : Validateur personnalisé qui vérifie la longueur minimale uniquement si le champ est rempli
- `getFieldError` : Méthode pour afficher les messages d'erreur appropriés

---

#### Étape 4 : Créer le template HTML

**Fichier :** `src/app/add-album/add-album.component.html`

**Code :**
```html
<h1>Ajouter un album</h1>
<form [formGroup]="albumForm" (ngSubmit)="onSubmit()">
  <div class="form-group">
    <label for="title">Titre</label>
    <input 
      type="text" 
      id="title" 
      formControlName="title" 
      class="form-control"
      [class.error]="albumForm.get('title')?.invalid && (albumForm.get('title')?.dirty || albumForm.get('title')?.touched)">
    @if (getFieldError('title')) {
      <div class="error-message">{{ getFieldError('title') }}</div>
    }
  </div>

  <div class="form-group">
    <label for="coverPicture">Photo de couverture</label>
    <input 
      type="text" 
      id="coverPicture" 
      formControlName="coverPicture" 
      class="form-control"
      [class.error]="albumForm.get('coverPicture')?.invalid && (albumForm.get('coverPicture')?.dirty || albumForm.get('coverPicture')?.touched)">
    @if (getFieldError('coverPicture')) {
      <div class="error-message">{{ getFieldError('coverPicture') }}</div>
    }
  </div>

  <button type="submit" [disabled]="albumForm.invalid" class="btn-submit">Ajouter</button>
</form>
```

**Explication :**
- `[formGroup]="albumForm"` : Liaison du formulaire réactif
- `formControlName` : Liaison des champs aux contrôles du formulaire
- `[class.error]` : Ajout d'une classe CSS si le champ est invalide
- `@if (getFieldError('title'))` : Affichage conditionnel des messages d'erreur
- `[disabled]="albumForm.invalid"` : Désactivation du bouton si le formulaire est invalide

---

#### Étape 5 : Ajouter les styles CSS

**Fichier :** `src/app/add-album/add-album.component.css`

**Code :**
```css
h1 {
  padding: 20px;
  margin: 0;
  font-size: 28px;
  color: #333;
}

form {
  max-width: 500px;
  margin: 20px auto;
  padding: 20px;
  border: 1px solid #ddd;
  border-radius: 8px;
  background-color: #fff;
}

.form-group {
  margin-bottom: 20px;
}

label {
  display: block;
  margin-bottom: 8px;
  font-weight: bold;
  color: #333;
}

.form-control {
  width: 100%;
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 4px;
  font-size: 14px;
  box-sizing: border-box;
}

.form-control.error {
  border-color: #dc3545;
}

.error-message {
  color: #dc3545;
  font-size: 0.875rem;
  margin-top: 5px;
}

.btn-submit {
  width: 100%;
  padding: 12px;
  background-color: #007bff;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
}

.btn-submit:disabled {
  background-color: #ccc;
  cursor: not-allowed;
}
```

---

### Résultat final

✅ **Formulaire réactif créé** - Formulaire avec FormBuilder et validations

✅ **Validations implémentées** :
- Titre obligatoire et format vérifié (lettres/chiffres uniquement)
- Photo de couverture optionnelle avec minimum 5 caractères si remplie

✅ **Messages d'erreur affichés** - Messages spécifiques pour chaque type d'erreur

✅ **Bouton désactivé** - Le bouton "Ajouter" est désactivé si le formulaire est invalide

---

## Question 10 : Logique d'ajout d'album

### Objectif
Lorsque le formulaire est valide et que le bouton "Ajouter" est cliqué, l'album doit être ajouté à `db.json` avec :
- Un `id` auto-incrémenté
- Un attribut `archived` égal à `0`
- Un attribut `creationDate` égal à la date d'aujourd'hui

---

### Étapes de réalisation

#### Étape 1 : Ajouter la méthode addAlbum dans AlbumService

**Fichier :** `src/app/services/album.service.ts`

**Code :**
```typescript
addAlbum(album: Album): Observable<Album> {
  return this.http.post<Album>(this.apiUrl, album);
}
```

**Explication :**
- `post<Album>` : Requête HTTP POST pour créer un nouvel album
- json-server génère automatiquement un ID si non fourni, mais nous calculons l'ID manuellement pour plus de contrôle

---

#### Étape 2 : Implémenter la méthode onSubmit

**Fichier :** `src/app/add-album/add-album.component.ts`

**Code complet de la méthode `onSubmit` :**
```typescript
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
```

**Explication détaillée :**

1. **Calcul de l'ID auto-incrémenté** :
   ```typescript
   const maxId = this.albums.length > 0 
     ? Math.max(...this.albums.map(a => a.id)) 
     : 0;
   const nextId = maxId + 1;
   ```
   - Récupère le maximum des IDs existants
   - Ajoute 1 pour obtenir le prochain ID

2. **Date d'aujourd'hui** :
   ```typescript
   const today = new Date();
   const creationDate = today.toISOString().split('T')[0];
   ```
   - Crée un objet Date avec la date actuelle
   - Convertit au format ISO (YYYY-MM-DD) en prenant seulement la partie date

3. **Création de l'objet Album** :
   ```typescript
   const newAlbum: Album = {
     id: nextId,
     title: formValue.title,
     creationDate: creationDate,
     archived: 0,
     coverPicture: formValue.coverPicture || ''
   };
   ```
   - `id` : ID auto-incrémenté calculé
   - `archived` : Toujours `0` pour les nouveaux albums
   - `creationDate` : Date du jour au format YYYY-MM-DD
   - `coverPicture` : Valeur du formulaire ou chaîne vide si non rempli

4. **Envoi à l'API** :
   - Appelle `albumService.addAlbum(newAlbum)`
   - Affiche un message de succès
   - Réinitialise le formulaire
   - Redirige vers `/albums`

---

### Résultat final

✅ **ID auto-incrémenté** - Calcul automatique du prochain ID disponible

✅ **archived = 0** - Nouveaux albums créés avec `archived: 0`

✅ **creationDate = date d'aujourd'hui** - Date automatiquement définie au format YYYY-MM-DD

✅ **Ajout dans db.json** - L'album est ajouté via l'API json-server

✅ **Redirection** - Après ajout réussi, redirection vers la liste des albums

---

### Structure des fichiers créés/modifiés

```
examen-2/
└── src/
    └── app/
        ├── add-album/
        │   ├── add-album.component.ts          ✅ Créé
        │   ├── add-album.component.html        ✅ Créé
        │   └── add-album.component.css         ✅ Créé
        ├── services/
        │   └── album.service.ts                ✅ Modifié (addAlbum)
        └── app.routes.ts                       ✅ Modifié (route /add-album)
```

---

### Exemple d'album ajouté dans db.json

```json
{
  "id": 6,
  "title": "Vacances2024",
  "creationDate": "2024-12-20",
  "archived": 0,
  "coverPicture": "assets/images/vacances.svg"
}
```

---

### Fonctionnalités complètes

✅ **Validation en temps réel** - Les erreurs s'affichent lorsque l'utilisateur modifie les champs

✅ **Bouton désactivé** - Impossible de soumettre un formulaire invalide

✅ **Messages d'erreur clairs** - Messages spécifiques pour chaque type d'erreur

✅ **Gestion d'erreurs** - Gestion des erreurs API avec messages utilisateur

✅ **Expérience utilisateur** - Redirection automatique après ajout réussi

---

## Question 11 : Suppression d'un album

### Objectif
Ajouter un bouton "supprimer" devant chaque album. En cliquant dessus, seul l'album correspondant est supprimé du fichier db.json (les photos associées ne sont pas supprimées).

---

### Étapes de réalisation

#### Étape 1 : Ajouter la méthode deleteAlbum dans AlbumService

**Fichier :** `src/app/services/album.service.ts`

**Code :**
```typescript
deleteAlbum(id: number): Observable<void> {
  return this.http.delete<void>(`${this.apiUrl}/${id}`);
}
```

**Explication :**
- `delete<void>` : Requête HTTP DELETE pour supprimer un album par son ID
- Seul l'album est supprimé, les photos associées restent intactes dans db.json

---

#### Étape 2 : Modifier ListAlbumsComponent

**Fichier :** `src/app/list-albums/list-albums.component.ts`

**Code :**
```typescript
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
```

**Explication :**
- `deleteAlbum(id)` : Méthode pour supprimer un album
- Confirmation avant suppression avec `confirm()`
- Rechargement de la liste après suppression réussie
- Import de `RouterLink` pour la navigation (Question 12)

---

#### Étape 3 : Ajouter le bouton supprimer dans le template

**Fichier :** `src/app/list-albums/list-albums.component.html`

**Code :**
```html
<div class="album-item">
  <button class="btn-delete" (click)="deleteAlbum(album.id)">supprimer</button>
  <img [src]="album.coverPicture" [alt]="album.title" class="album-cover">
  <h3 class="album-title">{{ album.title }}</h3>
</div>
```

---

#### Étape 4 : Ajouter les styles CSS pour le bouton

**Fichier :** `src/app/list-albums/list-albums.component.css`

**Code :**
```css
.album-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  position: relative;
}

.btn-delete {
  position: absolute;
  top: 10px;
  left: 10px;
  background-color: #dc3545;
  color: white;
  border: none;
  padding: 6px 12px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 12px;
  z-index: 10;
  transition: background-color 0.3s;
}

.btn-delete:hover {
  background-color: #c82333;
}
```

**Explication :**
- Positionnement absolu pour placer le bouton en haut à gauche de chaque album
- Style rouge pour indiquer une action destructive
- Effet hover pour améliorer l'UX

---

### Résultat final

✅ **Bouton supprimer** - Affiché devant chaque album

✅ **Confirmation avant suppression** - Dialog de confirmation avant la suppression

✅ **Suppression via API** - L'album est supprimé de db.json via json-server

✅ **Photos conservées** - Les photos associées restent dans db.json

✅ **Mise à jour automatique** - La liste est rechargée après suppression

---

## Question 12 : Affichage des photos d'un album

### Objectif
Dans le composant `listAlbumsComponent`, en cliquant sur le titre d'un album, l'id de cet album est envoyé dans l'URL vers le composant `listPhotosComponent` (à créer) qui sera chargé en affichant les photos associées à cet album.

---

### Étapes de réalisation

#### Étape 1 : Créer PhotoService

**Commande :**
```bash
ng generate service services/photo
```

**Fichier :** `src/app/services/photo.service.ts`

**Code :**
```typescript
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Photo } from '../models/photo.model';

@Injectable({
  providedIn: 'root'
})
export class PhotoService {
  private apiUrl = 'http://localhost:3000/photos';

  constructor(private http: HttpClient) { }

  getPhotosByAlbumId(albumId: number): Observable<Photo[]> {
    return this.http.get<Photo[]>(`${this.apiUrl}?idAlbum=${albumId}`);
  }
}
```

**Explication :**
- `getPhotosByAlbumId()` : Filtre les photos par `idAlbum` via un paramètre de requête
- json-server filtre automatiquement selon les paramètres de requête

---

#### Étape 2 : Mettre à jour le modèle Photo

**Fichier :** `src/app/models/photo.model.ts`

**Code :**
```typescript
export interface Photo {
  id: number;
  title: string;
  creationDate: string; // Format: "YYYY-MM-DD"
  description: string;
  source: string; // URL or path to the image
  idAlbum: number;
}
```

**Explication :**
- Conversion en `interface` pour correspondre au JSON
- `creationDate` en `string` plutôt que `Date`

---

#### Étape 3 : Créer ListPhotosComponent

**Commande :**
```bash
ng generate component list-photos --standalone
```

---

#### Étape 4 : Implémenter ListPhotosComponent

**Fichier :** `src/app/list-photos/list-photos.component.ts`

**Code :**
```typescript
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Photo } from '../models/photo.model';
import { Album } from '../models/album.model';
import { PhotoService } from '../services/photo.service';
import { AlbumService } from '../services/album.service';

@Component({
  selector: 'app-list-photos',
  standalone: true,
  imports: [CommonModule, RouterLink],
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
```

**Explication :**
- `ActivatedRoute` : Pour récupérer l'ID depuis l'URL
- `route.snapshot.paramMap.get('id')` : Récupère l'ID du paramètre d'URL
- Charge l'album pour afficher son titre
- Charge les photos associées à cet album

---

#### Étape 5 : Créer le template HTML

**Fichier :** `src/app/list-photos/list-photos.component.html`

**Code :**
```html
@if (isLoading) {
  <div class="loading">Chargement des photos...</div>
} @else {
  @if (album) {
    <div class="album-header">
      <a [routerLink]="['/albums']" class="back-link">← Retour aux albums</a>
      <h2 class="album-title">{{ album.title }}</h2>
    </div>
  }
  
  @if (errorMessage) {
    <div class="error">{{ errorMessage }}</div>
  } @else {
    <div class="photos-container">
      @if (photos.length === 0) {
        <p class="no-photos">Aucune photo dans cet album</p>
      } @else {
        @for (photo of photos; track photo.id) {
          <div class="photo-item">
            <img [src]="photo.source" [alt]="photo.title" class="photo-image">
            <p class="photo-caption">{{ photo.title }}</p>
          </div>
        }
      }
    </div>
  }
}
```

**Explication :**
- Affichage du titre de l'album
- Lien de retour vers la liste des albums
- Grille de photos avec titre sous chaque image
- Message si aucune photo n'est trouvée

---

#### Étape 6 : Ajouter les styles CSS

**Fichier :** `src/app/list-photos/list-photos.component.css`

**Code :**
```css
.photos-container {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
  padding: 20px;
}

.photo-item {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.photo-image {
  width: 100%;
  height: 250px;
  object-fit: cover;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.photo-caption {
  margin: 0;
  font-size: 14px;
  color: #333;
  text-align: center;
}
```

---

#### Étape 7 : Configurer la route avec paramètre

**Fichier :** `src/app/app.routes.ts`

**Code :**
```typescript
import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { ListAlbumsComponent } from './list-albums/list-albums.component';
import { ArchivesComponent } from './archives/archives.component';
import { AddAlbumComponent } from './add-album/add-album.component';
import { ListPhotosComponent } from './list-photos/list-photos.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'albums', component: ListAlbumsComponent },
  { path: 'albums/photos/:id', component: ListPhotosComponent },
  { path: 'archives', component: ArchivesComponent },
  { path: 'add-album', component: AddAlbumComponent }
];
```

**Explication :**
- `:id` : Paramètre dynamique dans l'URL
- Route : `/albums/photos/1` où `1` est l'ID de l'album

---

#### Étape 8 : Rendre le titre cliquable dans ListAlbumsComponent

**Fichier :** `src/app/list-albums/list-albums.component.html`

**Code :**
```html
<h3 class="album-title">
  <a [routerLink]="['/albums/photos', album.id]">{{ album.title }}</a>
</h3>
```

**CSS :**
```css
.album-title a {
  color: #333;
  text-decoration: none;
  cursor: pointer;
}

.album-title a:hover {
  color: #007bff;
  text-decoration: underline;
}
```

**Explication :**
- `[routerLink]="['/albums/photos', album.id]"` : Navigation vers la route avec l'ID de l'album
- Le titre devient un lien cliquable

---

#### Étape 9 : Ajouter la méthode getAlbumById dans AlbumService

**Fichier :** `src/app/services/album.service.ts`

**Code :**
```typescript
getAlbumById(id: number): Observable<Album> {
  return this.http.get<Album>(`${this.apiUrl}/${id}`);
}
```

---

### Résultat final

✅ **Titre cliquable** - Cliquer sur le titre d'un album navigue vers `/albums/photos/:id`

✅ **ListPhotosComponent créé** - Composant pour afficher les photos d'un album

✅ **Route avec paramètre** - Route configurée : `/albums/photos/:id`

✅ **Affichage des photos** - Photos associées à l'album affichées en grille

✅ **Affichage du titre de l'album** - Le titre de l'album est affiché en haut de la page

✅ **Lien de retour** - Lien pour revenir à la liste des albums

---

### Structure des fichiers créés/modifiés

```
examen-2/
├── db.json                                    ✅ Modifié (photos ajoutées)
└── src/
    └── app/
        ├── list-photos/
        │   ├── list-photos.component.ts       ✅ Créé
        │   ├── list-photos.component.html     ✅ Créé
        │   └── list-photos.component.css      ✅ Créé
        ├── services/
        │   └── photo.service.ts               ✅ Créé
        ├── list-albums/
        │   ├── list-albums.component.ts       ✅ Modifié
        │   ├── list-albums.component.html     ✅ Modifié
        │   └── list-albums.component.css      ✅ Modifié
        ├── services/
        │   └── album.service.ts               ✅ Modifié (deleteAlbum, getAlbumById)
        ├── models/
        │   └── photo.model.ts                 ✅ Modifié (interface)
        └── app.routes.ts                      ✅ Modifié (route /albums/photos/:id)
```

---

### Exemple de données dans db.json

```json
{
  "photos": [
    {
      "id": 1,
      "title": "First swim",
      "creationDate": "2024-05-15",
      "description": "Première baignade du bébé",
      "source": "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=400",
      "idAlbum": 3
    },
    {
      "id": 2,
      "title": "Pic Nic Tabarka",
      "creationDate": "2024-05-16",
      "description": "Pique-nique à Tabarka",
      "source": "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=400",
      "idAlbum": 3
    }
  ]
}
```

---

### Fonctionnalités complètes

✅ **Navigation par URL** - L'ID de l'album est passé dans l'URL

✅ **Filtrage des photos** - Seules les photos de l'album sélectionné sont affichées

✅ **Affichage responsive** - Grille adaptative pour les photos

✅ **Gestion des erreurs** - Messages d'erreur en cas de problème

✅ **Expérience utilisateur** - Lien de retour, titre de l'album visible

---

## Question 13 : Création du composant PhotoComponent

### Objectif
Créer un composant `photoComponent` dont le rôle est d'afficher les informations d'une photo envoyée depuis son composant parent. Dans le composant `listPhotosComponent`, chaque photo affichée est décrite par le composant `photoComponent`.

---

### Étapes de réalisation

#### Étape 1 : Créer PhotoComponent

**Commande :**
```bash
ng generate component photo --standalone
```

---

#### Étape 2 : Implémenter PhotoComponent avec @Input()

**Fichier :** `src/app/photo/photo.component.ts`

**Code :**
```typescript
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
```

**Explication :**
- `@Input() photo!: Photo` : Décorateur `@Input()` pour recevoir les données d'une photo depuis le composant parent
- Le composant reçoit un objet `Photo` complet et l'affiche

---

#### Étape 3 : Créer le template HTML

**Fichier :** `src/app/photo/photo.component.html`

**Code :**
```html
<div class="photo-item">
  <img [src]="photo.source" [alt]="photo.title" class="photo-image">
  <p class="photo-caption">{{ photo.title }}</p>
</div>
```

**Explication :**
- Affichage de l'image avec `[src]="photo.source"`
- Affichage du titre avec `{{ photo.title }}`
- Structure encapsulée dans un `div` pour le style

---

#### Étape 4 : Ajouter les styles CSS

**Fichier :** `src/app/photo/photo.component.css`

**Code :**
```css
.photo-item {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.photo-image {
  width: 100%;
  height: 250px;
  object-fit: cover;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.photo-caption {
  margin: 0;
  font-size: 14px;
  color: #333;
  text-align: center;
}
```

---

#### Étape 5 : Modifier ListPhotosComponent pour utiliser PhotoComponent

**Fichier :** `src/app/list-photos/list-photos.component.ts`

**Modifications :**
```typescript
import { PhotoComponent } from '../photo/photo.component';

@Component({
  selector: 'app-list-photos',
  standalone: true,
  imports: [CommonModule, RouterLink, PhotoComponent], // Ajouter PhotoComponent
  templateUrl: './list-photos.component.html',
  styleUrl: './list-photos.component.css'
})
```

---

#### Étape 6 : Modifier le template de ListPhotosComponent

**Fichier :** `src/app/list-photos/list-photos.component.html`

**Code avant :**
```html
@for (photo of photos; track photo.id) {
  <div class="photo-item">
    <img [src]="photo.source" [alt]="photo.title" class="photo-image">
    <p class="photo-caption">{{ photo.title }}</p>
  </div>
}
```

**Code après :**
```html
@for (photo of photos; track photo.id) {
  <app-photo [photo]="photo"></app-photo>
}
```

**Explication :**
- Remplacement du code HTML direct par l'utilisation du composant `app-photo`
- Liaison de propriété `[photo]="photo"` pour passer les données de la photo au composant enfant
- Le composant `PhotoComponent` affiche maintenant chaque photo de manière réutilisable

---

#### Étape 7 : Nettoyer les styles de ListPhotosComponent

**Fichier :** `src/app/list-photos/list-photos.component.css`

**Supprimer :**
```css
.photo-item { ... }
.photo-image { ... }
.photo-caption { ... }
```

Ces styles sont maintenant dans `photo.component.css`

---

### Résultat final

✅ **PhotoComponent créé** - Composant standalone pour afficher une photo

✅ **@Input() implémenté** - Réception des données de photo depuis le parent

✅ **ListPhotosComponent refactorisé** - Utilise maintenant `PhotoComponent` au lieu d'afficher directement les photos

✅ **Code réutilisable** - Le composant `PhotoComponent` peut être réutilisé ailleurs dans l'application

✅ **Séparation des responsabilités** - Chaque composant a une responsabilité claire

---

### Structure des fichiers créés/modifiés

```
examen-2/
└── src/
    └── app/
        ├── photo/
        │   ├── photo.component.ts          ✅ Créé
        │   ├── photo.component.html        ✅ Créé
        │   └── photo.component.css         ✅ Créé
        └── list-photos/
            ├── list-photos.component.ts    ✅ Modifié (import PhotoComponent)
            ├── list-photos.component.html  ✅ Modifié (utilisation app-photo)
            └── list-photos.component.css   ✅ Modifié (styles déplacés)
```

---

### Communication Parent-Enfant

**ListPhotosComponent (Parent)** :
- Possède un tableau `photos: Photo[]`
- Itère sur ce tableau avec `@for`
- Passe chaque photo au composant enfant via `[photo]="photo"`

**PhotoComponent (Enfant)** :
- Reçoit une photo via `@Input() photo!: Photo`
- Affiche les informations de cette photo (image + titre)
- Ne connaît pas le contexte global, seulement sa propre photo

---

### Avantages de cette architecture

✅ **Réutilisabilité** - Le composant `PhotoComponent` peut être utilisé ailleurs

✅ **Maintenabilité** - Code organisé et séparé en composants logiques

✅ **Testabilité** - Chaque composant peut être testé indépendamment

✅ **Lisibilité** - Le template de `ListPhotosComponent` est plus simple et lisible

---

## Guide complet des validations de formulaires Angular

Cette section couvre tous les types de validations de formulaires qui peuvent être demandés dans l'examen.

---

### 1. Validations intégrées (Built-in Validators)

Angular fournit plusieurs validateurs intégrés disponibles dans `@angular/forms`.

#### 1.1 Validators.required

**Utilisation :** Champ obligatoire

```typescript
import { Validators } from '@angular/forms';

this.form = this.fb.group({
  title: ['', Validators.required]
});
```

**Message d'erreur :**
```typescript
getFieldError(fieldName: string): string {
  const field = this.form.get(fieldName);
  if (field?.hasError('required')) {
    return 'Ce champ est obligatoire';
  }
  return '';
}
```

---

#### 1.2 Validators.minLength

**Utilisation :** Longueur minimale

```typescript
this.form = this.fb.group({
  password: ['', [Validators.required, Validators.minLength(8)]]
});
```

**Message d'erreur :**
```typescript
if (field?.hasError('minlength')) {
  const requiredLength = field.errors?.['minlength']?.requiredLength;
  return `Minimum ${requiredLength} caractères requis`;
}
```

---

#### 1.3 Validators.maxLength

**Utilisation :** Longueur maximale

```typescript
this.form = this.fb.group({
  description: ['', [Validators.required, Validators.maxLength(200)]]
});
```

**Message d'erreur :**
```typescript
if (field?.hasError('maxlength')) {
  const requiredLength = field.errors?.['maxlength']?.requiredLength;
  return `Maximum ${requiredLength} caractères autorisés`;
}
```

---

#### 1.4 Validators.min

**Utilisation :** Valeur minimale (pour les nombres)

```typescript
this.form = this.fb.group({
  age: ['', [Validators.required, Validators.min(18)]]
});
```

**Message d'erreur :**
```typescript
if (field?.hasError('min')) {
  const min = field.errors?.['min']?.min;
  return `La valeur minimale est ${min}`;
}
```

---

#### 1.5 Validators.max

**Utilisation :** Valeur maximale (pour les nombres)

```typescript
this.form = this.fb.group({
  quantity: ['', [Validators.required, Validators.max(100)]]
});
```

**Message d'erreur :**
```typescript
if (field?.hasError('max')) {
  const max = field.errors?.['max']?.max;
  return `La valeur maximale est ${max}`;
}
```

---

#### 1.6 Validators.pattern

**Utilisation :** Validation par expression régulière (regex)

**Exemples courants :**

```typescript
// Seulement des lettres et chiffres
title: ['', [Validators.required, Validators.pattern(/^[a-zA-Z0-9]+$/)]]

// Email
email: ['', [Validators.required, Validators.pattern(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)]]

// Téléphone (format français)
phone: ['', [Validators.pattern(/^(?:(?:\+|00)33|0)\s*[1-9](?:[\s.-]*\d{2}){4}$/)]]

// Code postal (5 chiffres)
postalCode: ['', [Validators.pattern(/^\d{5}$/)]]

// Date (format YYYY-MM-DD)
date: ['', [Validators.pattern(/^\d{4}-\d{2}-\d{2}$/)]]
```

**Message d'erreur :**
```typescript
if (field?.hasError('pattern')) {
  return 'Le format est incorrect';
}
```

---

#### 1.7 Validators.email

**Utilisation :** Validation d'adresse email

```typescript
this.form = this.fb.group({
  email: ['', [Validators.required, Validators.email]]
});
```

**Message d'erreur :**
```typescript
if (field?.hasError('email')) {
  return 'Adresse email invalide';
}
```

---

### 2. Validations personnalisées (Custom Validators)

#### 2.1 Validateur synchrone simple

**Exemple :** Vérifier que le champ ne contient que des lettres ou des chiffres

```typescript
import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

// Méthode 1 : Fonction de validateur
lettersOrNumbersOnlyValidator(control: AbstractControl): ValidationErrors | null {
  if (!control.value) {
    return null; // La validation required gère le cas vide
  }
  const value = control.value.toString();
  const regex = /^[a-zA-Z0-9]+$/;
  if (!regex.test(value)) {
    return { lettersOrNumbersOnly: true };
  }
  return null;
}

// Utilisation
this.form = this.fb.group({
  title: ['', [Validators.required, this.lettersOrNumbersOnlyValidator.bind(this)]]
});
```

**Méthode 2 : Factory function (recommandée)**

```typescript
lettersOrNumbersOnlyValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) {
      return null;
    }
    const regex = /^[a-zA-Z0-9]+$/;
    return regex.test(control.value) ? null : { lettersOrNumbersOnly: true };
  };
}

// Utilisation
this.form = this.fb.group({
  title: ['', [Validators.required, this.lettersOrNumbersOnlyValidator()]]
});
```

---

#### 2.2 Validateur conditionnel (si rempli, alors valider)

**Exemple :** Minimum 5 caractères si le champ est rempli (champ optionnel)

```typescript
minLengthIfProvidedValidator(minLength: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value || control.value.trim() === '') {
      return null; // Le champ est optionnel
    }
    if (control.value.length < minLength) {
      return { 
        minLength: { 
          requiredLength: minLength, 
          actualLength: control.value.length 
        } 
      };
    }
    return null;
  };
}

// Utilisation
this.form = this.fb.group({
  coverPicture: ['', [this.minLengthIfProvidedValidator(5)]]
});
```

---

#### 2.3 Validateur de date (date >= aujourd'hui)

**Exemple :** Date doit être supérieure ou égale à aujourd'hui

```typescript
dateNotPastValidator(control: AbstractControl): ValidationErrors | null {
  if (!control.value) {
    return null;
  }
  const selectedDate = new Date(control.value);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  selectedDate.setHours(0, 0, 0, 0);
  
  if (selectedDate < today) {
    return { dateNotPast: true };
  }
  return null;
}

// Utilisation
this.form = this.fb.group({
  date: ['', [Validators.required, this.dateNotPastValidator.bind(this)]]
});
```

---

#### 2.4 Validateur de comparaison (deux champs différents)

**Exemple :** Vérifier que deux équipes sont différentes

```typescript
differentTeamsValidator(control: AbstractControl): ValidationErrors | null {
  const equipeA = control.get('equipeA')?.value;
  const equipeB = control.get('equipeB')?.value;
  
  if (equipeA && equipeB && equipeA.id === equipeB.id) {
    return { differentTeams: true };
  }
  return null;
}

// Utilisation (au niveau du FormGroup)
this.form = this.fb.group({
  equipeA: ['', Validators.required],
  equipeB: ['', Validators.required]
}, { validators: this.differentTeamsValidator.bind(this) });
```

---

#### 2.5 Validateur de correspondance (même valeur)

**Exemple :** Vérifier que deux équipes ont le même attribut "natif"

```typescript
sameNatifValidator(control: AbstractControl): ValidationErrors | null {
  const equipeA = control.get('equipeA')?.value;
  const equipeB = control.get('equipeB')?.value;
  
  if (equipeA && equipeB && equipeA.natif !== equipeB.natif) {
    return { sameNatif: true };
  }
  return null;
}

// Utilisation
this.form = this.fb.group({
  equipeA: ['', Validators.required],
  equipeB: ['', Validators.required]
}, { validators: this.sameNatifValidator.bind(this) });
```

---

#### 2.6 Validateur de mot de passe fort

**Exemple :** Mot de passe avec majuscule, minuscule, chiffre et caractère spécial

```typescript
strongPasswordValidator(control: AbstractControl): ValidationErrors | null {
  if (!control.value) {
    return null;
  }
  const value = control.value;
  const hasUpperCase = /[A-Z]/.test(value);
  const hasLowerCase = /[a-z]/.test(value);
  const hasNumeric = /[0-9]/.test(value);
  const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(value);
  
  const passwordValid = hasUpperCase && hasLowerCase && hasNumeric && hasSpecialChar;
  
  return passwordValid ? null : { strongPassword: true };
}
```

---

### 3. Validations asynchrones

**Utilisation :** Vérifier l'unicité d'un email ou d'un nom dans la base de données

```typescript
import { AbstractControl, AsyncValidatorFn, ValidationErrors } from '@angular/forms';
import { Observable, of } from 'rxjs';
import { map, catchError } from 'rxjs/operators';

uniqueEmailValidator(emailService: EmailService): AsyncValidatorFn {
  return (control: AbstractControl): Observable<ValidationErrors | null> => {
    if (!control.value) {
      return of(null);
    }
    return emailService.checkEmailExists(control.value).pipe(
      map(exists => exists ? { emailExists: true } : null),
      catchError(() => of(null))
    );
  };
}

// Utilisation
this.form = this.fb.group({
  email: ['', 
    [Validators.required, Validators.email],
    [this.uniqueEmailValidator(this.emailService)]
  ]
});
```

---

### 4. Messages d'erreur personnalisés

**Méthode complète pour gérer tous les messages d'erreur :**

```typescript
getFieldError(fieldName: string): string {
  const field = this.form.get(fieldName);
  
  if (field && field.invalid && (field.dirty || field.touched)) {
    // Validations intégrées
    if (field.hasError('required')) {
      return `${fieldName} est obligatoire`;
    }
    if (field.hasError('minlength')) {
      const requiredLength = field.errors?.['minlength']?.requiredLength;
      return `Minimum ${requiredLength} caractères requis`;
    }
    if (field.hasError('maxlength')) {
      const requiredLength = field.errors?.['maxlength']?.requiredLength;
      return `Maximum ${requiredLength} caractères autorisés`;
    }
    if (field.hasError('min')) {
      const min = field.errors?.['min']?.min;
      return `La valeur minimale est ${min}`;
    }
    if (field.hasError('max')) {
      const max = field.errors?.['max']?.max;
      return `La valeur maximale est ${max}`;
    }
    if (field.hasError('pattern')) {
      return 'Le format est incorrect';
    }
    if (field.hasError('email')) {
      return 'Adresse email invalide';
    }
    
    // Validations personnalisées
    if (field.hasError('lettersOrNumbersOnly')) {
      return 'Ne doit contenir que des lettres ou des chiffres';
    }
    if (field.hasError('minLength')) {
      const requiredLength = field.errors?.['minLength']?.requiredLength;
      return `Minimum ${requiredLength} caractères`;
    }
    if (field.hasError('dateNotPast')) {
      return 'La date doit être supérieure ou égale à aujourd\'hui';
    }
    if (field.hasError('emailExists')) {
      return 'Cet email est déjà utilisé';
    }
  }
  
  return '';
}
```

---

### 5. Affichage des erreurs dans le template

**Template HTML complet :**

```html
<form [formGroup]="form" (ngSubmit)="onSubmit()">
  <!-- Champ avec validation -->
  <div class="form-group">
    <label for="title">Titre</label>
    <input 
      type="text" 
      id="title" 
      formControlName="title" 
      class="form-control"
      [class.error]="form.get('title')?.invalid && (form.get('title')?.dirty || form.get('title')?.touched)">
    
    @if (getFieldError('title')) {
      <div class="error-message">{{ getFieldError('title') }}</div>
    }
  </div>

  <!-- Champ optionnel avec validation conditionnelle -->
  <div class="form-group">
    <label for="coverPicture">Photo de couverture (optionnel)</label>
    <input 
      type="text" 
      id="coverPicture" 
      formControlName="coverPicture" 
      class="form-control"
      [class.error]="form.get('coverPicture')?.invalid && (form.get('coverPicture')?.dirty || form.get('coverPicture')?.touched)">
    
    @if (getFieldError('coverPicture')) {
      <div class="error-message">{{ getFieldError('coverPicture') }}</div>
    }
  </div>

  <!-- Bouton désactivé si formulaire invalide -->
  <button type="submit" [disabled]="form.invalid" class="btn-submit">
    Enregistrer
  </button>
</form>
```

---

### 6. Validation au niveau du FormGroup

**Exemple :** Vérifier que deux équipes sont différentes

```typescript
this.form = this.fb.group({
  equipeA: ['', Validators.required],
  equipeB: ['', Validators.required]
}, { 
  validators: this.differentTeamsValidator.bind(this) 
});

// Afficher l'erreur au niveau du formulaire
@if (form.hasError('differentTeams')) {
  <div class="error-message">Les deux équipes doivent être différentes</div>
}
```

---

### 7. Exemple complet : Formulaire avec toutes les validations

```typescript
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-example-form',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './example-form.component.html',
  styleUrl: './example-form.component.css'
})
export class ExampleFormComponent implements OnInit {
  form!: FormGroup;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      // Champ obligatoire avec pattern
      title: ['', [Validators.required, this.lettersOrNumbersOnlyValidator()]],
      
      // Champ optionnel avec validation conditionnelle
      coverPicture: ['', [this.minLengthIfProvidedValidator(5)]],
      
      // Email avec validation
      email: ['', [Validators.required, Validators.email]],
      
      // Mot de passe avec longueur minimale
      password: ['', [Validators.required, Validators.minLength(8)]],
      
      // Date >= aujourd'hui
      date: ['', [Validators.required, this.dateNotPastValidator()]],
      
      // Nombre avec min et max
      quantity: ['', [Validators.required, Validators.min(1), Validators.max(100)]]
    });
  }

  ngOnInit(): void {}

  // Validateurs personnalisés
  lettersOrNumbersOnlyValidator(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.value) return null;
      const regex = /^[a-zA-Z0-9]+$/;
      return regex.test(control.value) ? null : { lettersOrNumbersOnly: true };
    };
  }

  minLengthIfProvidedValidator(minLength: number): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.value || control.value.trim() === '') return null;
      return control.value.length < minLength 
        ? { minLength: { requiredLength: minLength, actualLength: control.value.length } }
        : null;
    };
  }

  dateNotPastValidator(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.value) return null;
      const selectedDate = new Date(control.value);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      selectedDate.setHours(0, 0, 0, 0);
      return selectedDate < today ? { dateNotPast: true } : null;
    };
  }

  getFieldError(fieldName: string): string {
    const field = this.form.get(fieldName);
    if (field && field.invalid && (field.dirty || field.touched)) {
      if (field.hasError('required')) {
        return `${fieldName} est obligatoire`;
      }
      if (field.hasError('lettersOrNumbersOnly')) {
        return 'Ne doit contenir que des lettres ou des chiffres';
      }
      if (field.hasError('minLength')) {
        const requiredLength = field.errors?.['minLength']?.requiredLength;
        return `Minimum ${requiredLength} caractères`;
      }
      if (field.hasError('email')) {
        return 'Adresse email invalide';
      }
      if (field.hasError('minlength')) {
        const requiredLength = field.errors?.['minlength']?.requiredLength;
        return `Minimum ${requiredLength} caractères requis`;
      }
      if (field.hasError('min')) {
        const min = field.errors?.['min']?.min;
        return `La valeur minimale est ${min}`;
      }
      if (field.hasError('max')) {
        const max = field.errors?.['max']?.max;
        return `La valeur maximale est ${max}`;
      }
      if (field.hasError('dateNotPast')) {
        return 'La date doit être supérieure ou égale à aujourd\'hui';
      }
    }
    return '';
  }

  onSubmit(): void {
    if (this.form.valid) {
      console.log('Formulaire valide:', this.form.value);
      // Logique de soumission
    }
  }
}
```

---

### 8. Checklist des validations courantes à l'examen

✅ **Champ obligatoire** : `Validators.required`

✅ **Format (lettres/chiffres uniquement)** : `Validators.pattern(/^[a-zA-Z0-9]+$/)`

✅ **Longueur minimale** : `Validators.minLength(n)`

✅ **Longueur maximale** : `Validators.maxLength(n)`

✅ **Champ optionnel avec validation si rempli** : Validateur personnalisé

✅ **Date >= aujourd'hui** : Validateur personnalisé avec comparaison de dates

✅ **Email valide** : `Validators.email` ou `Validators.pattern(...)`

✅ **Deux champs différents** : Validateur au niveau du FormGroup

✅ **Deux champs avec même attribut** : Validateur au niveau du FormGroup

✅ **Valeur minimale/maximale** : `Validators.min(n)` / `Validators.max(n)`

✅ **Bouton désactivé si formulaire invalide** : `[disabled]="form.invalid"`

✅ **Messages d'erreur personnalisés** : Méthode `getFieldError()`

---

### 9. Styles CSS pour les erreurs

```css
.form-control {
  width: 100%;
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 4px;
}

.form-control.error {
  border-color: #dc3545;
}

.error-message {
  color: #dc3545;
  font-size: 0.875rem;
  margin-top: 5px;
}

.btn-submit:disabled {
  background-color: #ccc;
  cursor: not-allowed;
}
```

---

## Commandes utiles

### Démarrer le serveur de développement
```bash
ng serve
```
Le projet sera accessible sur `http://localhost:4200`

### Démarrer json-server
```bash
npm run json-server
```

### Compiler le projet
```bash
ng build
```

---

## Notes importantes

- Le projet utilise l'architecture **modulaire (standalone)** d'Angular 18
- Tous les composants sont des **standalone components**
- Le routage est configuré dans `app.routes.ts`
- json-server est disponible pour simuler une API REST locale
