# Examen 1 — API publique (TypeScript / Angular)

## Configuration & routing

### `appConfig` (`src/app/app.config.ts`)

- **Fournisseurs**:
  - `provideRouter(routes)`
  - `provideHttpClient()`

### `routes` (`src/app/app.routes.ts`)

| Path | Composant / Module | Notes |
|---|---|---|
| `''` | `HomeComponent` | page par défaut |
| `'equipes'` | `ListeEquipesComponent` | liste des équipes |
| `'matchs'` | `ListeMatchsComponent` | liste des matchs |
| `'ajouter-match'` | `MatchComponent` | ajout de match |
| `'modifier-score/:id'` | `UpdateScoreMatchComponent` | édition du score |
| `'resultat'` | `ResultatModule` (lazy) | charge `ResultatComponent` sur `''` |

## Modèles (exportés)

### `Equipe` (`src/app/models/equipe.model.ts`)

```ts
export class Equipe {
  id!: string;
  nom!: string;
  natif!: string;
}
```

### `Score` (`src/app/models/score.model.ts`)

```ts
export class Score {
  equipeA!: number;
  equipeB!: number;
}
```

### `Match` (`src/app/models/match.model.ts`)

```ts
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

## Services (Injectables)

### `EquipeService` (`src/app/services/equipe.service.ts`)

- **Endpoint**: `http://localhost:3000/equipes`

#### `getEquipes(): Observable<Equipe[]>`

Récupère toutes les équipes.

Exemple :

```ts
constructor(private equipeService: EquipeService) {}

ngOnInit(): void {
  this.equipeService.getEquipes().subscribe((equipes) => {
    this.equipes = equipes;
  });
}
```

### `MatchService` (`src/app/services/match.service.ts`)

- **Endpoint**: `http://localhost:3000/matchs`

#### `getMatchs(): Observable<Match[]>`

Liste des matchs.

```ts
this.matchService.getMatchs().subscribe((matchs) => (this.matchs = matchs));
```

#### `getMatchById(id: string): Observable<Match>`

Charge un match par ID.

```ts
this.matchService.getMatchById("123").subscribe((match) => (this.match = match));
```

#### `addMatch(match: Match): Observable<Match>`

Crée un match.

```ts
const match: Match = {
  id: Date.now().toString(),
  date: "2026-01-07",
  heure: "20:00",
  lieu: "Rades",
  equipeA,
  equipeB,
  score: { equipeA: 0, equipeB: 0 }
};

this.matchService.addMatch(match).subscribe();
```

#### `updateMatch(id: string, match: Match): Observable<Match>`

Met à jour un match (PUT).

```ts
this.matchService.updateMatch(match.id, { ...match, score: { equipeA: 1, equipeB: 0 } }).subscribe();
```

## Composants (public surface)

### `AppComponent` (`src/app/app.component.ts`)

- **Selector**: `app-root`
- **Rôle**: layout root (`<app-navbar>`, `<router-outlet>`, `<app-footer>`)
- **Public**:
  - `title: string = 'examen-1'`

### `NavbarComponent` (`src/app/navbar/navbar.component.ts`)

- **Selector**: `app-navbar`
- **Navigation** (`navbar.component.html`):
  - `/equipes`, `/matchs`, `/ajouter-match`, `/resultat`

### `FooterComponent` (`src/app/footer/footer.component.ts`)

- **Selector**: `app-footer`
- **Affichage**: “Match 2025”

### `HomeComponent` (`src/app/home/home.component.ts`)

- **Selector**: `app-home`
- **Affichage**: “home works!”

### `ListeEquipesComponent` (`src/app/liste-equipes/liste-equipes.component.ts`)

- **Selector**: `app-liste-equipes`
- **Route**: `/equipes`
- **Dépendances**: `EquipeService`
- **Public**:
  - `equipes: Equipe[] = []`
  - `ngOnInit()`: charge `getEquipes()`

### `ListeMatchsComponent` (`src/app/liste-matchs/liste-matchs.component.ts`)

- **Selector**: `app-liste-matchs`
- **Route**: `/matchs`
- **Dépendances**: `MatchService`
- **Public**:
  - `matchs: Match[] = []`
  - `ngOnInit()`: charge `getMatchs()`
- **Template**:
  - lien “Modifier Score” → `[routerLink]="['/modifier-score', match.id]"`

### `MatchComponent` (`src/app/match/match.component.ts`)

- **Selector**: `app-match`
- **Route**: `/ajouter-match`
- **Dépendances**: `FormBuilder`, `EquipeService`, `MatchService`, `Router`
- **Public**:
  - `matchForm: FormGroup`
  - `equipes: Equipe[] = []`
  - `errorMessage: string = ''`
  - `getFieldError(fieldName: string): string`: retourne “Ce champ est obligatoire” si invalide/touché
  - `ngOnInit()`: charge `equipes`
  - `onSubmit()`: validations métier + `addMatch()` + navigation `/matchs`

### `UpdateScoreMatchComponent` (`src/app/update-score-match/update-score-match.component.ts`)

- **Selector**: `app-update-score-match`
- **Route**: `/modifier-score/:id`
- **Dépendances**: `ActivatedRoute`, `Router`, `FormBuilder`, `MatchService`
- **Public**:
  - `scoreForm: FormGroup`
  - `match: Match`
  - `matchId: string`
  - `ngOnInit()`: lit `id` de l’URL, charge `getMatchById()`, `patchValue()` du formulaire
  - `onSubmit()`: construit un `updatedMatch`, appelle `updateMatch()`, puis navigue `/matchs`

### `ResultatModule` (`src/app/resultat/resultat.module.ts`)

- **Chargé via** lazy-loading sur `/resultat`
- **Déclare** `ResultatComponent`

### `ResultatRoutingModule` (`src/app/resultat/resultat-routing.module.ts`)

- **Route interne** du module: `''` → `ResultatComponent`

### `ResultatComponent` (`src/app/resultat/resultat.component.ts`)

- **Selector**: `app-resultat`
- **Route**: `/resultat` (via `ResultatRoutingModule`)
- **Dépendances**: `MatchService`
- **Public**:
  - `equipesGagnantes: { matchNum: number; equipeNom: string }[]`
  - `ngOnInit()`: charge `getMatchs()` et calcule les gagnants

