TP 4 Tests et Docker Hub
Commande	Rôle
docker --version	Affiche la version de Docker installée
docker info	Vérifie que le daemon Docker répond et affiche sa configuration
npm install --save-dev jest supertest	Installe Jest et Supertest comme dépendances de développement
mkdir -p src tests/unit tests/integration	Crée l'arborescence du code et des tests (sans erreur si elle existe)
npm run test:unit	Lance uniquement les tests unitaires
npm run test:integration	Lance uniquement les tests d'intégration
npm test	Lance tous les tests avec Jest
npm ci	Installe exactement les versions de package-lock.json (recommandé en CI et dans un Dockerfile)
npm ci --omit=dev	Comme npm ci, mais sans les dépendances de développement
docker build -t nodejs:1.0 .	Construit l'image à partir du Dockerfile, avec le nom nodejs et le tag 1.0
docker images	Liste les images locales et leur taille
docker run -d -p 3000:3000 --name nodejs-app nodejs:1.0	Lance un conteneur en arrière-plan et publie le port 3000
curl http://localhost:3000/	Teste une route de l'application en ligne de commande
docker logs nodejs-app	Affiche les logs du conteneur
docker stop nodejs-app	Arrête le conteneur
docker rm nodejs-app	Supprime le conteneur arrêté
docker pull <user>/nodejs:latest	Télécharge l'image publiée sur Docker Hub
git checkout -b feature/hello-message	Crée et bascule sur une nouvelle branche
git push -u origin feature/hello-message	Pousse la branche et la lie à la branche distante
git checkout main	Revient sur la branche main
git pull origin main	Récupère la dernière version de main (après le merge de la PR)
git log --oneline -15	Affiche l'historique résumé des 15 derniers commits
git branch -a	Liste les branches locales et distantes
git status	Affiche l'état du dépôt (fichiers modifiés ou indexés)
git diff --staged --stat	Résume les changements indexés avant un commit

---

# TP Déploiement continu (Render)

## Questions de synthèse : déploiement continu

**1. Quelle est la différence entre livraison continue et déploiement continu ?**
Dans la livraison continue, chaque version validée par le pipeline est prête à être mise en production, mais la mise en
production reste déclenchée manuellement (par exemple après une validation humaine). Dans le déploiement continu, cette
dernière étape est automatique : tout commit qui passe les tests est déployé sans intervention. Avec *Required reviewers*
sur l'environnement `production`, on passe du déploiement continu à la livraison continue.

**2. À quoi sert le smoke test ? Que se passe-t-il s'il échoue ?**
Il vérifie, après le déploiement, que l'application en ligne répond réellement (ici `GET /health` renvoie un code 200).
Le déclenchement du hook ne garantit pas que le déploiement a réussi, car il répond avant la fin. Si le smoke test
échoue, le job `deploy` devient rouge : on est alerté qu'une version défectueuse est en ligne ou que le déploiement n'a
pas abouti.

**3. Pourquoi `deploy` dépend-il de `build-and-push` et ignore-t-il les Pull Requests ?**
`deploy` doit déployer l'image qui vient d'être publiée, donc il attend `build-and-push`, qui lui-même attend les tests.
Si un test échoue, rien n'est publié ni déployé. Les Pull Requests contiennent du code qui n'est pas encore intégré à
`main` : on les teste, mais on ne les déploie pas, pour que l'application en ligne ne reflète que le code validé et fusionné.

**4. Pour Render : comment la plateforme récupère-t-elle la nouvelle version, comment GitHub Actions s'authentifie-t-il, et quelle est la limite de l'offre gratuite ?**
- Récupération : Render ne redéploie pas seul. Le job `deploy` appelle le *Deploy Hook*, et Render télécharge alors la
  dernière image `<user>/nodejs:latest` depuis Docker Hub.
- Authentification : l'URL du Deploy Hook contient une clé secrète. Elle est stockée dans le secret
  `RENDER_DEPLOY_HOOK_URL` de l'environnement `production`, jamais dans le code.
- Limite gratuite : en offre Free, le service s'endort après 15 minutes sans trafic, et le premier accès suivant est
  lent (démarrage à froid). C'est pourquoi le smoke test attend et réessaie.
