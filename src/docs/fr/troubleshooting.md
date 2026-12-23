<!-- f4f9760ed638 -->

# Dépannage

Les problèmes rencontrés quand on héberge Pairlist. Les erreurs qui ne surviennent que derrière nginx sont aussi traitées dans [operations.md](operations.md#nginx-on-the-host).

**`docker compose up` s’arrête avec `required variable DOMAIN is missing a value`.** Définissez `DOMAIN` dans le fichier `.env` placé à côté de `compose.yaml` (`cp .env.example .env`). Les scripts de `ops/` ne lisent pas `.env` ; passez le nom d’hôte en dernier argument.

**Le port 80 ou 443 est déjà utilisé.** Un autre serveur web tourne sur l’hôte. Utilisez-le comme proxy à la place de Caddy : voir [nginx déjà présent sur l’hôte](configuration.md#existing-nginx-on-the-host) (`PROXY=host`).

**Le site ne se charge pas ou le navigateur signale un problème de certificat.** Caddy ne peut obtenir un certificat que si l’enregistrement DNS de `DOMAIN` pointe vers l’hôte et si les ports 80 et 443 sont accessibles depuis Internet. Consultez `docker compose logs proxy` et ouvrez ces deux ports dans le pare-feu de l’hôte et dans celui de votre hébergeur.

**La connexion ne fonctionne pas en HTTP simple sur une adresse du réseau local.** Les cookies portent l’attribut `Secure`, et `INSECURE=1` est ignoré sauf si `HOST` vaut `127.0.0.1`. Utilisez HTTPS, ou accédez à un serveur de développement sur `127.0.0.1` par un tunnel SSH (`ssh -L 3847:127.0.0.1:3847 your-server`) ou, pour un téléphone en USB, avec `adb reverse tcp:3847 tcp:3847`.

**Les envois de fichiers échouent avec une erreur 413 derrière nginx.** nginx limite par défaut le corps des requêtes à 1 Mo. Les pièces jointes sont envoyées en base64 : 5 Mio deviennent donc environ 7 Mo. Définissez `client_max_body_size 8m;` comme dans `ops/nginx.conf.example`.

**Les mises à jour en direct se bloquent ou le proxy renvoie 504 au bout d’une minute.** Un délai du proxy est plus court que le long polling de 25 secondes. Réglez `proxy_read_timeout` sur 60 s au moins.

**Les rappels n’arrivent pas.** Vérifiez que les rappels sont activés sur l’appareil (**Activer les rappels** dans le menu du compte) et que les notifications sont autorisées. Le web push demande HTTPS et un navigateur figurant dans la liste des navigateurs pris en charge. Sur Android, autorisez les alarmes et rappels et exemptez l’application des mesures d’économie de batterie trop strictes. La réception des rappels n’est pas garantie, et les rappels manqués pendant une interruption ne sont pas envoyés plus tard.

**La connexion renvoie 429 « Réessayez dans une minute ».** Par minute, le serveur autorise 30 tentatives par adresse de client et 3 échecs par combinaison de compte et d’adresse. Il n’effectue pas plus de deux calculs de mot de passe à la fois. Attendez une minute. Si cela touche plusieurs personnes en même temps, l’application voit l’adresse du proxy pour chaque requête : vérifiez que le proxy définit `X-Forwarded-For` et que `TRUST_PROXY=1` est défini.

**Quelqu’un a oublié son mot de passe.** Exécutez `docker compose exec -T app node server/index.js recover USERNAME` et transmettez-lui le code en privé. Il est valable 15 minutes et se saisit sous **Mot de passe oublié ?**.

**Le serveur s’arrête avec `pairlist: PORT must be…`, `INSECURE must be 0 or 1…` ou `cannot open the database in DATA=…`.** Le message nomme la variable en cause. `PORT` doit être un nombre entier jusqu’à 65535, `INSECURE` et `TRUST_PROXY` doivent valoir `0` ou `1`, `UPDATE_URL` doit être une adresse web ou rester vide, et `DATA` doit être un répertoire que le serveur peut créer et dans lequel il peut écrire.

**Le serveur échoue au démarrage ou `pnpm install` affiche un avertissement concernant la version de Node.** Pairlist demande Node 24 pour `node:sqlite`. Vérifiez avec `node -v`.

**Le déplacement d’une tâche affiche « Déplacez ou supprimez d’abord les sous-tâches ».** Le serveur est plus ancien que l’application et ne peut pas déplacer une tâche avec ses sous-tâches. [Mettez à jour le serveur](../README.md#updating).

**Le navigateur ne signale pas de nouvelle version du serveur.** Seul le premier compte voit **Mettre à jour le serveur** dans la barre latérale, et seulement pour les versions qui ont du nouveau à annoncer. Les téléphones ne l’affichent que dans le menu du compte. Le serveur vérifie au plus une fois par jour et doit pouvoir accéder à `raw.githubusercontent.com`. Vérifiez que `UPDATE_URL` n’a pas une valeur vide. Si votre version est antérieure à cette fonctionnalité, vous devez effectuer une première mise à jour sans recevoir d’avis.

**L’application Android indique qu’une nouvelle version demande un serveur plus récent.** La nouvelle version utilise une fonction que votre serveur n’a pas encore. [Mettez à jour le serveur](../README.md#updating), rouvrez l’application et touchez **Mettre à jour**.

**L’application Android ne trouve pas de nouvelle version.** Seules les versions téléchargées depuis la page des versions recherchent les mises à jour, au plus une fois par jour. Une version qui ne contient que de petites corrections n’affiche pas de ligne au-dessus de la liste, mais **Mise à jour disponible** dans les paramètres. Vérifiez que **Rechercher des mises à jour** est activé. Une version antérieure à cette fonction demande une mise à jour manuelle.

**Android n’installe pas la mise à jour.** Autorisez **Installation d’applis inconnues** pour Pairlist dans les paramètres Android et libérez de l’espace. Si l’installation échoue toujours, téléchargez l’APK depuis la [page des versions](https://github.com/matthacksteiner/pairlist/releases) et ouvrez-le. Ne désinstallez pas l’application avant la mise à jour : vous supprimeriez les données stockées uniquement sur le téléphone et les modifications non envoyées.

## Cloudflare Workers {#cloudflare-workers}

**La connexion échoue avec l’erreur 1102.** Regardez dans les métriques du Worker si Cloudflare a interrompu la requête à cause de sa consommation de CPU ou de mémoire. La connexion hache les mots de passe avec scrypt. Si les requêtes dépassent la limite CPU de Workers Free, passez à Workers Paid pour disposer d’un budget CPU plus élevé. Voir la [référence des erreurs de Cloudflare](https://developers.cloudflare.com/workers/observability/errors/) et les [limites des Workers](https://developers.cloudflare.com/workers/platform/limits/).

**Une nouvelle adresse `workers.dev` affiche une erreur TLS.** Lors d’un premier déploiement, la mise en place du certificat peut prendre quelques minutes. Patientez, puis réessayez l’URL HTTPS affichée par Wrangler. Si l’erreur persiste, vérifiez que la route `workers.dev` est activée pour votre Worker. Voir les [réglages `workers.dev` de Cloudflare](https://developers.cloudflare.com/workers/configuration/routing/workers-dev/).
