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
