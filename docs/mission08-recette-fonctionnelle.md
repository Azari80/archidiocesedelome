# Mission 08 — Recette fonctionnelle : préproduction et audit en lecture seule

Date : 16 décembre 2026. Version du code contrôlée : `532957f633657c15a1aafae1c29d8230f2390024`.
Préproduction Vercel : `dpl_2AbU2vyWt7tq4QB8eQEEHQQ3Mfmr`, READY, issue de `webgeny/mission-08-final`. La protection Vercel est activée sur les déploiements hors domaines personnalisés. La branche `main` et la version publiée Lovable sont restées au commit `29a4ef2ad715c1dc07a6439481c1a52866a590db` lors des vérifications.

## Résultats observés — base Lovable Cloud de Lomé (lecture seule)

- RLS activée sur articles, archbishop_posts, nominations, user_roles et profiles.
- 4 comptes avec rôle admin, tous dotés du droit d'édition et du droit admin. 2 comptes portent le rôle editor, dont 1 également admin. Aucun changement de compte ni de rôle.
- private.can_edit(NULL) et private.has_role(NULL,'admin') retournent false.
- Les politiques d'insertion et de modification éditoriales vérifient private.can_edit(auth.uid()); les suppressions éditoriales vérifient private.has_role(auth.uid(),'admin').
- La gestion des rôles vérifie le rôle admin côté base; la lecture des rôles propres est permise au compte concerné.
- Les lectures publiques anon sont accordées sur les trois tables éditoriales ; la RLS demeure déterminante.

| Module | Publiés | Brouillons | Publications futures | Publiés sans date | Politique de lecture du public |
|---|---:|---:|---:|---:|---|
| articles | 54 | 0 | 0 | 0 | Statut uniquement |
| archbishop_posts | 3 | 0 | 0 | 0 | Statut uniquement |
| nominations | 2 | 0 | 0 | 0 | Statut ET date |

Le décompte UTC du 19 décembre 2026 est également nul pour chacune des trois tables. Aucun contenu, URL de média, identifiant personnel ni mot de passe n'a été extrait. Une des deux catégories de stockage (buckets) est publique : un embargo fort exige en plus de contrôler l'accès aux pièces jointes et médias, dont les URL publiques peuvent ne pas être couvertes par la RLS des lignes.

## Correctif proposé — NE PAS EXÉCUTER en production à ce stade

Les deux politiques autorisent actuellement un contenu portant le statut published, même si published_at est futur. Proposer le même filtre temporel que pour nominations, sans changer les fonctions d'autorisation ni les droits en écriture :

```sql
-- Proposition à tester sur une base isolée; non exécutée.
BEGIN;
ALTER POLICY "Articles publiés visibles par tous" ON public.articles
USING (
  (status = 'published' AND (published_at IS NULL OR published_at <= now()))
  OR private.can_edit(auth.uid())
);
ALTER POLICY "Coin Archevêque publié visible par tous" ON public.archbishop_posts
USING (
  (status = 'published' AND (published_at IS NULL OR published_at <= now()))
  OR private.can_edit(auth.uid())
);
COMMIT;
```

Une publication ancienne sans date reste visible par compatibilité avec la règle des nominations (aucune ligne publiée de ce type n'a été détectée). Le stockage n'est pas modifié. Le correctif est documenté, pas ajouté aux migrations automatiques, afin d'éviter une application inopinée.

### Vérification du prédicat SQL (SELECT sur valeurs fictives)

Première vérification : 8/8 cas réussis dans PostgreSQL : visiteur/brouillon refusé; publication passée, immédiate et historique sans date autorisées; publication future refusée; éditeur/brouillon et éditeur/publication future autorisés; autre statut refusé. Cela confirme le prédicat logique, pas le déploiement effectif des politiques ni un test d'intégration end-to-end par API. D'après les décomptes de l'instant, aucune ligne publiée ne serait masquée.

Seconde vérification en lecture seule, le 16 décembre 2026 : 32/32 cas réussis (8 scénarios pour chacun des profils visiteur, lecteur authentifié sans droit d'édition, éditeur et administrateur). Les identités des scénarios sont fictives, le droit d'édition est simulé par un booléen ; ce n'est pas un test de session réelle. La comparaison des décomptes en base confirme que les 59 contenus publiés (54 articles, 3 contenus de l'archevêque, 2 nominations) restent visibles selon le prédicat proposé. Aucun contenu daté du 19 décembre UTC dans ces trois tables lors du contrôle.

Le script `security/mission08-embargo-recette.sql` fournit une recette PostgreSQL RLS synthétique : base vide dédiée obligatoirement nommée mission08_embargo_test, rôles et identités fictifs, reproduction de la fuite initiale, application des deux politiques candidates, vérifications des quatre profils sur trois tables, ROLLBACK. Il est hors migrations automatiques. Le script n'a pas été exécuté : aucun serveur PostgreSQL local isolé disponible. Il devra être exécuté sur une base jetable (puis une recette sur clone Supabase avec fonctions et sessions réelles), jamais sur la production. 

Les 98 tests front-end (16 fichiers) ont été relancés avec succès. Avertissements non bloquants : descriptions de dialogues (accessibilité), Fast Refresh ciblé et chunk Vite supérieur à 500 kB. Aucun changement fonctionnel du code depuis la version contrôlée.

Référence : [RLS Supabase](https://supabase.com/docs/guides/database/postgres/row-level-security).

## Recette restant à effectuer au 16 décembre 2026 (état historique)

L'accès interactif au preview est passé par la protection Vercel et le navigateur n'a pas autorisé l'écran d'authentification Vercel. Aucun contournement de protection, changement de compte, ni nouvelle autorisation de partage n'a été réalisé. L'administrateur doit ouvrir le preview avec son accès Vercel existant, puis vérifier la connexion diocésaine. L'isolation de la base de preview n'étant pas certifiée, s'en tenir à la consultation sans sauvegarde ni suppression de données.

- Vérifier une session autorisée réelle (Google ou identifiant/mot de passe existants), chargement du tableau de bord, module utilisateurs, navigation et déconnexion locale.
- Vérifier un compte éditeur existant si disponible et l'absence du module réservé aux admins, uniquement en lecture.
- Vérifier la recette des écritures, les droits anonymes/éditoriaux et les médias sur une base de test isolée.
- Avant toute mise en production : présenter et faire approuver le correctif de RLS, établir la recette d'intégration, et réserver une validation du déploiement séparée.

**Conclusion au 16 décembre (état historique) :** GO technique (98 tests locaux, compilation Vercel READY de la version contrôlée) ; recette fonctionnelle réelle et garantie de confidentialité des publications programmées alors non validées. Aucun SQL de mutation ou DDL exécuté, aucune donnée modifiée, aucune fusion de main, aucune publication Lovable.


## Incident Google Vercel — 16 décembre 2026

Le titulaire du compte diocésain utilise exclusivement Google. Ses captures montrent la page /auth sur le déploiement Vercel protégé puis une page introuvable sur /~oauth/initiate. Le SDK Lovable 1.1.2 utilise ce chemin relatif, sans équivalent dans le routage Vercel. Le parcours de production Lovable reste inchangé.

Le correctif sélectionne Supabase Auth natif uniquement sur l'alias vérifié de la branche Mission 08, ou son URL de déploiement immuable si les métadonnées Vercel confirment la branche et le target preview. L'appel utilise le même client Supabase et la destination /admin de l'origine courante; aucune intervention sur OAuth côté serveur, aucun changement de compte, de mot de passe, de privilège, de variable d'environnement ni de production. Les erreurs sont affichées sans accorder d'accès.

Résultats locaux : 112/112 tests, TypeScript et build Vite réussis, ESLint ciblé sans erreur ni avertissement. Les services d'authentification sont simulés dans ces tests. La disponibilité du fournisseur Google natif sur Lovable Cloud et l'autorisation du callback de préproduction restent à confirmer par la connexion réelle du titulaire. Un éventuel refus du fournisseur ou de l'URL de retour nécessitera une décision distincte; ne pas modifier la configuration partagée de production sans accord.


## Recette de connexion réelle — 17 décembre 2026

Version testée : commit `8233f2c2728af93f08fb3356092f6f5d78334d91`, déploiement Vercel preview READY `dpl_GkMmJQvExWw7unduzT1JYDNe6tXo`.

Le titulaire a ajouté dans Google Cloud le callback Supabase natif en conservant les quatre callbacks Lovable existants (capture de confirmation d'enregistrement), puis a autorisé la destination /admin de l'alias Vercel de Mission 08 dans Lovable Cloud, sans changer la Site URL ni les méthodes de connexion. Il s'agit de réglages additifs de l'authentification partagée réalisés par le titulaire, pas d'une modification de la branche principale ou des contenus publics. Le résultat observé est la capture du tableau de bord Vercel /admin avec le rôle Administrateur et les 15 accès rapides. Le titulaire confirme ensuite que les tests fonctionnent, notamment la déconnexion et la reconnexion Google. Aucune capture ou information personnelle du titulaire n'est versionnée dans le dépôt.

Contrôle complémentaire agrégé en lecture seule : cinq comptes existants, quatre comptes avec rôle admin et deux avec rôle editor (un cumul déjà constaté), 54 articles, 3 contenus du Coin de l'Archevêque, 2 nominations publiés : décomptes inchangés depuis le contrôle précédent. Ces décomptes ne sont pas une preuve exhaustive de non-modification des lignes. Les 112 tests applicatifs et les 32 contrôles SQL de prédicat sont validés ; la recette réelle de connexion administrateur, déconnexion et reconnexion est validée.

**GO pour le parcours Google de préproduction.** La recette des écritures et des permissions effectives sur une base isolée, le test réel du profil éditeur si disponible, la confidentialité des médias et l'embargo RLS restent à valider. Aucun DDL exécuté ni fusion de main. Ne pas confondre cette validation avec un GO de production global. Les quatre comptes titulaires de droits administrateurs ne sont pas tous testés individuellement.
