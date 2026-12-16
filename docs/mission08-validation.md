# Mission 08 — Validation technique en branche isolée
Date : 16 décembre 2026.
Branche : `webgeny/mission-08-final`.
Référence de départ : `f73c8643c85df761af2c48d5d8e44c258db47b80`.
Branche de production observée avant intervention : `main` à `29a4ef2ad715c1dc07a6439481c1a52866a590db`.

## Résultats locaux
La copie locale est reconstruite depuis le commit 87955a0251aaf24e90768f2ebbc90de80d100ec0 et les 10 fichiers identifiés par la comparaison GitHub vers la branche de départ. Les empreintes des fichiers récupérés correspondent aux blobs GitHub. Les dépendances déjà installées correspondent au package.json et au lockfile inchangés. La configuration Supabase locale est fictive (hôte loopback), les interactions critiques des nouveaux tests font appel à des doublures en mémoire.

- npm run test : 98/98 tests, 16 fichiers, dont 34 nouveaux tests (64/64 avant les corrections).
- TypeScript : `tsc --noEmit -p tsconfig.app.json`, aucune erreur.
- ESLint ciblé sur les fichiers modifiés et les nouveaux tests : aucune erreur, un avertissement react-refresh déjà lié à la cohabitation du hook et de son provider.
- npm run build : succès, avertissement Vite sur un chunk supérieur à 500 kio.

## Portée
- Rôles : sessions absentes, administrateurs, éditeurs, lectrices/lecteurs, absence de rôle, changement de compte, réponses tardives, erreur réseau et réessai sans reconnexion.
- Écrans : 15 modules pour l'administrateur et 14 pour l'éditeur ; module utilisateurs inaccessible à l'éditeur ; appels simulés aux parcours de mot de passe, Google et récupération.
- Actualités : refus de modification en cas de chargement échoué ; contrôle d'une ligne affectée ; aucune double mutation ; formulaire préservé en cas de refus ; suppression réservée à l'administrateur selon les politiques versionnées.
- Utilisateurs : pas d'action lorsque la liste ne peut être vérifiée ; confirmation des changements ; retrait du propre rôle admin désactivé dans l'interface (ce garde-fou n'est pas une nouvelle garantie serveur).
- Programmation : le statut explicite prime sur la date dans les trois formulaires actualités / Coin de l'Archevêque / nominations. Les dates des brouillons ne sont pas conservées. La saisie reste exprimée dans le fuseau horaire local de l'appareil.

## Limites et conditions de publication
Aucun compte, mot de passe, rôle, article, réglage OAuth, migration SQL, variable d'environnement distante ou donnée de production n'a été modifié. Aucun déploiement de production ni fusion n'est autorisé à cette étape.

Ces tests n'établissent pas la réussite d'une connexion réelle des administrateurs de Lomé ni l'état des RLS effectives. Le statut publié et sa date sont filtrés par les requêtes publiques du site ; les migrations GitHub de lecture des tables articles et archbishop_posts ne comportent cependant pas de condition temporelle dans la politique SELECT, contrairement aux nominations. Il faudra contrôler les politiques réellement appliquées avant de certifier un embargo de contenu programmé (y compris la visibilité via une API directe). Ne pas appliquer de migration en production à cette étape. Un contenu strictement sous embargo doit rester brouillon tant que cette garantie serveur n'est pas établie.

Avant fusion : validation sur préproduction protégée avec un compte autorisé et un compte sans rôle ; vérifier Google et mot de passe sans modifier les comptes existants ; vérifier les écritures uniquement sur une base de test ou sur un environnement isolé ; confirmer les politiques de lecture et l'accès aux médias associés ; contrôler le rendu mobile ; confirmer explicitement le passage en production.
