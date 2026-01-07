# Examen 1 — Guide d’utilisation

Application Angular 18 (standalone components) pour gérer des **équipes** et des **matchs** via un backend simulé `json-server`.

## Démarrage

Depuis `examen-1/` :

```bash
npm install
```

Dans **un terminal** (API REST locale) :

```bash
npm run json-server
```

Dans **un autre terminal** (frontend Angular) :

```bash
npm start
```

- **Frontend**: `http://localhost:4200`
- **API (json-server)**: `http://localhost:3000`

## Navigation (routes)

Voir `src/app/app.routes.ts`.

- `/` → Home
- `/equipes` → liste des équipes
- `/matchs` → liste des matchs + lien “Modifier Score”
- `/ajouter-match` → formulaire d’ajout de match
- `/modifier-score/:id` → formulaire de modification du score d’un match
- `/resultat` → module lazy-loaded affichant les gagnants

## Backend (json-server): endpoints

Les services front consomment ces endpoints :

- **Équipes**: `GET /equipes`
- **Matchs**:
  - `GET /matchs`
  - `GET /matchs/:id`
  - `POST /matchs`
  - `PUT /matchs/:id`

Le fichier de données local est `examen-1/db.json`.

## Flux fonctionnels

### Ajouter un match

Chemin: `/ajouter-match`

- Charge la liste des équipes depuis `GET /equipes`.
- Valide côté client :
  - date ≥ aujourd’hui
  - équipes différentes
  - même `natif` pour les 2 équipes
- Envoie le match via `POST /matchs` avec score initial `0-0`.
- Redirige vers `/matchs`.

### Modifier un score

Chemin: `/modifier-score/:id`

- Charge le match via `GET /matchs/:id`.
- Met à jour via `PUT /matchs/:id`.
- Redirige vers `/matchs`.

### Résultats (gagnants)

Chemin: `/resultat`

- Lazy-loading de `ResultatModule`.
- Récupère `GET /matchs` puis calcule l’équipe gagnante par match à partir des scores.

