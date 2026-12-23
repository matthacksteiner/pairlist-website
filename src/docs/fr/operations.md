<!-- 0656eff6a34c -->

# Exploiter Pairlist

Exécutez les commandes à la racine du projet. Pour Docker, utilisez un hôte Linux de confiance avec Bash et une version de Docker Compose qui gère `up --wait`. Les exemples Docker utilisent le projet `pairlist` et le nom d’hôte `tasks.example.org`. Remplacez-les par vos valeurs. Une seule personne à la fois doit procéder à un déploiement.

## Démarrage rapide (Docker Compose avec Caddy) {#quick-start-docker-compose-with-caddy}

Il vous faut un hôte avec Docker, un enregistrement DNS pour votre nom d’hôte qui pointe vers lui, et les ports 80 et 443 libres (Caddy obtient et renouvelle lui-même le certificat).

```sh
git clone https://github.com/matthacksteiner/pairlist.git && cd pairlist
cp .env.example .env        # puis définissez DOMAIN=tasks.example.org dans .env
docker compose up -d --build
docker compose ps           # app et backup passent à healthy, proxy tourne
```

Sans `DOMAIN`, Compose s’arrête avec `required variable DOMAIN is missing a value`. La pile comprend trois services : `app`, `backup` (boucle d’instantanés isolée du réseau) et `proxy` (Caddy). Seul Caddy publie des ports. Les données sont dans le volume nommé `tasks`, les instantanés dans `backups`.

Pour essayer l’application sur votre propre machine, sans domaine ni TLS, n’utilisez pas Compose : lancez `pnpm install && pnpm dev` (HTTP simple sur `127.0.0.1:3847`, données dans `./data`).

### Quelles commandes lisent `.env` {#which-commands-read-env}

- Les commandes `docker compose up`, `ps` et `logs` lancées seules à la racine du projet lisent `.env` dans le répertoire du projet.
- `ops/deploy.sh` et `ops/smoke.sh` ne le lisent pas. Ils lancent Compose avec `--env-file /dev/null`, pour qu’un `.env` oublié ne puisse pas modifier un déploiement en production. `DOMAIN` vient des arguments. `BACKUP_KEEP`, `BACKUP_HOURS`, `APP_PORT` et `PROXY` viennent de l’environnement de la commande, par exemple `BACKUP_KEEP=30 bash ops/deploy.sh upgrade pairlist tasks.example.org`. Indiquez les options dont vous avez modifié la valeur par défaut à chaque déploiement.
- `ops/ship.sh` (le point d’entrée du déploiement automatique) ne lit pas non plus `.env`. Il lit `/etc/pairlist-deploy.env` (voir plus bas).

Toutes les variables sont listées dans `.env.example`. Choisissez une seule façon d’exploiter un hôte, Compose seul ou `ops/deploy.sh`, et gardez ensuite le même nom de projet (`docker compose ls`).

## Déploiement avec les scripts {#deployment-with-the-scripts}

Conservez hors de l’hôte une copie chiffrée des données et de la version précédentes. Assurez-vous d’avoir assez d’espace disque libre, un DNS qui pointe vers le VPS, les ports 80 et 443 disponibles pour Caddy et un accès sortant pour les certificats, les notifications et l’avis de nouvelle version. Utilisez la version complète, avec ops/, public/, server/ et le lockfile pnpm.

Pour une première installation, lancez `bash ops/deploy.sh init pairlist tasks.example.org`. Init refuse d’agir s’il existe déjà des conteneurs ou le volume tasks par défaut. Pour un déploiement déjà en service, vérifiez le nom du projet d’origine avec `docker compose ls` et exécutez la commande suivante pendant une fenêtre de maintenance.

```sh
bash ops/deploy.sh upgrade pairlist tasks.example.org
```

La mise à niveau vérifie le volume de projet et le domaine de l’application en cours, construit les deux images, puis prend un instantané en ligne vérifié avant de remplacer les conteneurs. Suspendez l’activité des utilisateurs pendant une mise à niveau, car les écritures postérieures à l’instantané ne sont pas couvertes par ce point de restauration. L’échec d’un contrôle préalable ou de la sauvegarde arrête la mise à niveau. Si un contrôle d’état échoue après le remplacement, examinez l’état des services et les journaux avant de réessayer ou de procéder à une restauration. Si la restauration nécessite de revenir à une version antérieure de la base de données, utilisez la version précédente correspondante et un instantané pris avant la mise à niveau.

Vérifiez séparément l’état des services et l’adresse publique. Même si Compose indique que les services sont prêts, cela ne garantit ni le bon fonctionnement du DNS ni la validité du certificat.

```sh
env DOMAIN=tasks.example.org docker compose --env-file /dev/null -p pairlist -f compose.yaml ps
curl --fail --silent --show-error --output /dev/null https://tasks.example.org/
```

### Durcissement et journaux {#hardening-and-logs}

Tous les conteneurs ont un système de fichiers racine en lecture seule, aucune capacité Linux et `no-new-privileges`. `app` et `backup` tournent avec l’utilisateur non privilégié `node` ; à part un `/tmp` temporaire en mémoire, `app` n’écrit que dans `/data` et `backup` que dans `/backups`. Caddy tourne en root dans son conteneur et ne garde que `NET_BIND_SERVICE` pour les ports 80 et 443. Les journaux utilisent le pilote `json-file` de Docker, avec une rotation sur 3 fichiers de 10 Mo par conteneur.

## nginx sur l’hôte {#nginx-on-the-host}

Si l’hôte fait déjà tourner nginx sur les ports 80 et 443, utilisez-le à la place de Caddy. Préfixez les deux commandes de déploiement par `PROXY=host` :

```sh
PROXY=host bash ops/deploy.sh init pairlist tasks.example.org
```

Caddy est alors écarté et l’application n’est publiée que sur `127.0.0.1:3847` (`APP_PORT` change le port côté hôte ; changez alors aussi le port dans le fichier nginx). Utilisez toujours la même valeur de `PROXY` à chaque mise à niveau, sinon le script démarre Caddy, qui entre en conflit avec nginx. `PROXY=host` est une variable d’environnement de `ops/deploy.sh`, pas un réglage de `.env`.

`ops/nginx.conf.example` est un vhost complet et commenté : redirection HTTP vers HTTPS avec passage des requêtes ACME, TLS 1.2/1.3, limite de 8 Mo par requête pour l’envoi des pièces jointes, délais d’attente du proxy de 60 s (le long polling sur `/api` est maintenu jusqu’à 25 s), `X-Forwarded-For` remplacé par l’adresse du client et une limitation de débit facultative sur `/api`, commentée par défaut. Il n’ajoute pas d’en-têtes de sécurité : l’application envoie elle-même HSTS, CSP et les autres, et les dupliquer serait une erreur. L’application utilise le long polling sur HTTP simple, sans WebSockets : rien d’autre n’est nécessaire. Procédure pour une arborescence de configuration de type Debian ou Ubuntu :

```sh
sudo cp ops/nginx.conf.example /etc/nginx/sites-available/pairlist
sudo sed -i 's/tasks\.example\.org/YOUR.DOMAIN/g' /etc/nginx/sites-available/pairlist
sudo ln -s /etc/nginx/sites-available/pairlist /etc/nginx/sites-enabled/pairlist
```

nginx ne peut pas charger le bloc TLS tant que le certificat n’existe pas. Commentez le bloc `server` du port 443, exécutez `sudo nginx -t && sudo systemctl reload nginx`, obtenez le certificat, puis rétablissez le bloc et rechargez de nouveau :

```sh
sudo certbot certonly --webroot -w /var/www/html -d YOUR.DOMAIN
# rétablissez le bloc 443, puis :
sudo nginx -t && sudo systemctl reload nginx
curl --fail --silent --show-error --output /dev/null https://YOUR.DOMAIN/
```

Le conteneur de l’application définit `TRUST_PROXY=1` : il prend la dernière entrée de `X-Forwarded-For` comme adresse du client pour limiter les tentatives de connexion. Cette configuration n’est correcte que si l’application se trouve derrière un seul proxy, et nginx doit remplacer l’en-tête comme dans l’exemple. Avec un autre proxy ou un CDN devant nginx, l’application voit l’adresse de ce proxy ; terminez alors la connexion autrement ou ne comptez pas sur les limites par client.

Dépannage :

- 502 Bad Gateway : l’application ne tourne pas, n’est pas en bon état ou n’est pas publiée sur le port visé par nginx. Vérifiez avec `docker compose -p pairlist ps` et `curl http://127.0.0.1:3847/` sur l’hôte.
- 413 Request Entity Too Large à l’envoi d’un fichier : `client_max_body_size` manque ou est trop petit (il faut environ 8m).
- Les mises à jour en direct ou les rappels se bloquent, 504 au bout d’une minute : `proxy_read_timeout` est inférieur aux 25 s du long polling, ou un autre proxy placé devant a un délai plus court.
- Tout le monde est limité en même temps (par exemple, les connexions échouent pour les deux comptes à la fois) : l’application voit l’adresse de nginx pour chaque requête. nginx ne définit pas `X-Forwarded-For`, ou `TRUST_PROXY=1` manque dans le conteneur.
- 429 sur `/api` sans le message de l’application : la limite facultative `limit_req` de nginx s’est déclenchée. Augmentez `rate` et `burst` ou retirez-la.

## Déploiements automatiques depuis GitHub {#automatic-deploys-from-github}

Une fois les vérifications réussies sur `main`, le job `deploy` de `.github/workflows/check.yml` envoie un `git archive` à l’hôte par SSH. Il ne s’exécute que si le secret de dépôt `DEPLOY_HOST` est défini. Dans les forks et les clones qui ne l’ont pas, le job saute toutes les étapes et réussit. Les autres secrets sont `DEPLOY_SSH_KEY` et `DEPLOY_KNOWN_HOSTS`, et l’utilisateur SSH sur l’hôte est `agent`. Le journal du job affiche la sortie du déploiement sur l’hôte sans les adresses web ni le texte des erreurs de curl, car les journaux d’un dépôt public sont publics.

Sur l’hôte, `ops/ship.sh` est installé sous le nom `/usr/local/bin/pairlist-deploy`, propriété de root ; il remplace le code dans `TARGET` avant de lancer la mise à niveau avec `PROXY=host`. La clé de déploiement dans `authorized_keys` porte `restrict,command="sudo -n /usr/local/bin/pairlist-deploy"`, et une règle sudoers autorise exactement cette commande, sans arguments. Comme sudo démarre le script avec un environnement vide, celui-ci lit ses réglages dans le fichier `/etc/pairlist-deploy.env`, qui appartient à root (propriétaire root, sans écriture pour le groupe ni les autres, sinon le script le refuse) :

```sh
DOMAIN=tasks.example.org   # obligatoire, il n'y a pas de valeur par défaut
PROJECT=pairlist           # par défaut pairlist
TARGET=/opt/pairlist       # par défaut /opt/pairlist
#BACKUP_KEEP=14            # facultatif, transmis à ops/deploy.sh
#BACKUP_HOURS=24
#APP_PORT=3847
#UPDATE_URL=               # sans valeur : aucun avis de nouvelle version
```

Sans `DOMAIN`, le script s’arrête avec un message clair. Après une modification de `ops/ship.sh`, copiez-le de nouveau sur l’hôte. Un fichier `.env` local dans `TARGET` survit à la synchronisation du code.

## Politique de sauvegarde {#backup-policy}

Le service de sauvegarde, isolé du réseau, monte tasks en lecture seule. Il vérifie chaque minute si une sauvegarde est nécessaire et en lance une immédiatement s’il n’existe aucune sauvegarde à jour. Il utilise la sauvegarde en ligne de node:sqlite pour capturer les changements validés du WAL dans pair.db, y compris les pièces jointes stockées dans SQLite. Il convertit la copie en une base autonome, contrôle l’intégrité SQLite, les clés étrangères et les tables requises, puis la met en place par renommage avant de supprimer les anciennes. Par défaut, il conserve les 14 derniers instantanés réussis, y compris les instantanés manuels et ceux des mises à niveau. BACKUP_KEEP doit être un entier strictement positif. BACKUP_HOURS accepte une valeur de 1 à 168 et vaut 24 par défaut. Un instantané manuel fait repartir l’intervalle de zéro.

Surveillez l’état du conteneur de sauvegarde, l’espace libre et les journaux de sauvegarde. En cas d’échec, une nouvelle tentative a lieu au bout d’une minute. Un instantané manquant ou plus ancien que l’intervalle augmenté de dix minutes fait échouer le contrôle d’état. Prévoyez du stockage pour la base active, toutes les copies conservées et au moins une copie intermédiaire. Après une sauvegarde interrompue, examinez les fichiers .partial abandonnés.

```sh
env DOMAIN=tasks.example.org docker compose --env-file /dev/null -p pairlist -f compose.yaml exec -T backup node ops/backup.mjs once
env DOMAIN=tasks.example.org docker compose --env-file /dev/null -p pairlist -f compose.yaml exec -T backup ls -t /backups
```

Le volume `pairlist_backups` est local et non chiffré. Restreignez l’accès à Docker et répliquez les fichiers `pair-*.db` terminés vers un stockage chiffré hors de l’hôte, avec sa propre durée de conservation. Pour exporter un instantané terminé, remplacez `FILENAME` par un nom de fichier de la liste et utilisez comme destination un espace privé, chiffré, monté et situé hors de l’hôte.

```sh
env DOMAIN=tasks.example.org docker compose --env-file /dev/null -p pairlist -f compose.yaml cp backup:/backups/FILENAME /mnt/encrypted-offsite/pairlist/
```

Vérifiez la copie et effectuez régulièrement un test de restauration. Les volumes de Caddy et les éventuels fichiers futurs hors de SQLite doivent être protégés séparément. N’affichez jamais le contenu des instantanés, ne les incluez pas dans des archives de code source et n’exécutez pas Compose down avec suppression des volumes sur un déploiement.

## Récupérer dans un nouveau projet {#recover-into-a-fresh-project}

Arrêtez l’activité et l’ancienne pile avant la bascule. Conservez ses volumes et son code source. Utilisez la version qui correspond à l’instantané. Après la perte de l’hôte, commencez par provisionner le volume externe avec l’instantané terminé, lisible par l’utilisateur `node` de l’image. Utilisez un nouveau nom de projet à chaque récupération. Le service de récupération monte l’ancien volume de sauvegarde en lecture seule et tourne sans réseau. Il vérifie une copie intermédiaire avant de publier `pair.db` et refuse une cible qui contient déjà la base ou ses fichiers de journal.

```sh
env DOMAIN=tasks.example.org docker compose --env-file /dev/null -p pairlist -f compose.yaml stop
env DOMAIN=tasks.example.org SOURCE_VOLUME=pairlist_backups docker compose --env-file /dev/null -p pairlistrecovered -f compose.yaml -f ops/recover.yaml run --build --rm --no-deps -T recover
```

Par défaut, cette commande prend l’instantané terminé le plus récent. Pour une version précise, ajoutez `node ops/backup.mjs restore FILENAME` après `recover`, avec seulement le nom de fichier affiché dans la liste. En cas d’échec, laissez l’ancienne pile intacte et cherchez la cause. En cas de succès, quand vous êtes prêt à reprendre l’envoi des notifications et à traiter les requêtes, démarrez la pile récupérée. Elle reçoit de nouveaux volumes de sauvegarde et de Caddy. Comptez le temps d’émission du certificat.

```sh
env DOMAIN=tasks.example.org docker compose --env-file /dev/null -p pairlistrecovered -f compose.yaml up --build -d --wait
```

Vérifiez HTTPS, les tâches et les autorisations attendues, ainsi que le nouvel instantané. Utilisez pairlistrecovered comme nom de projet pour les mises à niveau suivantes. Une restauration rétablit aussi les sessions et l’état des notifications tels qu’ils étaient au moment de l’instantané. Avant de reprendre l’utilisation de l’application, vérifiez les accès et déterminez si certains rappels risquent d’être envoyés de nouveau.

## Exploitation sur Cloudflare {#cloudflare-operations}

Pour le déploiement et les réglages du Worker, voir le [démarrage rapide pour Cloudflare](../README.md#on-cloudflare-workers) et la [configuration](configuration.md#cloudflare-workers).

### Première invitation et récupération de mot de passe {#first-invitation-and-password-recovery}

Sur un nouveau déploiement, ouvrez l’application et créez le premier compte avec l’`ADMIN_TOKEN` comme mot de passe de configuration. Dès qu’un compte existe, ce mot de passe ne permet plus d’en créer. Invitez les autres depuis le premier compte avec **Inviter votre partenaire**, ou avec la commande ci-dessous.

Exportez dans votre shell l’`ADMIN_TOKEN` du Worker déployé et remplacez l’hôte d’exemple par le nom d’hôte HTTPS de votre déploiement. Les exemples utilisent `curl --json`, qui envoie un corps JSON avec `POST`.

```sh
curl -sS --json '{"command":"invite"}' \
  -H "Authorization: Bearer $ADMIN_TOKEN" \
  https://pairlist.example.workers.dev/admin
```

La réponse est `{"code":"…"}`. Le code d’inscription est valable 24 heures et ne sert qu’une fois. Ouvrez l’application et choisissez **Vous avez une invitation ? Créer un compte** pour l’utiliser.

Remplacez `USERNAME` par le nom du compte pour émettre un code de récupération de mot de passe.

```sh
curl -sS --json '{"command":"recover","name":"USERNAME"}' \
  -H "Authorization: Bearer $ADMIN_TOKEN" \
  https://pairlist.example.workers.dev/admin
```

Cette commande renvoie elle aussi `{"code":"…"}`. Transmettez le code en privé à la personne titulaire du compte. Ce code est valable 15 minutes. Saisissez-le sous **Mot de passe oublié ?**.

Si le secret du Worker n’est pas défini ou si le jeton Bearer est absent ou incorrect, `/admin` renvoie 404. Ce point d’accès autorise dix requêtes par minute et par adresse de client (par /64 en IPv6), tentatives d’autorisation échouées comprises. Les requêtes suivantes reçoivent 429.

### Restaurer les données sur Cloudflare {#restore-cloudflare-data}

Cloudflare peut restaurer la base SQLite du Durable Object à un instant des 30 derniers jours. Cela restaure toute la base : tâches, pièces jointes, sessions et état des notifications. Suspendez les modifications pendant la restauration et la vérification des données. La restauration à un instant donné est disponible sur les Workers déployés. Voir la [documentation de Cloudflare sur la récupération SQLite](https://developers.cloudflare.com/durable-objects/api/sqlite-storage-api/#pitr-point-in-time-recovery-api).

Envoyez `at` sous forme d’horodatage Unix en millisecondes. Cet exemple revient environ une minute en arrière. Une base tout juste créée peut ne pas avoir d’historique pour ses premières minutes. Quand Cloudflare refuse un instant, `/admin` répond HTTP 400 avec `{"error":"Cannot restore: …"}` et le motif de Cloudflare.

```sh
curl -sS --json "{\"command\":\"restore\",\"at\":$(node -p 'Date.now() - 60000')}" \
  -H "Authorization: Bearer $ADMIN_TOKEN" \
  https://pairlist.example.workers.dev/admin
```

Conservez le repère `undo` de la réponse `{"undo":"…"}`. Le Durable Object s’arrête environ une seconde après la réponse et charge la base restaurée à son démarrage suivant. Laissez-lui le temps de s’arrêter, puis attendez que `/admin` réponde de nouveau avant de vérifier les données dans l’application. Envoyez `{}` avec le même en-tête d’autorisation pour savoir s’il est prêt. Attendez-vous à HTTP 400 avec `{"error":"Invalid request"}`.

Si vous devez annuler la restauration après avoir vérifié les données, envoyez la valeur `undo` conservée en tant que `bookmark`.

```sh
curl -sS --json '{"command":"restore","bookmark":"UNDO_BOOKMARK"}' \
  -H "Authorization: Bearer $ADMIN_TOKEN" \
  https://pairlist.example.workers.dev/admin
```

Attendez le redémarrage et vérifiez de nouveau les données. L’annulation renvoie elle aussi un repère `undo` pour l’état qu’elle a remplacé.

### Mettre à jour un déploiement Cloudflare {#update-a-cloudflare-deployment}

Si vous avez déployé avec le bouton, fusionnez la nouvelle version de Pairlist depuis `https://github.com/matthacksteiner/pairlist` dans la copie de votre compte GitHub et poussez-la. Workers Builds déploie alors la nouvelle version. Ne changez pas le nom du Worker dans `wrangler.jsonc`, pour que le déploiement continue d’utiliser sa base de données existante.

Si vous avez déployé depuis un clone, exécutez `git pull`, `pnpm install --frozen-lockfile` et `pnpm exec wrangler deploy` depuis ce checkout. Gardez le même nom de Worker et le même compte, pour que le déploiement continue d’utiliser sa base de données existante. Wrangler conserve le secret `ADMIN_TOKEN` déjà déployé.

## Vérification locale et mise à niveau de l’environnement d’exécution {#local-verification-and-runtime-upgrades}

Exécutez `bash ops/smoke.sh` sur une machine de développement avec Docker. Le script utilise des noms de projet uniques, un réseau interne, des données fictives et des volumes séparés. Il ne démarre jamais le proxy. La CI vérifie en plus la syntaxe shell des scripts ops et lance `nginx -t` sur `ops/nginx.conf.example`. Le test attend une sauvegarde automatique, ajoute une donnée témoin, effectue une sauvegarde manuelle et une sauvegarde de mise à niveau, vérifie que seules deux sauvegardes sont conservées, supprime le témoin d’origine, restaure dans un autre projet, vérifie le refus d’écrasement, attend que l’application soit en bon état et relit le témoin récupéré. Le nettoyage supprime les deux projets temporaires et leurs volumes.

Docker et le job principal de la CI fixent Node 24.24.0. Comme node:sqlite peut évoluer, la CI exécute aussi les tests de l’application et l’exercice de récupération isolé avec le dernier correctif de Node 24, dans un checkout jetable. Avant de changer la version fixée, mettez à jour ensemble le Dockerfile et le workflow, relancez les deux jobs et répétez les migrations sur un jeu de données d’une version antérieure, nettoyé de ses données sensibles. Le test de restauration sur données fictives ne suffit pas à établir la compatibilité avec toutes les bases existantes.
