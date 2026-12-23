<!-- 27b34fad3861 -->

# Configuration et déploiement

Cette page présente tous les réglages et les méthodes d’installation de Pairlist sur un serveur prises en charge. Le [README](../README.md#quick-start) présente la procédure rapide. [operations.md](operations.md) détaille pas à pas les procédures pour les scripts, nginx, les sauvegardes et la récupération.

## Réglages du serveur {#server-settings}

Le serveur Node lit ses réglages dans des variables d’environnement. Une valeur invalide interrompt le démarrage avec un message d’une ligne qui commence par `pairlist:`.

| Variable | Valeur par défaut | Rôle |
| --- | --- | --- |
| `PORT` | `3847` | Port d’écoute, de 0 à 65535. |
| `HOST` | `127.0.0.1` | Adresse d’écoute. L’image Docker définit `0.0.0.0`. |
| `DATA` | `data` | Répertoire de la base de données SQLite (`pair.db`). L’image utilise `/data`. |
| `INSECURE` | `0` | `1` envoie les cookies sans l’attribut `Secure`, pour que la connexion fonctionne en HTTP simple. Pris en compte uniquement si `HOST` vaut `127.0.0.1`, sinon ignoré avec un avertissement. Réservé au développement. |
| `TRUST_PROXY` | `0` | `1` lit l’adresse du client dans la dernière entrée de `X-Forwarded-For`. Uniquement pour un serveur accessible exclusivement par l’intermédiaire d’un seul proxy de confiance. Compose le définit pour le conteneur de l’application. |
| `CONTACT` | `mailto:admin@example.org` | Contact pour le sujet du web push (VAPID) : une URL `https:` ou une adresse `mailto:`. Compose définit cette valeur à `https://` suivi de votre `DOMAIN`. |
| `UPDATE_URL` | les notes de version sur `main` dans le dépôt Pairlist sur GitHub | Adresse où le serveur cherche des notes de version plus récentes, pour signaler une nouvelle version au premier compte. Il vérifie la disponibilité d’une nouvelle version au plus une fois par jour et uniquement lorsque le titulaire de ce compte utilise le navigateur. Une valeur vide désactive cette recherche. |

Aucune n’est obligatoire.

## Réglages Docker Compose (`.env`) {#docker-compose-settings-env}

| Variable | Valeur par défaut | Obligatoire | Rôle |
| --- | --- | --- | --- |
| `DOMAIN` | aucune | oui | Nom d’hôte public. Caddy demande son certificat pour ce nom. |
| `BACKUP_KEEP` | `14` | non | Nombre d’instantanés de sauvegarde à conserver (entier strictement positif). |
| `BACKUP_HOURS` | `24` | non | Nombre d’heures entre deux instantanés, de 1 à 168. |
| `UPDATE_URL` | voir ci-dessus | non | `UPDATE_URL=` sans valeur désactive l’avis de nouvelle version. |
| `APP_PORT` | `3847` | non | Uniquement avec `PROXY=host` : port de l’interface de bouclage sur lequel l’application est publiée. |

[`.env.example`](../.env.example) sert de modèle. La commande `docker compose` seule lit le fichier `.env` placé à côté de `compose.yaml`. Les scripts de `ops/` ne le font volontairement pas : ils lancent Compose avec `--env-file /dev/null`, prennent `DOMAIN` dans leurs arguments et les réglages facultatifs dans l’environnement de la commande, par exemple `BACKUP_KEEP=30 bash ops/deploy.sh upgrade pairlist tasks.example.org`. Ne commitez jamais `.env`.

`PROXY=host` n’est pas non plus un réglage de `.env`. C’est une variable d’environnement de `ops/deploy.sh` qui écarte Caddy (voir ci-dessous).

## Options de déploiement {#deployment-options}

La page de connexion demande aux moteurs de recherche de ne pas l’indexer (`noindex`) : l’adresse de votre serveur n’apparaît donc pas dans les résultats. Cela ne protège pas le serveur ; ce sont les comptes et les invitations qui le protègent.

### Caddy avec Compose (par défaut) {#caddy-through-compose-default}

C’est le [démarrage rapide](../README.md#quick-start). Compose lance trois services :

- `app` : le serveur Pairlist.
- `backup` : une boucle d’instantanés sans accès réseau.
- `proxy` : Caddy avec HTTPS automatique.

Seul Caddy publie des ports (80 et 443). Les données sont dans le volume nommé `tasks`, les instantanés dans `backups`. Gardez le même nom de répertoire de projet d’une exécution à l’autre, car Compose en déduit les noms des volumes. Tous les conteneurs tournent avec un système de fichiers racine en lecture seule, sans capacités Linux (Caddy garde celle qui permet d’écouter sur les ports 80 et 443) et avec `no-new-privileges`.

### nginx déjà présent sur l’hôte {#existing-nginx-on-the-host}

Si un serveur écoute déjà sur les ports 80 et 443 de l’hôte, n’utilisez pas Caddy et publiez l’application uniquement sur `127.0.0.1:3847` :

```sh
PROXY=host bash ops/deploy.sh init pairlist tasks.example.org
```

Utilisez le même `PROXY=host` pour chaque `upgrade` ultérieur, sinon le script démarre Caddy, qui entre en conflit avec nginx. [`ops/nginx.conf.example`](../ops/nginx.conf.example) est un vhost complet et commenté pour ce cas : redirection HTTP vers HTTPS, TLS, limite de 8 Mo par requête pour les pièces jointes, délais d’attente du proxy de 60 s et `X-Forwarded-For` remplacé par l’adresse du client. [operations.md](operations.md#nginx-on-the-host) décrit l’installation pas à pas, certificat compris. Sans les scripts, utilisez `docker compose -f compose.yaml -f ops/host-proxy.yaml up -d --build app backup`.

### Un seul proxy de confiance {#one-trusted-proxy-only}

L’application est conçue pour fonctionner derrière un seul proxy inverse (Caddy ou nginx). Avec `TRUST_PROXY=1`, elle prend la dernière entrée de `X-Forwarded-For` comme adresse du client pour limiter les tentatives de connexion. Avec un second proxy ou un CDN devant, l’application voit l’adresse de ce proxy et tout le monde partage la même limite. N’exposez jamais le port de l’application directement sur Internet quand `TRUST_PROXY=1` est défini.

### Déploiements automatiques {#automatic-deploys}

Le workflow de `.github/workflows/check.yml` peut déployer `main` par SSH une fois les vérifications réussies. Il ne fait rien tant que le secret de dépôt `DEPLOY_HOST` n’est pas défini : les forks ne sont donc pas concernés. Voir [operations.md](operations.md#automatic-deploys-from-github).

### Sans Docker {#without-docker}

La production sans Docker n’est pas une configuration prise en charge, et ce dépôt ne fournit ni unité systemd ni équivalent. Si vous y tenez malgré tout, il vous faut :

- Node 24 et `pnpm install --prod --frozen-lockfile`.
- Un répertoire `DATA` accessible en écriture, que vous sauvegardez vous-même. Le service de sauvegarde n’existe qu’avec Compose.
- Un proxy qui assure la terminaison TLS en amont de l’application. Celle-ci communique en HTTP simple et, sans `INSECURE=1`, elle pose des cookies `Secure` que le navigateur ne conserve qu’en HTTPS.

Démarrez-le avec `node server/index.js` (ou `pnpm start`) et ne définissez `TRUST_PROXY=1` que dans les conditions décrites ci-dessus. Le serveur s’arrête proprement à la réception de `SIGTERM` et `SIGINT`, et `GET /` sert de contrôle d’état.

### Cloudflare Workers {#cloudflare-workers}

Déployez avec le bouton **Deploy to Cloudflare** ou depuis un clone, deux méthodes décrites dans le [démarrage rapide pour Cloudflare](../README.md#on-cloudflare-workers). Le fichier `wrangler.jsonc` à la racine configure le Worker, les fichiers statiques et un Durable Object adossé à SQLite pour vos données. Le bouton copie le dépôt dans votre compte GitHub et relie cette copie à Workers Builds : chaque push vers cette copie déclenche un nouveau déploiement. Il lit le secret obligatoire dans `.dev.vars.example` et sa description dans `cloudflare.bindings` de `package.json`.

- **`ADMIN_TOKEN`** est un secret obligatoire du Worker. Utilisez une valeur aléatoire robuste. Tant qu’aucun compte n’existe, l’application le demande comme mot de passe de configuration pour créer le premier compte. Il protège aussi les [requêtes d’administration](operations.md#first-invitation-and-password-recovery). Pour le premier déploiement, exportez-le dans votre shell et passez `--secrets-file .dev.vars.example` pour que Wrangler l’envoie avec le Worker. Définissez-le ou renouvelez-le sur un Worker déployé avec `pnpm exec wrangler secret put ADMIN_TOKEN` depuis le checkout. Voir la [configuration des secrets chez Cloudflare](https://developers.cloudflare.com/workers/configuration/secrets/#secrets-on-deployed-workers).
- **`CONTACT`** est facultatif et ne figure pas dans le formulaire de configuration. Pour le définir, ajoutez-le à `wrangler.jsonc` sous `vars`. Utilisez une URL `https:` ou une adresse `mailto:` comme contact du web push. Si la valeur est absente, vide ou invalide (une valeur invalide est consignée comme avertissement), Pairlist utilise l’origine HTTPS de la première requête de l’application, l’enregistre dans la base de données et la conserve, même après un redémarrage.
- **`UPDATE_URL`** est une variable de `wrangler.jsonc` sous `vars`, avec le même rôle qu’avec Node. Le formulaire de configuration exige une valeur, laissez-la donc en place. Pour désactiver l’avis de nouvelle version, mettez-la à `""` dans `wrangler.jsonc` et redéployez.
- **Workers Free et Workers Paid** prennent tous deux en charge le stockage SQLite qu’utilise Pairlist. L’offre gratuite a un plafond quotidien de requêtes et un budget CPU plus réduit pour le Worker. Le Durable Object a ses propres limites de requêtes, de durée d’activité et de stockage. Les clients ouverts utilisent le long polling, ce qui maintient l’objet actif. L’offre payante relève les limites et peut facturer l’usage au-delà des quantités incluses. Voir les [limites des Workers](https://developers.cloudflare.com/workers/platform/limits/) et les [tarifs des Durable Objects](https://developers.cloudflare.com/durable-objects/platform/pricing/).
- **Domaine personnalisé.** Commencez avec l’adresse `workers.dev` affichée par Wrangler. Pour rattacher un nom d’hôte d’une zone Cloudflare active, ajoutez-le comme domaine personnalisé dans `wrangler.jsonc` sous `routes`, par exemple `"routes": [{ "pattern": "tasks.example.org", "custom_domain": true }]`, puis redéployez. Cloudflare crée l’enregistrement DNS et le certificat TLS. Voir les [domaines personnalisés de Cloudflare](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/).
- **Saisie vocale.** Utilisez un fournisseur de services de reconnaissance vocale que le Worker déployé peut joindre par Internet. Un fournisseur accessible uniquement sur votre réseau local fonctionne avec Node exécuté sur ce réseau.

Pour le développement local, exportez un `ADMIN_TOKEN` de test et lancez `pnpm run cf:dev`. Vous pouvez aussi utiliser un fichier local `.dev.vars` basé sur [`.dev.vars.example`](../.dev.vars.example). Git ignore `.dev.vars`.

## Commandes du serveur {#server-commands}

Exécutez-les sur le serveur Node. Avec Docker, préfixez-les par `docker compose exec -T app`. Sur Cloudflare, utilisez le [point d’accès d’administration](operations.md#first-invitation-and-password-recovery).

| Commande | Effet |
| --- | --- |
| `node server/index.js invite` | Affiche un code d’inscription à usage unique, valable 24 heures. |
| `node server/index.js recover USERNAME` | Affiche un code de récupération de mot de passe pour ce compte, valable 15 minutes. |

## Saisie vocale {#voice-input}

La saisie vocale envoie un enregistrement à un service vocal et reçoit des tâches en retour. Pairlist fonctionne avec tout service doté d’une API compatible OpenAI. Le formulaire est prérempli avec OpenRouter et les modèles recommandés ; la fonction reste masquée tant que le formulaire n’a pas été enregistré une fois.

Connectez-vous avec le premier compte et ouvrez **Saisie vocale** dans le menu du compte (dans l’application Android, sous votre nom d’utilisateur). Les réglages s’appliquent à tous les comptes du serveur.

| Champ | Rôle |
| --- | --- |
| **URL de base** | L’adresse de l’API jusqu’à la version incluse, par exemple `https://openrouter.ai/api/v1` ou `https://api.openai.com/v1`. Pairlist ajoute `/audio/transcriptions` et `/chat/completions`. Avec Node, `http:` est autorisé pour un service de votre propre réseau. Sur Cloudflare, utilisez un fournisseur accessible par Internet. |
| **Clé API** | Envoyée sous la forme `Authorization: Bearer`. Une fois la clé enregistrée, le champ cède la place à une ligne **Enregistrée**, avec **Remplacer** pour saisir une nouvelle clé et **Retirer** pour la supprimer à l’enregistrement. Une nouvelle adresse sur un autre hôte supprime la clé enregistrée, sauf si vous en saisissez une de nouveau ; la ligne le signale avant l’enregistrement. Un service local sans clé fonctionne aussi. |
| **Modèles** | Avec une adresse OpenRouter, choisissez l’une des paires ci-dessous ou **Vos modèles**. Avec OpenRouter, les deux champs de modèle ne s’affichent que si vous choisissez **Vos modèles**. Pour toute autre adresse, ils s’affichent systématiquement, puisque les suggestions sont des identifiants de modèles OpenRouter. Si vous choisissez d’abord une suggestion, les champs sont préremplis et vous pouvez ensuite adapter les modèles proposés. |
| **Modèle de transcription** (facultatif) | Un modèle de reconnaissance vocale comme `mistralai/voxtral-mini-transcribe-3-0` sur OpenRouter ou `whisper-1` chez OpenAI. Pairlist obtient d’abord la transcription, puis envoie le texte au modèle de tâches. |
| **Modèle de tâches** | Un modèle conversationnel qui transforme la transcription en tâches. Sans modèle de transcription, il reçoit l’enregistrement lui-même en audio WebM, Ogg, MP4 ou M4A : il doit donc comprendre l’audio dans ces formats, comme `xiaomi/mimo-v2.6-flash` sur OpenRouter. Les modèles conversationnels d’OpenAI n’acceptent que WAV et MP3 : avec OpenAI, définissez un modèle de transcription. |

Les suggestions pour OpenRouter, testées en décembre 2026 avec un enregistrement en allemand :

| Suggestion | Modèle de transcription | Modèle de tâches | Remarques |
| --- | --- | --- | --- |
| Recommandé | `mistralai/voxtral-mini-transcribe-3-0` | `anthropic/claude-haiku-5.5` | Le plus précis ; supprime les mots de remplissage. Environ 5 secondes et un dixième de centime par enregistrement. |
| Le moins cher | `nvidia/nemotron-3.5-transcribe` | `xiaomi/mimo-v2.6-flash` | Environ un tiers du coût ; devine parfois un projet qui n’a pas été mentionné. |
| En une étape | (vide) | `xiaomi/mimo-v2.6-flash` | Le modèle de tâches écoute lui-même. Plus lent, et des mots de remplissage peuvent se retrouver dans les titres. |

Les noms de modèles changent souvent. Prenez-les dans la liste des modèles de votre fournisseur ; sur OpenRouter, vous pouvez la filtrer par modalité d’entrée (audio) et de sortie (transcription).

Fonctionnement : le navigateur ou l’application enregistre (WebM, Ogg ou MP4 dans le navigateur, MP4/AAC sur Android) et envoie l’enregistrement à votre serveur, qui le transmet au service. Les deux appels peuvent prendre jusqu’à 55 secondes au total, ce qui reste sous les délais de 60 secondes de l’exemple nginx. La taille maximale d’un enregistrement est de 5 Mio, soit bien plus que la taille d’un enregistrement de 5 minutes réalisé par un client. Chaque compte peut lancer 6 reconnaissances par minute. Les coûts dépendent de votre fournisseur.

Ce qui quitte votre serveur : l’enregistrement ou sa transcription, la date et l’heure actuelles, ainsi que les noms des projets, sections, personnes et étiquettes du compte, pour que le service puisse les attribuer. Choisissez un fournisseur dont vous acceptez la politique de données. Sur OpenRouter, vous pouvez limiter votre compte aux fournisseurs sans conservation des données (Zero Data Retention). Certains modèles échouent alors avec une erreur 424, faute de fournisseur qui remplisse la condition ; c’était le cas des modèles Gemini de Google en décembre 2026. Les trois suggestions fonctionnent avec cette option.

## Ressources nécessaires {#resource-needs}

Prévoyez environ 1 Gio de RAM sur un petit serveur Node. Chaque connexion hache le mot de passe avec scrypt (environ 128 Mio par calcul, deux au maximum en même temps). La base de données grossit avec les pièces jointes, qui y sont stockées (5 Mio au maximum chacune). Prévoyez de l’espace disque pour la base, pour chaque instantané conservé et pour une copie intermédiaire.
