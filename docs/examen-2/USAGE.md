# Examen 2 — Guide d’utilisation

Application Angular 18 (standalone components) pour gérer des **albums** et afficher des **photos** par album via un backend simulé `json-server`.

## Démarrage

Depuis `examen-2/` :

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

> Si vous lancez `examen-1` et `examen-2` en même temps, vous devrez changer l’un des ports (Angular ou json-server) pour éviter les conflits.

## Navigation (routes)

Voir `src/app/app.routes.ts`.

- `/` → Home (image)
- `/albums` → liste des albums (suppression + lien vers photos)
- `/albums/photos/:id` → photos d’un album (par ID)
- `/archives` → liste des albums archivés (`archived=1`)
- `/add-album` → formulaire d’ajout d’album (validations)

## Backend (json-server): endpoints

Les services front consomment ces endpoints :

- **Albums**:
  - `GET /albums`
  - `GET /albums/:id`
  - `GET /albums?archived=1`
  - `POST /albums`
  - `DELETE /albums/:id`
- **Photos**:
  - `GET /photos?idAlbum=<albumId>`

Le fichier de données local est `examen-2/db.json`.

## Flux fonctionnels

### Lister les albums

Chemin: `/albums`

- Charge `GET /albums`.
- Affiche un bouton “supprimer” par album → `DELETE /albums/:id`.
- Le titre est un lien vers `/albums/photos/:id`.

### Lister les photos d’un album

Chemin: `/albums/photos/:id`

- Lit `:id` depuis l’URL.
- Charge l’album via `GET /albums/:id` (pour afficher le titre).
- Charge les photos via `GET /photos?idAlbum=:id`.

### Albums archivés

Chemin: `/archives`

- Charge `GET /albums?archived=1`.

### Ajouter un album

Chemin: `/add-album`

- Validations:
  - `title` obligatoire + lettres/chiffres uniquement (`/^[a-zA-Z0-9]+$/`)
  - `coverPicture` optionnel, mais min 5 caractères si renseigné
- Calcule un ID auto-incrémenté côté client.
- Poste un album avec `archived: 0` et `creationDate = aujourd’hui (YYYY-MM-DD)`.
- Redirige vers `/albums`.

