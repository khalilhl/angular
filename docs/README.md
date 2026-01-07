# Documentation API (workspace)

Ce dossier contient la documentation **des APIs publiques** (classes TypeScript exportées, services Angular, composants, routes) pour les deux applications Angular du workspace.

## Projets

- **Examen 1 (Matchs / Équipes)**: `docs/examen-1/USAGE.md`, `docs/examen-1/API.md`
- **Examen 2 (Albums / Photos)**: `docs/examen-2/USAGE.md`, `docs/examen-2/API.md`

## Convention “API publique”

Dans ce repo, on considère “public” comme :

- **TypeScript exporté** (`export class`, `export interface`)
- **Services Angular** exposant des méthodes consommables depuis d’autres composants
- **Composants Angular** (sélecteurs, `@Input()`, méthodes/propriétés publiques de classe utilisées par templates ou parents)
- **Routes** (chemins navigables)

