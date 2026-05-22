## Plan d'intervention ciblé (économie de crédits)

Je regroupe tout en **modifications minimales**, sans refonte ni recréation de pages existantes.

---

### A. Corrections rapides

1. **`src/pages/ArchbishopPage.tsx`** — la ligne « 2024 Administrateur apostolique » est **déjà correcte** dans le code actuel. Aucune modification nécessaire (sauf si vous voyez encore 2025 en preview → vider le cache).
2. **`src/components/Navbar.tsx`** — ajuster padding/alignement/taille du logo pour un rendu intégré premium (pas de refonte, juste tweaks Tailwind sur le conteneur médaillon existant).

---

### B. Module Nominations dynamique

**B1. Base de données (1 migration)**
Nouvelle table `nominations` :
- `year`, `decree_number`, `title`, `excerpt`, `content`, `cover_image_url`, `pdf_url`, `category`, `status` (draft/published/scheduled), `published_at`
- RLS : lecture publique des `published` avec `published_at <= now()`, écriture réservée aux `admin` (réutilise `has_role` existant).
- Bucket storage `nominations-pdfs` (public read) pour les PDF + réutilise bucket images existant.

**B2. Admin (`src/components/admin/NominationsAdmin.tsx`)**
- Copié sur le pattern de `ArticlesAdmin.tsx` / `ArchbishopPostsAdmin.tsx` existants (CRUD, upload image via `ImageUploader`, upload PDF, statut, programmation).
- Ajout d'un onglet « Nominations » dans `AdminPage.tsx`.

**B3. Hook + page publique**
- `src/hooks/useNominations.tsx` (calqué sur `useArticles`).
- Refonte minimale de `src/pages/NominationsPage.tsx` :
  - Données dynamiques depuis Supabase (fallback liste vide → message « Aucune nomination publiée »).
  - Filtres : année (select), catégorie (select), recherche (input).
  - Si `pdf_url` absent → boutons remplacés par mention « Document bientôt disponible ».
  - Conserve le design ivoire/doré actuel.

**B4. Programmation**
- Filtre côté requête : `status = 'published' AND published_at <= now()` (les `scheduled` deviennent visibles automatiquement à leur date).

---

### C. Publications de l'Archevêque — rendu premium

Modification ciblée de la section « publications » dans **`src/pages/ArchbishopCornerPage.tsx`** (ou composant équivalent) :
- Cartes éditoriales : couverture en **`object-contain`** (plus de coupe), ratio livre préservé, fond ivoire, ombre douce, coins arrondis, hover subtil.
- Layout : desktop = couverture gauche / contenu droite ; mobile = couverture centrée au-dessus.
- Affichage : titre, sous-titre, auteur, date, description, maison d'édition (si présente dans le champ existant).
- Boutons dorés : « Lire un extrait », « Télécharger », « Voir la publication » (n'affiche que ceux dont l'URL existe).

---

### Périmètre exclu (pour économiser)
- Pas de refonte du Hero ni de la structure globale.
- Pas de modification des couleurs, menus, routes.
- Réutilisation maximale : `ImageUploader`, `has_role`, patterns admin existants, design tokens.

---

### Ordre d'exécution
1. Migration Supabase (nominations + bucket).
2. Hook + admin + page publique nominations.
3. Ajustement logo navbar.
4. Rendu premium publications.

**Total estimé : ~6 fichiers créés/modifiés + 1 migration.**

Confirmez-vous ce plan ? Je peux aussi commencer uniquement par le module Nominations (B) si vous voulez phaser pour économiser davantage.