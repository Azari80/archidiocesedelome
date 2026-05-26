# Plan — Centre Média Officiel "Prise de Possession Canonique"

Objectif : transformer le site en plateforme officielle de l'événement du 30 mai 2026 **sans casser la structure existante**, en réutilisant au maximum les médias déjà présents (cathédrale, portraits Mgr Gaglo, sliders).

---

## 1. Barre institutionnelle flottante (haut du site)
Nouveau composant `TopAnnouncementBar.tsx` monté au-dessus du `Navbar` dans `Index.tsx` (et pages clés).
- Fin bandeau bleu profond / blur premium
- Texte : « Bienvenue sur le nouveau site officiel de l'Archidiocèse de Lomé »
- Bouton or discret → `/prise-de-possession-canonique`
- Dismissable (localStorage), apparition douce

## 2. Hero institutionnel premium (homepage)
Édition **ciblée** de `HeroSlider.tsx` (ou `HeroSection.tsx` selon ce qui est utilisé) :
- Réduction tailles titres, plus d'air, overlay dégradé plus solennel (navy → transparent)
- Badge premium « ÉVÉNEMENT OFFICIEL — 30 MAI 2026 » (or sur bleu)
- Countdown repositionné en bas-droite, semi-transparent, cadre verre
- Nouveau bouton rouge liturgique **« SUIVRE EN DIRECT »** avec pulse animé
- CTA secondaire « Lire l'actualité » repris en style outline or
- Aucun changement de structure ni route

## 3. Section homepage : « Événement exceptionnel »
Nouveau composant `EventHighlightSection.tsx` inséré dans `Index.tsx` après `WelcomeSection`.
- 4 cartes premium (image existante + overlay or, hover doux) :
  1. Programme officiel → `/prise-de-possession-canonique#programme`
  2. Qui est Mgr Gaglo ? → `/archeveque-de-lome`
  3. Suivre le direct → `/prise-de-possession-canonique#live`
  4. Galerie historique → `/prise-de-possession-canonique#galerie`

## 4. Section homepage : « Lancement officiel du portail »
Nouveau composant `PortalLaunchSection.tsx` inséré avant `Footer`.
- Titre, texte institutionnel, 4 icônes (communication, actualités, ressources, retransmissions)
- Bouton « Découvrir le portail »

## 5. Popup premium « Site officiel en ligne »
Nouveau composant `WelcomeModal.tsx` (Dialog shadcn) monté dans `Index.tsx`.
- Affiché 1x via localStorage (`adl-welcome-v1`)
- Apparition après 1.5s, fade doux
- Boutons : « Découvrir » / « Suivre le direct »

## 6. Nouvelle page `/prise-de-possession-canonique`
Création de `src/pages/PrisePossessionCanoniquePage.tsx` + route dans `App.tsx`.
Sections (toutes avec ancres) :
- **Hero** : portrait existant + cathédrale, titre, sous-titre, 4 boutons (Direct, Programme, Livret, Galerie)
- **#message** — Mot de l'Archevêque (portrait + texte + signature)
- **#programme** — Timeline liturgique premium (accueil, procession, messe, installation à la cathèdre, allocutions, bénédiction)
- **#live** — Section live (embed YouTube via `useLiveStream` existant, fallback élégant, badge LIVE pulse, lien Facebook)
- **#temps-forts** — Feed « Temps forts de la journée » (réutilise `useArticles` filtré par tag `evenement-30-mai` ou catégorie dédiée — fallback statique si vide)
- **#galerie** — Grille masonry des images existantes + lightbox léger (Dialog)
- **#homelie** — Cartes PDF (réutilise `PdfUploader` / pattern Nominations, fallback « Bientôt disponible »)
- **#presse** — Revue de presse (liens médias + cartes)

SEO via `react-helmet-async` :
- Title spécifique, meta description, OG, JSON-LD `Event` (startDate 2026-05-30, location Cathédrale Sacré-Cœur Lomé)

## 7. SEO global homepage
- Mise à jour `index.html` : description enrichie événement, OG renforcé
- Helmet sur la nouvelle page

## 8. Mobile & performance
- Tous nouveaux composants mobile-first (testés à 375px / 753px viewport actuel)
- Images existantes en `loading="lazy"` sauf hero LCP
- Animations CSS pures (pas de lib supplémentaire) — réutilise `animate-fade-up` existant
- Variantes Tailwind sur tokens existants (`gold`, `navy`, `--destructive` pour rouge liturgique)

---

## Détails techniques

**Fichiers créés** (~7) :
- `src/components/TopAnnouncementBar.tsx`
- `src/components/home/EventHighlightSection.tsx`
- `src/components/home/PortalLaunchSection.tsx`
- `src/components/WelcomeModal.tsx`
- `src/components/event/EventHero.tsx`
- `src/components/event/EventTimeline.tsx`
- `src/pages/PrisePossessionCanoniquePage.tsx`

**Fichiers modifiés** (~4, édits ciblés) :
- `src/App.tsx` — 1 route ajoutée + `HelmetProvider` si pas déjà
- `src/pages/Index.tsx` — insertion 3 composants
- `src/components/HeroSlider.tsx` — overlay, badge, countdown repositionné, bouton LIVE
- `src/components/Navbar.tsx` — décalage si TopBar présente
- `index.html` — meta description / OG événement
- `src/main.tsx` — `HelmetProvider` (si nécessaire)

**Dépendance ajoutée** : `react-helmet-async` (pour SEO par route)

**Tokens** : aucun nouveau ; réutilisation `gold`, `navy`, `destructive`. Ajout éventuel d'un keyframe `pulse-live` dans `index.css`.

**Pas touché** : backend, schémas DB, autres pages, menus existants, couleurs principales, RLS, structure routes.

**Aucune nouvelle image générée** — réutilisation de `hero-cathedral.jpg`, portraits Mgr Gaglo déjà présents dans `/src/assets` et photos déjà uploadées (table `articles`/`media`).

---

## Estimation
~7 créations + 5 édits ciblés + 1 dépendance. Pas de migration DB. Pas de refonte.

Voulez-vous que je procède sur **l'ensemble** du plan, ou préférez-vous **phaser** (ex : phase 1 = TopBar + Hero amélioré + page événement ; phase 2 = popup + sections homepage ; phase 3 = SEO/JSON-LD) pour mieux maîtriser les crédits ?
