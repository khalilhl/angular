# Révision du Projet - Examen 1

## Documentation API (générée)

La documentation **des APIs publiques** (services, modèles, composants, routes) est disponible dans :

- `docs/README.md`
- `docs/examen-1/API.md` et `docs/examen-1/USAGE.md`
- `docs/examen-2/API.md` et `docs/examen-2/USAGE.md`

## Instructions de préparation du projet Angular

Ce document résume les étapes pour créer, tester et préparer un projet Angular vide version 18 et modulaire avant de venir à la salle.

---

## Étapes de préparation

### 1. Création du projet Angular

**Objectif :** Créer un projet Angular vide version 18 avec architecture modulaire (standalone components).

**Commande exécutée :**
```bash
ng new examen-1 --version=18 --routing --style=css --standalone --skip-git --ssr=false
```

**Paramètres utilisés :**
- `--version=18` : Spécifie la version Angular 18
- `--routing` : Active le système de routage
- `--style=css` : Utilise CSS pour les styles
- `--standalone` : Active l'architecture modulaire (standalone components)
- `--skip-git` : Ignore l'initialisation Git
- `--ssr=false` : Désactive le Server-Side Rendering

**Résultat :** Projet Angular 18 créé avec succès dans le dossier `examen-1/`

---

### 2. Installation des dépendances

#### 2.1. Dépendances Angular (installées automatiquement)

Les dépendances Angular ont été installées automatiquement lors de la création du projet :
- `@angular/core` : ^18.2.0
- `@angular/common` : ^18.2.0
- `@angular/router` : ^18.2.0
- `@angular/forms` : ^18.2.0
- Et autres dépendances Angular 18

#### 2.2. Installation de json-server

**Objectif :** Installer json-server comme dépendance de développement pour simuler un serveur API REST.

**Commande exécutée :**
```bash
cd examen-1
npm install json-server --save-dev
```

**Résultat :** json-server v1.0.0-beta.3 installé dans les devDependencies

**Note :** json-server est une dépendance de développement (`--save-dev`) car elle est utilisée uniquement pour le développement et les tests, pas en production.

---

## Vérification du projet

### Structure du projet créé

```
examen-1/
├── src/
│   ├── app/
│   │   ├── app.component.ts       (Standalone component)
│   │   ├── app.component.html
│   │   ├── app.component.css
│   │   ├── app.config.ts          (Configuration standalone)
│   │   └── app.routes.ts          (Configuration du routage)
│   ├── main.ts                    (Point d'entrée)
│   ├── index.html
│   └── styles.css
├── angular.json                   (Configuration Angular)
├── package.json                   (Dépendances avec json-server)
└── tsconfig.json                  (Configuration TypeScript)
```

### Vérification de l'installation

**Vérifier la version d'Angular :**
```bash
ng version
```

**Vérifier json-server installé :**
```bash
cd examen-1
npm list json-server
```

---

## Commandes utiles

### Démarrer le serveur de développement
```bash
cd examen-1
ng serve
```
Le projet sera accessible sur `http://localhost:4200`

### Démarrer json-server (exemple)
```bash
cd examen-1
json-server --watch db.json
```

### Compiler le projet
```bash
cd examen-1
ng build
```

---

## État actuel du projet

✅ Projet Angular 18 créé  
✅ Architecture modulaire (standalone components) activée  
✅ Système de routage configuré  
✅ json-server installé comme dépendance de développement  
✅ Projet prêt pour le développement

---

---

## Question 1 : Création du NavBarComponent

### Objectif
Créer un composant `NavBarComponent` contenant trois liens de navigation et l'insérer dans le composant `AppComponent`.

### Étapes de réalisation

#### Étape 1 : Créer le composant NavBarComponent

**Commande :**
```bash
cd examen-1
ng generate component navbar --standalone  
```

#### Étape 2 : Configurer le template HTML du NavBarComponent

**Fichier :** `src/app/navbar/navbar.component.html`

**Contenu :**
```html
<nav>
  <a routerLink="/equipes">Liste des équipes</a>
  <a routerLink="/matchs">Liste des matchs</a>
  <a routerLink="/ajouter-match">Ajouter match</a>
</nav>
```

**Explication :**
- Utilisation de la balise `<nav>` pour la navigation
- Trois liens avec `routerLink` pour la navigation Angular
- Les routes seront configurées plus tard

---

#### Étape 3 : Configurer le composant TypeScript

**Fichier :** `src/app/navbar/navbar.component.ts`

**Code :**
```typescript
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router'; tzid hethy 

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink], tzid hethy 
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {

}
```

**Explication :**
- `standalone: true` : Le composant est autonome (modulaire)
- `imports: [RouterLink]` : Import de `RouterLink` pour activer la navigation
- Aucune logique métier nécessaire pour cette étape

---


#### Étape 5 : Intégrer NavBarComponent dans AppComponent

**Fichier :** `src/app/app.component.html`

**Contenu :**
```html
<app-navbar></app-navbar>
<router-outlet />
```

**Explication :**
- Utilisation du sélecteur `<app-navbar>` pour insérer le composant
- `<router-outlet />` pour afficher les composants routés

---

#### Étape 6 : Importer NavBarComponent dans AppComponent

**Fichier :** `src/app/app.component.ts`

**Code :**
```typescript
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './navbar/navbar.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'examen-1';
}
```

**Explication :**
- Import de `NavbarComponent` depuis son fichier
- Ajout dans le tableau `imports` pour l'utiliser dans le template

---

### Résultat final

✅ **NavBarComponent créé** avec trois liens :
- Liste des équipes (`/equipes`)
- Liste des matchs (`/matchs`)
- Ajouter match (`/ajouter-match`)

✅ **Intégré dans AppComponent** - La barre de navigation s'affiche en haut de la page

✅ **Styles appliqués** - Liens soulignés et alignés horizontalement

---

## Question 2 : Création des composants et configuration du routage

### Objectif
Créer les composants nécessaires et configurer le routage pour que chaque lien de navigation charge le composant approprié.

### Composants à créer

1. **HomeComponent** - Affiche "home works!" au chargement de l'application
2. **ListeEquipesComponent** - Chargé lors du clic sur "Liste des équipes"
3. **ListeMatchsComponent** - Chargé lors du clic sur "Liste des matchs"
4. **MatchComponent** - Chargé lors du clic sur "Ajouter match"

---

### Étapes de réalisation

#### Étape 1 : Créer le HomeComponent

**Commande :**
```bash
ng generate component home --standalone
```

**Fichier créé :** `src/app/home/home.component.html`

**Contenu :**
```html
<p>home works!</p>
```

**Explication :** 
- Le composant est créé avec le template par défaut qui affiche "home works!"
- Ce composant sera chargé au démarrage de l'application (route par défaut)

---

#### Étape 2 : Créer le ListeEquipesComponent

**Commande :**
```bash
ng generate component liste-equipes --standalone
```

**Fichier créé :** `src/app/liste-equipes/liste-equipes.component.html`

**Contenu par défaut :**
```html
<p>liste-equipes works!</p>
```

**Explication :** 
- Composant qui sera affiché quand l'utilisateur clique sur "Liste des équipes"
- Sera chargé dans `<router-outlet />` sous la barre de navigation

---

#### Étape 3 : Créer le ListeMatchsComponent

**Commande :**
```bash
ng generate component liste-matchs --standalone
```

**Fichier créé :** `src/app/liste-matchs/liste-matchs.component.html`

**Contenu par défaut :**
```html
<p>liste-matchs works!</p>
```

**Explication :** 
- Composant qui sera affiché quand l'utilisateur clique sur "Liste des matchs"

---

#### Étape 4 : Créer le MatchComponent

**Commande :**
```bash
ng generate component match --standalone
```

**Fichier créé :** `src/app/match/match.component.html`

**Contenu par défaut :**
```html
<p>match works!</p>
```

**Explication :** 
- Composant qui sera affiché quand l'utilisateur clique sur "Ajouter match"

---

#### Étape 5 : Configurer le routage

**Fichier :** `src/app/app.routes.ts`

**Code :**
```typescript
import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { ListeEquipesComponent } from './liste-equipes/liste-equipes.component';
import { ListeMatchsComponent } from './liste-matchs/liste-matchs.component';
import { MatchComponent } from './match/match.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'equipes', component: ListeEquipesComponent },
  { path: 'matchs', component: ListeMatchsComponent },
  { path: 'ajouter-match', component: MatchComponent }
];
```

**Explication :**
- `path: ''` → Route par défaut qui charge `HomeComponent` au démarrage
- `path: 'equipes'` → Route qui correspond au `routerLink="/equipes"` dans la navbar
- `path: 'matchs'` → Route qui correspond au `routerLink="/matchs"` dans la navbar
- `path: 'ajouter-match'` → Route qui correspond au `routerLink="/ajouter-match"` dans la navbar
- Tous les composants sont des **standalone components**, donc pas besoin de modules

---

### Résultat final

✅ **HomeComponent** créé et configuré comme route par défaut (`/`)
- Affiche "home works!" au chargement de l'application

✅ **ListeEquipesComponent** créé et configuré pour la route `/equipes`
- Chargé lors du clic sur "Liste des équipes"

✅ **ListeMatchsComponent** créé et configuré pour la route `/matchs`
- Chargé lors du clic sur "Liste des matchs"

✅ **MatchComponent** créé et configuré pour la route `/ajouter-match`
- Chargé lors du clic sur "Ajouter match"

✅ **Routage configuré** - Tous les liens de navigation fonctionnent correctement

---

### Structure des fichiers créés

```
examen-1/
├── src/
│   └── app/
│       ├── home/
│       │   ├── home.component.ts        ✅ Créé
│       │   └── home.component.html      ✅ "home works!"
│       ├── liste-equipes/
│       │   ├── liste-equipes.component.ts    ✅ Créé
│       │   └── liste-equipes.component.html  ✅ Créé
│       ├── liste-matchs/
│       │   ├── liste-matchs.component.ts     ✅ Créé
│       │   └── liste-matchs.component.html   ✅ Créé
│       ├── match/
│       │   ├── match.component.ts       ✅ Créé
│       │   └── match.component.html     ✅ Créé
│       └── app.routes.ts                ✅ Modifié (routes configurées)
```

---

### Fonctionnement

1. **Au démarrage** : L'application charge automatiquement `HomeComponent` (route `''`)
2. **Clic sur "Liste des équipes"** : Navigue vers `/equipes` et charge `ListeEquipesComponent`
3. **Clic sur "Liste des matchs"** : Navigue vers `/matchs` et charge `ListeMatchsComponent`
4. **Clic sur "Ajouter match"** : Navigue vers `/ajouter-match` et charge `MatchComponent`

Tous les composants s'affichent dans `<router-outlet />` sous la barre de navigation.

---

## Question 3 : Création du FooterComponent

### Objectif
Créer un composant `FooterComponent` qui affiche le message "Match 2025" et l'insérer dans le composant `AppComponent`.

---

### Étapes de réalisation

#### Étape 1 : Créer le FooterComponent

**Commande :**
```bash
ng generate component footer --standalone
```

**Résultat :** 
Le composant est créé avec les fichiers suivants :
- `src/app/footer/footer.component.ts`
- `src/app/footer/footer.component.html`
- `src/app/footer/footer.component.css`
- `src/app/footer/footer.component.spec.ts`

---

#### Étape 2 : Modifier le template pour afficher "Match 2025"

**Fichier :** `src/app/footer/footer.component.html`

**Contenu :**
```html
<p>Match 2025</p>
```

**Explication :**
- Le template affiche simplement le message "Match 2025" comme demandé

---

#### Étape 3 : Intégrer FooterComponent dans AppComponent

**Fichier :** `src/app/app.component.html`

**Contenu :**
```html
<app-navbar></app-navbar>
<router-outlet />
<app-footer></app-footer>
```

**Explication :**
- Le footer est ajouté après le `<router-outlet />` pour qu'il s'affiche en bas de page
- Utilisation du sélecteur `<app-footer>` pour insérer le composant

---

#### Étape 4 : Importer FooterComponent dans AppComponent

**Fichier :** `src/app/app.component.ts`

**Code :**
```typescript
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './navbar/navbar.component';
import { FooterComponent } from './footer/footer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent, FooterComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'examen-1';
}
```

**Explication :**
- Import de `FooterComponent` depuis son fichier
- Ajout dans le tableau `imports` pour l'utiliser dans le template

---

### Résultat final

✅ **FooterComponent créé** avec le message "Match 2025"

✅ **Intégré dans AppComponent** - Le footer s'affiche en bas de toutes les pages

✅ **Architecture cohérente** - Composant standalone comme les autres composants du projet

---

### Structure des fichiers créés/modifiés

```
examen-1/
├── src/
│   └── app/
│       ├── footer/
│       │   ├── footer.component.ts      ✅ Créé
│       │   └── footer.component.html    ✅ Modifié ("Match 2025")
│       ├── app.component.ts             ✅ Modifié (import FooterComponent)
│       └── app.component.html           ✅ Modifié (ajout <app-footer>)
```

---

### Structure finale de AppComponent

L'application a maintenant une structure complète :
- **Navbar** en haut avec les liens de navigation
- **Router outlet** au milieu pour afficher les composants routés
- **Footer** en bas avec le message "Match 2025"

---

## Modèles de données

### Objectif
Créer les modèles TypeScript pour les entités de l'application : `Equipe`, `Score`, et `Match`.

---

### Structure des modèles

#### Modèle Equipe

**Fichier :** `src/app/models/equipe.model.ts`

**Code :**
```typescript
export class Equipe {
  id!: string;
  nom!: string;
  natif!: string;
}
```

**Propriétés :**
- `id` : Identifiant unique de l'équipe (string, requis)
- `nom` : Nom de l'équipe (string, requis)
- `natif` : Pays d'origine de l'équipe (string, requis)

---

#### Modèle Score

**Fichier :** `src/app/models/score.model.ts`

**Code :**
```typescript
export class Score {
  equipeA!: number;
  equipeB!: number;
}
```

**Propriétés :**
- `equipeA` : Score de l'équipe A (number, requis)
- `equipeB` : Score de l'équipe B (number, requis)

---

#### Modèle Match

**Fichier :** `src/app/models/match.model.ts`

**Code :**
```typescript
import { Equipe } from './equipe.model';
import { Score } from './score.model';

export class Match {
  id!: string;
  date!: string;
  heure!: string;
  lieu!: string;
  equipeA: Equipe = new Equipe();
  equipeB: Equipe = new Equipe();
  score: Score = new Score();
}
```

**Propriétés :**
- `id` : Identifiant unique du match (string, requis)
- `date` : Date du match (string, requis)
- `heure` : Heure du match (string, requis)
- `lieu` : Lieu du match (string, requis)
- `equipeA` : Première équipe (Equipe, initialisée avec `new Equipe()`)
- `equipeB` : Deuxième équipe (Equipe, initialisée avec `new Equipe()`)
- `score` : Score du match (Score, initialisé avec `new Score()`)

---

### Structure des fichiers créés

```
examen-1/
├── src/
│   └── app/
│       └── models/
│           ├── equipe.model.ts      ✅ Créé
│           ├── score.model.ts       ✅ Créé
│           └── match.model.ts       ✅ Créé
```

---

### Utilisation des modèles

Pour utiliser ces modèles dans vos composants, importez-les ainsi :

```typescript
import { Equipe } from './models/equipe.model';
import { Match } from './models/match.model';
import { Score } from './models/score.model';

// Exemple d'utilisation
const equipe = new Equipe();
equipe.id = '1';
equipe.nom = 'Barcelone';
equipe.natif = 'Espagne';

const match = new Match();
match.id = '1';
match.date = '2025-01-15';
match.heure = '20:00';
match.lieu = 'Camp Nou';
match.equipeA = equipe;
match.score.equipeA = 2;
match.score.equipeB = 1;
```

---

## Configuration de la base de données (db.json)

### Objectif
Créer le fichier `db.json` qui servira de base de données pour json-server. Ce fichier contient les données initiales de l'application.

---

### Fichier db.json

**Fichier :** `db.json` (à la racine du projet)

**Contenu :**
```json
{
  "equipes": [
    {
      "id": "1",
      "nom": "Equipe 1",
      "natif": "Senior"
    },
    {
      "id": "2",
      "nom": "Equipe 2",
      "natif": "Junior"
    },
    {
      "id": "3",
      "nom": "Equipe 3",
      "natif": "Senior"
    },
    {
      "id": "4",
      "nom": "Equipe 4",
      "natif": "Junior"
    }
  ],
  "matchs": []
}
```

**Structure :**
- **`equipes`** : Tableau contenant 4 équipes avec leurs propriétés (`id`, `nom`, `natif`)
- **`matchs`** : Tableau vide initialement, sera rempli lors de la création de matchs

---

### Utilisation avec json-server

**Démarrer json-server :**
```bash
cd examen-1
json-server --watch db.json
```

**Endpoints disponibles :**
- `http://localhost:3000/equipes` - Liste des équipes (GET)
- `http://localhost:3000/equipes/:id` - Détails d'une équipe (GET)
- `http://localhost:3000/matchs` - Liste des matchs (GET)
- `http://localhost:3000/matchs/:id` - Détails d'un match (GET)
- `POST /matchs` - Créer un nouveau match
- `PUT /matchs/:id` - Modifier un match
- `DELETE /matchs/:id` - Supprimer un match

---

### Exemple de données dans db.json

**Équipes disponibles :**
1. Equipe 1 (Senior)
2. Equipe 2 (Junior)
3. Equipe 3 (Senior)
4. Equipe 4 (Junior)

**Matchs :**
- Aucun match pour le moment (tableau vide)

---

## Question 4 : Affichage de la liste des équipes

### Objectif
Implémenter l'affichage de la liste des équipes dans `ListeEquipesComponent` en récupérant les données depuis json-server via une API HTTP.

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

#### Étape 2 : Créer le service EquipeService

**Commande :**
```bash
ng generate service services/equipe
```

**Fichier :** `src/app/services/equipe.service.ts`

**Code :**
```typescript
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Equipe } from '../models/equipe.model';

@Injectable({
  providedIn: 'root'
})
export class EquipeService {
  private apiUrl = 'http://localhost:3000/equipes';

  constructor(private http: HttpClient) { }

  getEquipes(): Observable<Equipe[]> {
    return this.http.get<Equipe[]>(this.apiUrl);
  }
}
```

**Explication :**
- `apiUrl` : URL de l'endpoint json-server pour les équipes
- `getEquipes()` : Méthode qui retourne un Observable contenant la liste des équipes
- Utilisation de `HttpClient` pour faire une requête GET vers l'API

---

#### Étape 3 : Modifier ListeEquipesComponent

**Fichier :** `src/app/liste-equipes/liste-equipes.component.ts`

**Code :**
```typescript
import { Component, OnInit } from '@angular/core';
import { Equipe } from '../models/equipe.model';
import { EquipeService } from '../services/equipe.service';

@Component({
  selector: 'app-liste-equipes',
  standalone: true,
  imports: [],
  templateUrl: './liste-equipes.component.html',
  styleUrl: './liste-equipes.component.css'
})
export class ListeEquipesComponent implements OnInit {
  equipes: Equipe[] = [];

  constructor(private equipeService: EquipeService) { }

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
}
```

**Explication :**
- `equipes: Equipe[]` : Tableau pour stocker les équipes récupérées
- Injection de `EquipeService` dans le constructeur
- `ngOnInit()` : Appelle le service au chargement du composant
- `subscribe()` : Traite la réponse de l'API (succès ou erreur)

---

#### Étape 4 : Modifier le template HTML

**Fichier :** `src/app/liste-equipes/liste-equipes.component.html`

**Code :**
```html
<ul>
  @for (equipe of equipes; track equipe.id) {
    <li>{{ equipe.nom }} - {{ equipe.natif }}</li>
  }
</ul>
```

**Explication :**
- Utilisation de la directive `@for` (nouvelle syntaxe Angular 17+)
- `track equipe.id` : Optimise le rendu en utilisant l'ID comme clé unique
- Affichage du nom et du natif de chaque équipe au format "Nom - Natif"

---

### Résultat final

✅ **HttpClient configuré** - Disponible dans toute l'application

✅ **EquipeService créé** - Service pour communiquer avec l'API json-server

✅ **ListeEquipesComponent fonctionnel** - Récupère et affiche les équipes depuis l'API

✅ **Affichage conforme** - Liste des équipes au format "Nom - Natif" comme dans la Figure 3

---

### Structure des fichiers créés/modifiés

```
examen-1/
├── src/
│   └── app/
│       ├── services/
│       │   └── equipe.service.ts        ✅ Créé
│       ├── liste-equipes/
│       │   ├── liste-equipes.component.ts     ✅ Modifié
│       │   └── liste-equipes.component.html   ✅ Modifié
│       └── app.config.ts                ✅ Modifié (HttpClient)
```

---

### Affichage attendu

Lorsque vous accédez à `/equipes`, vous devriez voir :
- Equipe 1 - Senior
- Equipe 2 - Junior
- Equipe 3 - Senior
- Equipe 4 - Junior

---

### Prérequis

**Important :** json-server doit être démarré avant d'accéder à la page :

```bash
cd examen-1
npx json-server --watch db.json
```

Le serveur json-server doit être accessible sur `http://localhost:3000`

---

## Question 5 : Formulaire d'ajout de match

### Objectif
Créer un formulaire dans `MatchComponent` pour ajouter un nouveau match, avec des listes déroulantes pour sélectionner les équipes depuis la base de données.

---

### Étapes de réalisation

#### Étape 1 : Créer le MatchService

**Commande :**
```bash
ng generate service services/match
```

**Fichier :** `src/app/services/match.service.ts`

**Code :**
```typescript
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Match } from '../models/match.model';

@Injectable({
  providedIn: 'root'
})
export class MatchService {
  private apiUrl = 'http://localhost:3000/matchs';

  constructor(private http: HttpClient) { }

  addMatch(match: Match): Observable<Match> {
    return this.http.post<Match>(this.apiUrl, match);
  }
}
```

**Explication :**
- Service pour gérer les opérations sur les matchs
- `addMatch()` : Méthode POST pour créer un nouveau match dans json-server

---

#### Étape 2 : Modifier MatchComponent avec le formulaire réactif

**Fichier :** `src/app/match/match.component.ts`

**Code :**
```typescript
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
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

  constructor(
    private fb: FormBuilder,
    private equipeService: EquipeService,
    private matchService: MatchService
  ) {
    this.matchForm = this.fb.group({
      date: ['', Validators.required],
      heure: ['', Validators.required],
      lieu: ['', Validators.required],
      equipeA: ['', Validators.required],
      equipeB: ['', Validators.required]
    });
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
    if (this.matchForm.valid) {
      const formValue = this.matchForm.value;
      const equipeASelected = this.equipes.find(e => e.id === formValue.equipeA);
      const equipeBSelected = this.equipes.find(e => e.id === formValue.equipeB);

      if (equipeASelected && equipeBSelected) {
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
          },
          error: (error) => {
            console.error('Erreur lors de l\'ajout du match:', error);
            alert('Erreur lors de l\'ajout du match');
          }
        });
      }
    }
  }
}
```

**Explication :**
- `ReactiveFormsModule` : Importé pour utiliser les formulaires réactifs
- `FormBuilder` : Pour créer le formulaire avec validation
- Récupération des équipes depuis `EquipeService` dans `ngOnInit()`
- `onSubmit()` : Crée un objet Match et l'envoie au serveur via `MatchService`

---

#### Étape 3 : Créer le template HTML du formulaire

**Fichier :** `src/app/match/match.component.html`

**Code :**
```html
<form [formGroup]="matchForm" (ngSubmit)="onSubmit()">
  <div>
    <label for="date">Date jj/mm/aaaa</label>
    <input type="date" id="date" formControlName="date" required>
  </div>

  <div>
    <label for="heure">Heure --:--</label>
    <input type="time" id="heure" formControlName="heure" required>
  </div>

  <div>
    <label for="lieu">Lieu</label>
    <input type="text" id="lieu" formControlName="lieu" required>
  </div>

  <div>
    <label for="equipeA">Equipe A</label>
    <select id="equipeA" formControlName="equipeA" required>
      <option value="">Sélectionner une équipe</option>
      @for (equipe of equipes; track equipe.id) {
        <option [value]="equipe.id">{{ equipe.nom }}</option>
      }
    </select>
  </div>

  <div>
    <label for="equipeB">Equipe B</label>
    <select id="equipeB" formControlName="equipeB" required>
      <option value="">Sélectionner une équipe</option>
      @for (equipe of equipes; track equipe.id) {
        <option [value]="equipe.id">{{ equipe.nom }}</option>
      }
    </select>
  </div>

  <button type="submit" [disabled]="matchForm.invalid">Soumettre</button>
</form>
```

**Explication :**
- `[formGroup]="matchForm"` : Lie le formulaire réactif
- `formControlName` : Lie chaque champ au contrôle du formulaire
- Les dropdowns utilisent `@for` pour afficher les équipes depuis `equipes`
- Bouton désactivé si le formulaire est invalide (`[disabled]="matchForm.invalid"`)

---

#### Étape 4 : Ajouter les styles CSS (optionnel)

**Fichier :** `src/app/match/match.component.css`

Des styles CSS de base ont été ajoutés pour améliorer l'apparence du formulaire (espacement, bordures, etc.)

---

### Résultat final

✅ **MatchService créé** - Service pour gérer les opérations sur les matchs

✅ **Formulaire réactif créé** avec tous les champs requis :
- Date (input date)
- Heure (input time)
- Lieu (input text)
- Equipe A (dropdown alimenté depuis db.json)
- Equipe B (dropdown alimenté depuis db.json)

✅ **Validation** - Tous les champs sont requis

✅ **Soumission fonctionnelle** - Le match est créé dans json-server via POST

✅ **Listes déroulantes dynamiques** - Les équipes sont récupérées depuis l'API

---

### Structure des fichiers créés/modifiés

```
examen-1/
├── src/
│   └── app/
│       ├── services/
│       │   └── match.service.ts         ✅ Créé
│       └── match/
│           ├── match.component.ts       ✅ Modifié (formulaire réactif)
│           ├── match.component.html     ✅ Modifié (template formulaire)
│           └── match.component.css      ✅ Modifié (styles)
```

---

### Fonctionnement du formulaire

1. **Au chargement** : Les équipes sont récupérées depuis json-server et chargées dans les dropdowns
2. **Saisie** : L'utilisateur remplit tous les champs du formulaire
3. **Validation** : Le bouton "Soumettre" est désactivé tant que le formulaire est invalide
4. **Soumission** : Lors du clic sur "Soumettre", un objet Match est créé et envoyé au serveur
5. **Confirmation** : Un message de succès s'affiche et le formulaire est réinitialisé

---

## Questions 6, 7 et 8 : Validations du formulaire

### Objectif
Ajouter des validations complètes au formulaire d'ajout de match avec messages d'erreur et validations métier.

---

### Question 6 : Messages d'erreur pour les champs obligatoires

#### Étape 1 : Ajouter la méthode getFieldError()

**Fichier :** `src/app/match/match.component.ts`

**Code :**
```typescript
getFieldError(fieldName: string): string {
  const field = this.matchForm.get(fieldName);
  if (field && field.invalid && (field.dirty || field.touched)) {
    return 'Ce champ est obligatoire';
  }
  return '';
}
```

**Explication :**
- Vérifie si le champ est invalide et a été touché/modifié
- Retourne le message d'erreur si le champ est requis et vide

---

#### Étape 2 : Afficher les messages d'erreur dans le template

**Fichier :** `src/app/match/match.component.html`

**Exemple pour chaque champ :**
```html
<div>
  <label for="date">Date jj/mm/aaaa</label>
  <input type="date" id="date" formControlName="date" required>
  @if (getFieldError('date')) {
    <span class="error-message">{{ getFieldError('date') }}</span>
  }
</div>
```

**Explication :**
- Utilisation de `@if` pour afficher conditionnellement le message d'erreur
- Le message s'affiche seulement si le champ est invalide et a été touché

---

### Question 7 : Bouton désactivé si champs non remplis

**Fichier :** `src/app/match/match.component.html`

**Code :**
```html
<button type="submit" [disabled]="matchForm.invalid">Soumettre</button>
```

**Explication :**
- Le bouton utilise `[disabled]="matchForm.invalid"` pour se désactiver automatiquement
- Dès qu'un champ est vide, le formulaire devient invalide et le bouton se désactive
- Une fois tous les champs remplis, le formulaire devient valide et le bouton s'active

---

### Question 8 : Validations métier lors de la soumission

#### Validation 1 : Date >= aujourd'hui

**Fichier :** `src/app/match/match.component.ts`

**Code :**
```typescript
// Validation 1: La date doit être >= aujourd'hui
const selectedDate = new Date(formValue.date);
const today = new Date();
today.setHours(0, 0, 0, 0);
selectedDate.setHours(0, 0, 0, 0);

if (selectedDate < today) {
  this.errorMessage = 'La date doit être supérieure ou égale à la date d\'aujourd\'hui';
  return;
}
```

**Explication :**
- Compare la date sélectionnée avec la date d'aujourd'hui
- Affiche un message d'erreur si la date est dans le passé
- Utilise `setHours(0, 0, 0, 0)` pour comparer uniquement les dates sans l'heure

---

#### Validation 2 : Équipes différentes

**Fichier :** `src/app/match/match.component.ts`

**Code :**
```typescript
// Validation 2: Les équipes doivent être différentes
if (formValue.equipeA === formValue.equipeB) {
  this.errorMessage = 'Il faut choisir deux équipes différentes';
  return;
}
```

**Explication :**
- Vérifie que les IDs des deux équipes sont différents
- Affiche un message d'erreur si la même équipe est sélectionnée deux fois

---

#### Validation 3 : Même natif

**Fichier :** `src/app/match/match.component.ts`

**Code :**
```typescript
// Validation 3: Les équipes doivent avoir le même natif
if (equipeASelected.natif !== equipeBSelected.natif) {
  this.errorMessage = 'Les équipes doivent être de même natif';
  return;
}
```

**Explication :**
- Compare l'attribut `natif` des deux équipes sélectionnées
- Affiche un message d'erreur si les équipes n'ont pas le même natif (ex: Senior vs Junior)

---

#### Affichage du message d'erreur global

**Fichier :** `src/app/match/match.component.html`

**Code :**
```html
@if (errorMessage) {
  <div class="error-message">{{ errorMessage }}</div>
}
```

**Explication :**
- Affiche le message d'erreur global au-dessus du bouton de soumission
- S'affiche uniquement si `errorMessage` contient une valeur

---

### Code complet de la méthode onSubmit()

**Fichier :** `src/app/match/match.component.ts`

```typescript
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
      },
      error: (error) => {
        console.error('Erreur lors de l\'ajout du match:', error);
        alert('Erreur lors de l\'ajout du match');
      }
    });
  }
}
```

---

### Styles CSS pour les messages d'erreur

**Fichier :** `src/app/match/match.component.css`

```css
.error-message {
  color: red;
  font-size: 12px;
  margin-top: 4px;
}
```

---

### Résultat final

✅ **Question 6** : Messages d'erreur affichés pour chaque champ obligatoire vide

✅ **Question 7** : Bouton désactivé tant qu'il y a des champs non remplis, activé une fois tous les champs remplis

✅ **Question 8** : Validations métier complètes :
- ✅ Date >= aujourd'hui
- ✅ Équipes différentes
- ✅ Même natif pour les deux équipes

---

### Flux de validation

1. **Au chargement** : Le bouton est désactivé (formulaire invalide)
2. **Saisie des champs** : Messages d'erreur apparaissent si un champ requis est vide
3. **Tous les champs remplis** : Le bouton s'active
4. **Clic sur Soumettre** : Les validations métier sont vérifiées
   - Si erreur → Message d'erreur affiché, le match n'est pas créé
   - Si tout est OK → Le match est créé, confirmation affichée, formulaire réinitialisé

---

## Question 9 : Ajout du match et redirection

### Objectif
Une fois toutes les validations respectées, ajouter le match dans `db.json` avec un score initial de 0-0 et rediriger vers `ListeMatchsComponent`.

---

### Format JSON du match

Un match doit être enregistré selon le format suivant :

```json
{
  "id": "1",
  "date": "2025-01-10",
  "heure": "17:30",
  "lieu": "Rades",
  "equipeA": {
    "id": "1",
    "nom": "Equipe 1",
    "natif": "Senior"
  },
  "equipeB": {
    "id": "3",
    "nom": "Equipe 3",
    "natif": "Senior"
  },
  "score": {
    "equipeA": 0,
    "equipeB": 0
  }
}
```

---

### Étape 1 : Vérifier que le match est créé avec score 0-0

**Fichier :** `src/app/match/match.component.ts`

Le match est déjà créé avec un score initial de 0-0 dans la méthode `onSubmit()` :

```typescript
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
```

**Explication :**
- Le score initial est défini à 0 pour les deux équipes
- L'objet match est créé avec toutes les propriétés nécessaires
- Les équipes sont des objets complets (id, nom, natif)

---

### Étape 2 : Importer Router

**Fichier :** `src/app/match/match.component.ts`

**Code :**
```typescript
import { Router } from '@angular/router';
```

---

### Étape 3 : Injecter Router dans le constructeur

**Fichier :** `src/app/match/match.component.ts`

**Code :**
```typescript
constructor(
  private fb: FormBuilder,
  private equipeService: EquipeService,
  private matchService: MatchService,
  private router: Router
) {
  // ...
}
```

---

### Étape 4 : Ajouter la redirection après succès

**Fichier :** `src/app/match/match.component.ts`

**Code modifié dans `onSubmit()` :**
```typescript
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
```

**Explication :**
- Après le succès de l'ajout du match dans json-server
- Un message de confirmation s'affiche
- Le formulaire est réinitialisé
- La redirection se fait vers `/matchs` (ListeMatchsComponent) avec `router.navigate()`

---

### Résultat final

✅ **Match créé avec score 0-0** - Le match est enregistré dans db.json avec un score initial de 0 pour chaque équipe

✅ **Format JSON correct** - Le match respecte le format JSON attendu avec toutes les propriétés

✅ **Redirection automatique** - Après succès, l'utilisateur est redirigé vers la page ListeMatchsComponent

✅ **Flux complet** - Validation → Création → Confirmation → Redirection

---

### Flux complet de soumission

1. **Toutes les validations passent** ✅
2. **Création de l'objet Match** avec score 0-0
3. **Envoi au serveur** via `MatchService.addMatch()`
4. **Réponse du serveur** (succès)
5. **Message de confirmation** affiché
6. **Formulaire réinitialisé**
7. **Redirection** vers `/matchs` (ListeMatchsComponent)

---

### Structure des données sauvegardées

Lorsqu'un match est ajouté avec succès, il est sauvegardé dans `db.json` sous cette forme :

```json
{
  "matchs": [
    {
      "id": "1704891234567",
      "date": "2025-01-15",
      "heure": "20:00",
      "lieu": "Stade",
      "equipeA": {
        "id": "1",
        "nom": "Equipe 1",
        "natif": "Senior"
      },
      "equipeB": {
        "id": "3",
        "nom": "Equipe 3",
        "natif": "Senior"
      },
      "score": {
        "equipeA": 0,
        "equipeB": 0
      }
    }
  ]
}
```

---

## Question 10 : Affichage de la liste des matchs

### Objectif
Afficher la liste des matchs dans `ListeMatchsComponent` au format spécifié dans la Figure 5, avec le titre "Liste des matchs" et chaque match affiché avec ses équipes et scores.

---

### Format d'affichage

Chaque match doit être affiché au format :
```
Match 1 : Equipe 1 (0) VS Equipe 3 (0) Modifier Score
```

Où :
- `Match 1` = Numéro du match (index + 1)
- `Equipe 1 (0)` = Nom de l'équipe A et son score
- `Equipe 3 (0)` = Nom de l'équipe B et son score
- `Modifier Score` = Lien pour modifier le score

---

### Étapes de réalisation

#### Étape 1 : Ajouter la méthode getMatchs() dans MatchService

**Fichier :** `src/app/services/match.service.ts`

**Code :**
```typescript
getMatchs(): Observable<Match[]> {
  return this.http.get<Match[]>(this.apiUrl);
}
```

**Explication :**
- Méthode GET pour récupérer tous les matchs depuis json-server
- Retourne un Observable de tableau de Match

---

#### Étape 2 : Modifier ListeMatchsComponent

**Fichier :** `src/app/liste-matchs/liste-matchs.component.ts`

**Code :**
```typescript
import { Component, OnInit } from '@angular/core';
import { Match } from '../models/match.model';
import { MatchService } from '../services/match.service';

@Component({
  selector: 'app-liste-matchs',
  standalone: true,
  imports: [],
  templateUrl: './liste-matchs.component.html',
  styleUrl: './liste-matchs.component.css'
})
export class ListeMatchsComponent implements OnInit {
  matchs: Match[] = [];

  constructor(private matchService: MatchService) { }

  ngOnInit(): void {
    this.matchService.getMatchs().subscribe({
      next: (data) => {
        this.matchs = data;
      },
      error: (error) => {
        console.error('Erreur lors du chargement des matchs:', error);
      }
    });
  }
}
```

**Explication :**
- `matchs: Match[]` : Tableau pour stocker les matchs récupérés
- Injection de `MatchService` dans le constructeur
- `ngOnInit()` : Charge les matchs depuis l'API au chargement du composant

---

#### Étape 3 : Créer le template HTML

**Fichier :** `src/app/liste-matchs/liste-matchs.component.html`

**Code :**
```html
<h1>Liste des matchs</h1>
<ul>
  @for (match of matchs; track match.id; let i = $index) {
    <li>
      Match {{ i + 1 }} : {{ match.equipeA.nom }} ({{ match.score.equipeA }}) VS {{ match.equipeB.nom }} ({{ match.score.equipeB }}) 
      <a href="#">Modifier Score</a>
    </li>
  }
</ul>
```

**Explication :**
- Titre `<h1>Liste des matchs</h1>`
- Liste `<ul>` avec `@for` pour itérer sur les matchs
- `let i = $index` : Récupère l'index pour numéroter les matchs (1, 2, 3...)
- `Match {{ i + 1 }}` : Affiche "Match 1", "Match 2", etc.
- `{{ match.equipeA.nom }} ({{ match.score.equipeA }})` : Nom et score de l'équipe A
- `VS` : Séparateur entre les deux équipes
- `{{ match.equipeB.nom }} ({{ match.score.equipeB }})` : Nom et score de l'équipe B
- Lien "Modifier Score" (pourra être implémenté plus tard)

---

### Résultat final

✅ **Titre affiché** - "Liste des matchs" en grand format

✅ **Liste des matchs** - Tous les matchs sont récupérés depuis json-server

✅ **Format correct** - Chaque match est affiché au format :
```
Match 1 : Equipe 1 (0) VS Equipe 3 (0) Modifier Score
```

✅ **Numérotation** - Les matchs sont numérotés à partir de 1

✅ **Scores affichés** - Les scores de chaque équipe sont affichés entre parenthèses

✅ **Lien Modifier Score** - Présent pour chaque match (à implémenter)

---

### Structure des fichiers modifiés

```
examen-1/
├── src/
│   └── app/
│       ├── services/
│       │   └── match.service.ts         ✅ Modifié (ajout getMatchs())
│       └── liste-matchs/
│           ├── liste-matchs.component.ts     ✅ Modifié
│           └── liste-matchs.component.html   ✅ Modifié
```

---

### Exemple d'affichage

Si vous avez 2 matchs dans votre base de données, vous verrez :

```
Liste des matchs

• Match 1 : Equipe 1 (0) VS Equipe 3 (0) Modifier Score
• Match 2 : Equipe 2 (0) VS Equipe 4 (0) Modifier Score
```

---

### Prérequis

**Important :** json-server doit être démarré pour récupérer les matchs :

```bash
npm run json-server
```

Le serveur json-server doit être accessible sur `http://localhost:3000`

---

## Question 11 : Modification du score d'un match

### Objectif
Créer un composant `UpdateScoreMatchComponent` qui s'affiche lorsqu'on clique sur "Modifier Score", avec l'ID du match passé dans l'URL, et afficher un formulaire pour modifier les scores.

---

### Étapes de réalisation

#### Étape 1 : Créer UpdateScoreMatchComponent

**Commande :**
```bash
ng generate component update-score-match --standalone
```

---

#### Étape 2 : Ajouter les méthodes dans MatchService

**Fichier :** `src/app/services/match.service.ts`

**Code :**
```typescript
getMatchById(id: string): Observable<Match> {
  return this.http.get<Match>(`${this.apiUrl}/${id}`);
}

updateMatch(id: string, match: Match): Observable<Match> {
  return this.http.put<Match>(`${this.apiUrl}/${id}`, match);
}
```

**Explication :**
- `getMatchById()` : Récupère un match spécifique par son ID
- `updateMatch()` : Met à jour un match existant via PUT

---

#### Étape 3 : Configurer la route avec paramètre ID

**Fichier :** `src/app/app.routes.ts`

**Code :**
```typescript
import { UpdateScoreMatchComponent } from './update-score-match/update-score-match.component';

export const routes: Routes = [
  // ... autres routes
  { path: 'modifier-score/:id', component: UpdateScoreMatchComponent }
];
```

**Explication :**
- `:id` est un paramètre de route qui sera accessible dans le composant
- L'URL sera : `/modifier-score/1`, `/modifier-score/2`, etc.

---

#### Étape 4 : Modifier le lien "Modifier Score"

**Fichier :** `src/app/liste-matchs/liste-matchs.component.ts`

**Code :**
```typescript
import { RouterLink } from '@angular/router';

@Component({
  // ...
  imports: [RouterLink],
})
```

**Fichier :** `src/app/liste-matchs/liste-matchs.component.html`

**Code :**
```html
<a [routerLink]="['/modifier-score', match.id]">Modifier Score</a>
```

**Explication :**
- `[routerLink]` avec un tableau pour passer le paramètre ID
- L'ID du match est extrait depuis `match.id`

---

#### Étape 5 : Implémenter UpdateScoreMatchComponent

**Fichier :** `src/app/update-score-match/update-score-match.component.ts`

**Code :**
```typescript
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Match } from '../models/match.model';
import { MatchService } from '../services/match.service';

@Component({
  selector: 'app-update-score-match',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './update-score-match.component.html',
  styleUrl: './update-score-match.component.css'
})
export class UpdateScoreMatchComponent implements OnInit {
  scoreForm!: FormGroup;
  match!: Match;
  matchId!: string;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private fb: FormBuilder,
    private matchService: MatchService
  ) {
    this.scoreForm = this.fb.group({
      scoreEquipeA: [0, [Validators.required, Validators.min(0)]],
      scoreEquipeB: [0, [Validators.required, Validators.min(0)]]
    });
  }

  ngOnInit(): void {
    // Récupérer l'ID depuis l'URL
    this.matchId = this.route.snapshot.paramMap.get('id') || '';
    
    if (this.matchId) {
      // Charger le match par son ID
      this.matchService.getMatchById(this.matchId).subscribe({
        next: (data) => {
          this.match = data;
          // Pré-remplir le formulaire avec les scores actuels
          this.scoreForm.patchValue({
            scoreEquipeA: this.match.score.equipeA,
            scoreEquipeB: this.match.score.equipeB
          });
        },
        error: (error) => {
          console.error('Erreur lors du chargement du match:', error);
          alert('Match non trouvé');
          this.router.navigate(['/matchs']);
        }
      });
    }
  }

  onSubmit(): void {
    if (this.scoreForm.valid && this.match) {
      const formValue = this.scoreForm.value;
      
      // Créer l'objet match mis à jour
      const updatedMatch: Match = {
        ...this.match,
        score: {
          equipeA: formValue.scoreEquipeA,
          equipeB: formValue.scoreEquipeB
        }
      };

      // Envoyer la mise à jour au serveur
      this.matchService.updateMatch(this.matchId, updatedMatch).subscribe({
        next: () => {
          alert('Score modifié avec succès!');
          this.router.navigate(['/matchs']);
        },
        error: (error) => {
          console.error('Erreur lors de la modification du score:', error);
          alert('Erreur lors de la modification du score');
        }
      });
    }
  }
}
```

**Explication :**
- `ActivatedRoute` : Pour récupérer le paramètre ID depuis l'URL
- `route.snapshot.paramMap.get('id')` : Récupère l'ID du match
- `getMatchById()` : Charge le match depuis l'API
- `patchValue()` : Pré-remplit le formulaire avec les scores actuels
- `updateMatch()` : Met à jour le match dans json-server
- Redirection vers `/matchs` après succès

---

#### Étape 6 : Créer le template HTML

**Fichier :** `src/app/update-score-match/update-score-match.component.html`

**Code :**
```html
@if (match) {
  <form [formGroup]="scoreForm" (ngSubmit)="onSubmit()">
    <h2>Modifier le score du match</h2>
    <p>{{ match.equipeA.nom }} VS {{ match.equipeB.nom }}</p>
    
    <div>
      <label for="scoreEquipeA">Score {{ match.equipeA.nom }}</label>
      <input type="number" id="scoreEquipeA" formControlName="scoreEquipeA" min="0" required>
    </div>

    <div>
      <label for="scoreEquipeB">Score {{ match.equipeB.nom }}</label>
      <input type="number" id="scoreEquipeB" formControlName="scoreEquipeB" min="0" required>
    </div>

    <button type="submit" [disabled]="scoreForm.invalid">Enregistrer</button>
  </form>
}
```

**Explication :**
- `@if (match)` : Affiche le formulaire seulement si le match est chargé
- Formulaire réactif avec deux champs numériques pour les scores
- Validation : min="0" et required
- Bouton désactivé si le formulaire est invalide

---

### Résultat final

✅ **UpdateScoreMatchComponent créé** - Composant pour modifier le score

✅ **Route avec paramètre** - L'ID du match est passé dans l'URL (`/modifier-score/:id`)

✅ **Récupération du match** - Le match est chargé depuis json-server par son ID

✅ **Formulaire pré-rempli** - Les scores actuels sont affichés dans le formulaire

✅ **Modification du score** - Les nouveaux scores peuvent être saisis et enregistrés

✅ **Mise à jour dans db.json** - Le score est mis à jour via PUT dans json-server

✅ **Redirection** - Après succès, redirection vers la liste des matchs

---

### Structure des fichiers créés/modifiés

```
examen-1/
├── src/
│   └── app/
│       ├── services/
│       │   └── match.service.ts         ✅ Modifié (ajout getMatchById, updateMatch)
│       ├── update-score-match/
│       │   ├── update-score-match.component.ts    ✅ Créé
│       │   ├── update-score-match.component.html  ✅ Créé
│       │   └── update-score-match.component.css   ✅ Créé
│       ├── liste-matchs/
│       │   ├── liste-matchs.component.ts     ✅ Modifié (ajout RouterLink)
│       │   └── liste-matchs.component.html   ✅ Modifié (lien avec ID)
│       └── app.routes.ts                ✅ Modifié (ajout route avec paramètre)
```

---

### Flux de fonctionnement

1. **Clic sur "Modifier Score"** → Navigation vers `/modifier-score/:id`
2. **Chargement du composant** → Récupération de l'ID depuis l'URL
3. **Récupération du match** → Appel à `getMatchById()` avec l'ID
4. **Affichage du formulaire** → Formulaire pré-rempli avec les scores actuels
5. **Modification des scores** → L'utilisateur modifie les scores
6. **Soumission** → Appel à `updateMatch()` pour mettre à jour dans json-server
7. **Confirmation** → Message de succès et redirection vers `/matchs`

---

### Exemple d'URL

Si vous cliquez sur "Modifier Score" pour le match avec l'ID "1" :
- URL : `http://localhost:4200/modifier-score/1`

Le composant récupérera automatiquement l'ID "1" depuis l'URL et chargera le match correspondant.

---

## Question 12 : Redirection après modification du score

### Objectif
Vérifier que la modification du score redirige vers ListeMatchsComponent après succès.

---

### Implémentation

La redirection est déjà implémentée dans `UpdateScoreMatchComponent` :

**Fichier :** `src/app/update-score-match/update-score-match.component.ts`

**Code :**
```typescript
this.matchService.updateMatch(this.matchId, updatedMatch).subscribe({
  next: () => {
    alert('Score modifié avec succès!');
    this.router.navigate(['/matchs']);  // ✅ Redirection vers ListeMatchsComponent
  },
  // ...
});
```

**Explication :**
- Après la mise à jour réussie du score dans json-server
- Un message de confirmation s'affiche
- Redirection automatique vers `/matchs` (ListeMatchsComponent) avec `router.navigate()`

---

### Résultat

✅ **Score mis à jour** dans `db.json` via PUT
✅ **Redirection automatique** vers la liste des matchs après succès

---

## Question 13 : Module Résultat avec lazy loading

### Objectif
Ajouter un lien "Résultat" dans `NavBarComponent` qui charge le `ResultatModule` en lazy loading et affiche les équipes gagnantes.

---

### Étapes de réalisation

#### Étape 1 : Créer ResultatModule

**Commande :**
```bash
ng generate module resultat --routing
ng generate component resultat --module resultat
```

---

#### Étape 2 : Configurer le routing module

**Fichier :** `src/app/resultat/resultat-routing.module.ts`

**Code :**
```typescript
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ResultatComponent } from './resultat.component';

const routes: Routes = [
  { path: '', component: ResultatComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ResultatRoutingModule { }
```

---

#### Étape 3 : Configurer ResultatModule

**Fichier :** `src/app/resultat/resultat.module.ts`

**Code :**
```typescript
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ResultatRoutingModule } from './resultat-routing.module';
import { ResultatComponent } from './resultat.component';

@NgModule({
  declarations: [
    ResultatComponent
  ],
  imports: [
    CommonModule,
    ResultatRoutingModule
  ]
})
export class ResultatModule { }
```

---

#### Étape 4 : Implémenter ResultatComponent

**Fichier :** `src/app/resultat/resultat.component.ts`

**Code :**
```typescript
import { Component, OnInit } from '@angular/core';
import { Match } from '../models/match.model';
import { MatchService } from '../services/match.service';

interface EquipeGagnante {
  matchNum: number;
  equipeNom: string;
}

@Component({
  selector: 'app-resultat',
  standalone: false,
  templateUrl: './resultat.component.html',
  styleUrl: './resultat.component.css'
})
export class ResultatComponent implements OnInit {
  equipesGagnantes: EquipeGagnante[] = [];

  constructor(private matchService: MatchService) { }

  ngOnInit(): void {
    this.matchService.getMatchs().subscribe({
      next: (matchs) => {
        this.equipesGagnantes = matchs.map((match, index) => {
          let equipeGagnante: EquipeGagnante;
          
          if (match.score.equipeA > match.score.equipeB) {
            equipeGagnante = {
              matchNum: index + 1,
              equipeNom: match.equipeA.nom
            };
          } else if (match.score.equipeB > match.score.equipeA) {
            equipeGagnante = {
              matchNum: index + 1,
              equipeNom: match.equipeB.nom
            };
          } else {
            // En cas d'égalité, on prend la première équipe
            equipeGagnante = {
              matchNum: index + 1,
              equipeNom: match.equipeA.nom
            };
          }
          
          return equipeGagnante;
        });
      },
      error: (error) => {
        console.error('Erreur lors du chargement des matchs:', error);
      }
    });
  }
}
```

**Explication :**
- Récupère tous les matchs depuis json-server
- Pour chaque match, détermine l'équipe gagnante en comparant les scores
- Si `equipeA.score > equipeB.score` → équipe A gagne
- Si `equipeB.score > equipeA.score` → équipe B gagne
- En cas d'égalité, on prend la première équipe
- Stocke les résultats dans `equipesGagnantes[]`

---

#### Étape 5 : Créer le template HTML

**Fichier :** `src/app/resultat/resultat.component.html`

**Code :**
```html
<h1>Les équipes gagnantes:</h1>
<ul>
  @for (gagnant of equipesGagnantes; track gagnant.matchNum) {
    <li>Match: {{ gagnant.matchNum }} - {{ gagnant.equipeNom }}</li>
  }
</ul>
```

**Explication :**
- Titre "Les équipes gagnantes:"
- Liste des équipes gagnantes au format : "Match: 1 - Equipe 1"

---

#### Étape 6 : Ajouter le lien dans NavBarComponent

**Fichier :** `src/app/navbar/navbar.component.html`

**Code :**
```html
<nav>
  <a routerLink="/equipes">Liste des équipes</a>
  <a routerLink="/matchs">Liste des matchs</a>
  <a routerLink="/ajouter-match">Ajouter match</a>
  <a routerLink="/resultat">Résultat</a>
</nav>
```

**Explication :**
- Ajout du quatrième lien "Résultat"
- Utilise `routerLink="/resultat"` pour la navigation

---

#### Étape 7 : Configurer le lazy loading dans app.routes.ts

**Fichier :** `src/app/app.routes.ts`

**Code :**
```typescript
import { Routes } from '@angular/router';
// ... autres imports

export const routes: Routes = [
  // ... autres routes
  { 
    path: 'resultat', 
    loadChildren: () => import('./resultat/resultat.module').then(m => m.ResultatModule)
  }
];
```

**Explication :**
- `loadChildren` : Active le lazy loading
- Le module `ResultatModule` n'est chargé que lorsque l'utilisateur accède à `/resultat`
- Améliore les performances en réduisant le bundle initial

---

### Résultat final

✅ **Lien "Résultat" ajouté** dans NavBarComponent

✅ **ResultatModule créé** avec lazy loading

✅ **ResultatComponent fonctionnel** - Affiche les équipes gagnantes

✅ **Logique de détermination** - Compare les scores pour trouver l'équipe gagnante

✅ **Affichage conforme** - Format "Match: 1 - Equipe 1"

---

### Structure des fichiers créés

```
examen-1/
├── src/
│   └── app/
│       ├── resultat/
│       │   ├── resultat.module.ts           ✅ Créé
│       │   ├── resultat-routing.module.ts   ✅ Créé
│       │   └── resultat.component.ts        ✅ Créé
│       ├── navbar/
│       │   └── navbar.component.html        ✅ Modifié (ajout lien Résultat)
│       └── app.routes.ts                    ✅ Modifié (lazy loading)
```

---

### Exemple d'affichage

Si vous avez 2 matchs où :
- Match 1 : Equipe 1 (2) VS Equipe 3 (1) → Equipe 1 gagne
- Match 2 : Equipe 2 (0) VS Equipe 4 (3) → Equipe 4 gagne

L'affichage sera :
```
Les équipes gagnantes:

• Match: 1 - Equipe 1
• Match: 2 - Equipe 4
```

---

### Avantages du lazy loading

- **Performance** : Le module n'est chargé que lorsque nécessaire
- **Bundle size** : Réduit la taille du bundle initial
- **Temps de chargement** : Améliore le temps de chargement initial de l'application

---

## Notes importantes

- Le projet utilise l'architecture **modulaire (standalone)** d'Angular 18
- Tous les composants sont des **standalone components**
- Le routage est configuré dans `app.routes.ts`
- json-server est disponible pour simuler une API REST locale
- **NavBarComponent** est intégré et fonctionnel
- **Routage fonctionnel** - Tous les liens naviguent correctement vers leurs composants respectifs

