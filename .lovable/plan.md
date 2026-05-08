# Mise à jour premium — Archidiocèse de Lomé

Travail vaste organisé en 4 lots. Aucune refonte : on enrichit l'existant.

## Lot 1 — Identité visuelle & UX globale

1. **Footer premium** (`src/components/Footer.tsx` réécrit)
   - 4 colonnes (Identité+adresse, Contact, Liens rapides, Horaires + réseaux)
   - Fond `navy-dark` avec accents `gold-gradient`, icônes Lucide (MapPin, Phone, Mail, Globe, Clock)
   - Coordonnées complètes fournies (561 rue Aniko Palako, BP 348, 3 téléphones, archlom@yahoo.fr)
   - **Google Maps** embed responsive (iframe vers Archevêché de Lomé)
   - Mention WEBGENY cliquable → https://www.web-geny.com (déjà présente, on la garde et stylise)

2. **Boutons premium** (`src/components/ui/button.tsx`)
   - Nouvelles variantes `premium` et `gold` (gradient doré, ombre douce, hover scale subtil, transition 300ms)
   - Coins `rounded-lg`, `shadow-md hover:shadow-lg`
   - Conserver variantes existantes pour ne rien casser

3. **Typographie justifiée** (`src/index.css`)
   - Classe utilitaire `.prose-justify` + application via `[data-justify]` aux paragraphes longs dans `SectionPage`
   - `text-align: justify; hyphens: auto;` avec `text-align: left` sous `sm:` pour mobile (éviter espaces cassés)

4. **Menu premium** (`src/components/Navbar.tsx`)
   - Renforcer effet verre (`backdrop-blur-xl`, `bg-ivory/90`)
   - Ombre dorée subtile au scroll, transitions plus fluides
   - Garder structure actuelle

5. **Recherche globale** (nouveau `src/components/SearchDialog.tsx`)
   - Loupe dans la Navbar (desktop + mobile)
   - Dialog (cmd+k style) : recherche fuzzy dans les pages statiques (titres + routes du menu) et articles publiés (Supabase)
   - Résultats avec highlight, navigation au clavier

## Lot 2 — Pages & navigation

6. **Page Sacrements** (nouveau `src/pages/SacrementsPage.tsx` + route `/sacrements`)
   - Hero spirituel + 7 cartes (Baptême, Confirmation, Eucharistie, Réconciliation, Onction, Ordre, Mariage)
   - Chaque carte : icône Lucide, courte description, image illustrative
   - CTA bas de page : "Contactez votre paroisse pour le catéchisme" → lien `/paroisses`
   - QuickAccess : `Sacrements` → `/sacrements`, `Vocation` → `/services/vocations`

7. **Page Archevêque** (`src/pages/ArchbishopPage.tsx`)
   - Retirer l'image d'armoiries, conserver photo officielle + contenu

8. **Page d'accueil** (`src/pages/Index.tsx`)
   - Réordonner : Hero → ParallaxQuote → **WelcomeSection** → LiveSection → AnnouncementSection → NewsSection → ChurchToday → Agenda → ParallaxSection → QuickAccess → Footer

9. **Pôle communication** (`src/data/diocese.ts`)
   - Retirer Père Placide TEFE et Richard FINI

10. **Équipe liturgique** (`src/data/diocese.ts`)
    - Fusionner les multiples occurrences de R.P. René TETEGAN-BENISSAN en une seule entrée groupant ses fonctions

11. **Bandeau bas page Liturgie** (`src/pages/services/LiturgiePage.tsx`)
    - Remplacer bloc Sacristie par bandeau spirituel (citation liturgique, gradient doré sur fond ivoire, lumineux)

## Lot 3 — Coin de l'Archevêque

12. **Migration DB** (`archbishop_posts`)
    - Colonnes domaine : `category` (enum: agenda, catecheses, homelies, decrets, publications, messages), `title`, `slug`, `excerpt`, `content`, `cover_image_url`, `published_at`, `status`, `display_date`
    - RLS : lecture publique si `status='published'`, écriture via `private.can_edit`, delete admin (mêmes patterns que `articles`)
    - Hook `useArchbishopPosts(category?)`

13. **Page** `src/pages/ArchbishopCornerPage.tsx` + route `/archeveque/coin`
    - Hero photo Mgr Gaglo
    - `Tabs` shadcn : 6 onglets (Agenda, Catéchèses, Homélies, Décrets, Publications, Messages pastoraux)
    - Cartes premium par onglet, tri par date
    - Lien depuis Navbar (sous "Archevêque")

14. **Admin** `src/components/admin/ArchbishopPostsAdmin.tsx`
    - CRUD + sélecteur catégorie + ImageUploader + planification (`published_at`)
    - Onglet ajouté dans `AdminPage`

## Lot 4 — Polish & QA

- Vérifier responsive 753px (viewport actuel utilisateur)
- Pas de couleurs hardcodées (tokens HSL only)
- Conserver tous les imports/exports existants

## Détails techniques

- Aucune refonte du design system, uniquement extensions de tokens si besoin
- Réutilisation max : `Card`, `Tabs`, `Dialog`, `Accordion`, `BackButton`, `SectionPage`, `ImageUploader`
- Images : génération via `imagegen` pour les 7 sacrements (sm) + bandeau liturgique
- Aucun changement aux fichiers Supabase auto-générés
