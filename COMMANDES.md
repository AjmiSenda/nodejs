
## TP Déploiement continu

| Commande | Rôle |
|---|---|
| `curl -fsS -X POST "<URL_DU_HOOK>"` | Appelle le Deploy Hook Render pour déclencher un déploiement (`-f` échoue si erreur HTTP, `-sS` silencieux mais affiche les erreurs, `-X POST` méthode POST). Clé du hook masquée : `<URL_DU_HOOK>` |
| `curl -fsS "<APP_URL>/health"` | Vérifie que l'application déployée répond (smoke test) |
| `sleep 60` | Attend 60 secondes que le déploiement démarre |
| `seq 1 20` | Génère les nombres de 1 à 20, utilisé pour la boucle de nouvelles tentatives |
| `for i in $(seq 1 20); do ... done` | Répète le test jusqu'à 20 fois |
| `exit 0` / `exit 1` | Termine le script en succès (0) ou en échec (1) : le job devient vert ou rouge |
