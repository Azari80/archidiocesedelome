## Refonte du sous-menu "Services diocésains"

Réorganisation complète des pages services avec design premium, images illustratives, et navigation moderne — sans casser l'existant.

### 1. Infrastructure & navigation

- **ScrollToTop** : ajouter un composant global qui remonte en haut à chaque changement de route (`src/components/ScrollToTop.tsx` + intégration dans `App.tsx`).
- **BackButton** : déjà présent via `SectionPage`, vérifier qu'il s'affiche partout.
- **Images illustratives** : générer ~12 photos pastorales premium (catéchèse, jeunes, santé, liturgie, école, vocations, communications, droit, OCDI, missions, secrétariat, œuvres) dans `src/assets/services/`.

### 2. Refonte du hub `/archidiocese/services`

Remplacer `ServicesDiocesainsPage.tsx` par une grille horizontale moderne (style diocesemontreal) :
- Bandeau hero épuré
- Grille de **cartes premium** (image de fond + overlay doré + titre + description + bouton "Voir plus")
- 3 colonnes desktop / 2 tablette / 1 mobile
- Animation `hover-scale` + `fade-in`
- Catégories en onglets ou bandeaux séparateurs

**Nouveaux services à intégrer dans la liste** :
1. Services administratifs
2. Service des communications
3. Service du droit
4. Service de la catéchèse
5. Pastorale de la famille
6. Pastorale des jeunes prêtres *(nouveau)*
7. Pastorale des jeunes dans le diocèse
8. Pastorale de la santé
9. Conseil pour le Développement Humain Intégral & OCDI *(remplace Caritas)*
10. Enseignement catholique *(nouveau)*
11. Équipe Pastorale des Vocations *(nouveau)*
12. Coordination des prêtres en mission à l'étranger *(nouveau)*
13. Service de la liturgie et de la musique sacrée
14. Secrétariats généraux et autres institutions *(nouveau)*
15. Œuvres diocésaines *(nouveau)*

### 3. Mise à jour des données (`src/data/diocese.ts`)

Enrichir/ajouter les entrées avec responsables, adresses, téléphones fournis.

### 4. Pages détail (créées ou enrichies)

Toutes utilisent `SectionPage` (qui inclut déjà le `BackButton`) et combinent :
- **Hero image** illustrative
- **Cartes premium** pour les responsables
- **Accordéons** (composant `ui/accordion`) pour longues listes
- **Tableaux responsive** (composant `ui/table`) pour les organes
- **Bandeaux horizontaux** pour les sous-services

Pages à créer/refondre :
- `ServicesAdministratifsPage` — coordonnées + secrétariats (Sr Judith, M. Matty, R.P. Ebizo)
- `CommunicationsPage` — sous-organes (CDCS, Ediverbum, BIDISA, CEDICOM, TV Spes) en cartes
- `DroitPage` — Chancellerie, Tribunal Interdiocésain, Tribunal diocésain en accordéons
- `CatechesePage` — R.P. Ahiadzipe + Centre "Parole et Vie"
- **NEW** `PastoraleFamillePage`
- **NEW** `PastoraleJeunesPretresPage`
- **NEW** `PastoraleJeunesPage`
- `SantePage` — équipe + sous-équipe santé des prêtres (accordéon)
- **NEW** `OcdiPage` (remplace Caritas, redirection conservée)
- **NEW** `EnseignementCatholiquePage`
- **NEW** `VocationsPage`
- **NEW** `MissionEtrangerPage` — cartes par continent/pays
- **NEW** `LiturgieMusiquePage`
- **NEW** `SecretariatsGenerauxPage` — accordéons
- **NEW** `OeuvresDiocesainesPage` — grand hub avec accordéons (Séminaires, UC, St-Joseph, TV Spes, Centre Christ Rédempteur, Institut St Paul, Centre Catéchétique, OPM, Foyer sacerdotal)

### 5. Mise à jour de la navigation

Mettre à jour `Navbar.tsx` (sous-menu "Services diocésains") + routes dans `App.tsx`.

### Notes techniques

- Aucun changement de schéma DB, aucune migration
- Réutilisation maximale des composants existants (`SectionPage`, `Card`, `Accordion`, `Table`, `BackButton`)
- Tokens design (gold/navy/ivory) conservés
- Images générées via `imagegen` (qualité standard) puis importées en ES6
- Responsive : grilles `sm:grid-cols-2 lg:grid-cols-3`, conteneurs `max-w-6xl`, padding adaptatif
