# Mission 03 · 12 décembre 2026

Propositions hors migrations automatiques. Ne jamais initialiser les données historiques dans la base du site.

1. Comparer les règles en place avec les migrations. Vérifier que les administrateurs voient également les brouillons. Tester les rôles sur une copie isolée avec des identités de test.
2. Installer initialisation.sql puis déployer la fonction seed-paroisses dans le projet existant. Elle emploie la session utilisateur. Le serveur et PostgreSQL exigent le rôle administrateur. La transaction se limite à un annuaire entièrement vide. L’ancien jeu de données de 2025 ne constitue pas une sauvegarde.
3. Tester lectures.sql séparément. Vérifier la consultation des fiches publiées, la confidentialité des brouillons, les liens publics, les téléchargements et la gestion des médias par les éditeurs. Vérifier les règles additionnelles avant de conclure sur les accès effectifs.
4. Vérifier en préproduction la connexion, le changement de compte, la déconnexion et les rôles du Conseil sur des données fictives. Aucune modification des mandats ou des vues du Conseil. Le test historique conseilSecurity.integration.sql suppose un mandat en brouillon et ne doit pas être exécuté sur le site.
5. Déployer uniquement après validation. En cas d’incident, suspendre l’import, conserver les archives et rétablir la version précédente de l’interface sans réactiver la fonction ancienne. Reprendre les politiques depuis leur export approuvé si nécessaire.

Pour une sauvegarde complète, prévoir séparément le schéma, les données privées, les accès et les objets médias dans un espace privé chiffré. Ne jamais les versionner ici. Tester une restauration isolée avant toute migration. Les fichiers .env déjà suivis ne sont pas retirés par .gitignore. Vérifier les variables de construction des deux hébergeurs avant de retirer le fichier suivi.
