<!-- 0e4f8bde3db3 -->

# Guide d’utilisation

Comment utiliser Pairlist dans le navigateur et sur Android. Pour faire tourner le serveur, consultez le [README](../README.md).

## Fonctions {#features}

**Tâches et projets**

- Sur Android, le panneau d’une nouvelle tâche s’ouvre en mode réduit. Tirez-le vers le haut pour l’agrandir et avoir assez de place pour un titre long, la description et les sous-tâches. Tirez-le vers le bas pour le réduire ou le fermer.
- Après l’ajout d’une tâche, la liste défile jusqu’à elle si elle n’est pas déjà à l’écran.
- Les tâches récurrentes restent calées sur leur jour d’origine lors des changements d’heure. La saisie rapide comprend l’anglais et la langue de l’interface (allemand, français, espagnol, italien ou néerlandais).
- Saisie vocale : dictez plusieurs tâches d’un coup, vérifiez-les et ajoutez-les toutes, après avoir configuré un service vocal.
- Des sous-tâches sans limite de profondeur, terminées, répétées et supprimées avec leur tâche parente.
- Des sous-projets sur quatre niveaux : repliez-les, recherchez-les et gérez-les sur la page **Projets**, et faites-les glisser à un autre endroit ou dans un autre projet.
- Des commentaires et des pièces jointes sur chaque tâche (fichiers de 5 Mio au maximum chacun, stockés dans SQLite). Dans un projet partagé, les membres les voient aussi.
- Collez des images du presse-papiers dans les tâches, nouvelles ou existantes.
- Import depuis Todoist (sauvegarde ZIP ou fichiers CSV de projets).

**Vues et interface**

- Touchez le cercle d’une tâche pour la terminer. Le cercle se remplit, le titre est barré, puis la tâche quitte la liste. Un message en bas indique **Terminées**, et son bouton **Annuler** fait revenir la tâche. Dans le navigateur, le message reste affiché tant que le pointeur ou le focus clavier est dessus. Pour une tâche récurrente, le message indique plutôt la prochaine date ; dans le navigateur, il propose aussi **Annuler**.
- Une vue calendrier, des filtres, des projets favoris, le classement par glisser-déposer et un rapport d’activité regroupé par jour, avec des filtres par projet, personne, type et date.
- Un menu de projet derrière les trois points en haut d’un projet ouvert : modifier, ajouter aux favoris, ajouter une section, partager, copier le lien, afficher ses tâches terminées ou son activité, supprimer. La boîte de réception et Aujourd’hui en ont un pour leurs tâches terminées et leur activité, limitées à la journée dans Aujourd’hui. Dans le navigateur, ces trois points figurent aussi à côté de chaque projet dans la barre latérale. Le menu, également accessible par un clic droit, permet d’ajouter un projet au-dessus ou en dessous.
- Un menu sur chaque tâche avec la date, la priorité, le rappel, le déplacement, la duplication, la copie et la suppression : faites un clic droit, utilisez ses trois points ou appuyez sur `.`. Sur des tâches sélectionnées, il les modifie toutes. Sur Android, une pression ouvre la tâche dans un panneau qui monte du bas de l’écran, avec le menu derrière ses trois points. Touchez le titre ou la description dans ce panneau pour les modifier sur place ; la modification est enregistrée quand vous quittez le champ ou fermez le panneau. Quand vous déplacez une tâche vers un autre projet, ses sous-tâches sont déplacées avec elle. Si la personne à qui une sous-tâche est assignée ne fait pas partie du nouveau projet, la sous-tâche n’est plus assignée à personne. Le déplacement ne demande aucune confirmation ; le message qui suit propose **Annuler**. Pour modifier plusieurs tâches à la fois sur Android, choisissez **Sélectionner des tâches** dans le menu en haut d’une liste, touchez les tâches, puis **Terminer**, **Date**, **Déplacer** ou **Supprimer** en bas. Les trois premiers proposent **Annuler** ; les tâches récurrentes passées à leur date suivante y restent.
- Dans le navigateur, chaque vue et chaque projet ont leur propre adresse : Précédent et Suivant permettent de naviguer entre les vues et les projets, vous restez au même endroit quand vous rechargez la page et vous pouvez ajouter une vue à vos favoris. Si une tâche ou une autre boîte de dialogue est ouverte, Précédent la ferme d’abord.
- Des raccourcis clavier dans le navigateur : appuyez sur `?` pour les afficher, ou ouvrez la liste depuis le menu du compte. Ils agissent sur la tâche qui a le focus, sinon sur celle qui est sous la souris. `Z` annule les dernières actions, sauf les suppressions.
- Une interface en anglais, allemand, français, espagnol, italien et néerlandais, au choix dans le menu du compte.
- Sept thèmes avec leurs couleurs et leur police (Lemon, Lime, Neon, Amethyst, Brass, Lagoon, Coral), chacun en clair et en sombre. Choisissez-en un dans le menu du compte ; il se synchronise avec les autres appareils de votre compte. Le mode clair ou sombre se choisit sur chaque appareil. Dans l’application Android, l’icône prend aussi les couleurs du thème. Elle change quand vous quittez l’application, qui disparaît alors de la liste des applications récentes ; sur certains écrans d’accueil, l’icône en est aussi retirée et doit être replacée.

**Rappels et synchronisation**

- Un mode hors ligne dans le navigateur, avec resynchronisation automatique et détection des conflits (voir [offline.md](offline.md)).
- Notifications web push pour les navigateurs.
- Des notifications push instantanées sur Android grâce à un service « En direct » au premier plan, des alarmes natives et deux widgets d’écran d’accueil (une liste de tâches et un bouton d’ajout).
- Des rappels selon le lieu : à votre arrivée quelque part ou à votre départ. C’est l’application Android qui les crée et les déclenche ; le navigateur peut réutiliser les lieux que vous avez déjà.

## Comptes et invitations {#accounts-and-invitations}

L’inscription demande un code d’invitation à usage unique, valable 24 heures. La seule exception est le premier compte sur Cloudflare : tant qu’aucun compte n’existe, l’application affiche **Configurer Pairlist** et demande le mot de passe de configuration, l’`ADMIN_TOKEN` choisi lors du déploiement. Créez un code sur le serveur avec `node server/index.js invite` (avec Docker : `docker compose exec -T app node server/index.js invite`). Le premier compte peut aussi créer des codes dans l’application avec **Inviter votre partenaire**, dans le menu du compte ; les autres comptes ne le peuvent pas. L’application affiche le code entier avec **Copier le code**, et **Partager** l’envoie vers une autre application quand l’appareil le permet. Les mots de passe comptent de 10 à 200 caractères.

Un compte créé dans le navigateur commence avec quelques tâches dans la boîte de réception qui expliquent les bases : terminer des tâches, écrire une tâche entière en une ligne et, selon le cas, dicter des tâches, inviter quelqu’un et activer les rappels. Terminez-les ou supprimez-les quand vous n’en avez plus besoin ; elles ne reviennent pas.

Il n’y a pas de réinitialisation du mot de passe par e-mail. Une personne qui a oublié le sien choisit **Mot de passe oublié ?** sur l’écran de connexion, puis saisit un code de récupération et un nouveau mot de passe. Il y a deux moyens d’obtenir ce code :

- Une personne connectée en crée un avec **Code de récupération**, dans le menu du compte. L’application demande le mot de passe ; le code est valable un an et un nouveau code remplace l’ancien. **Copier le code** le place dans le presse-papiers ; conservez-le dans un gestionnaire de mots de passe.
- La personne qui gère le serveur en génère un sur celui-ci avec `node server/index.js recover USERNAME`. Il est valable 15 minutes.

Une réinitialisation déconnecte le compte de tous les appareils.

## Partage et projets {#sharing-and-projects}

Chaque projet a une personne propriétaire et autant de membres que vous voulez. Créez un projet avec **Nouveau**, à côté de Projets. Ouvrez-le, choisissez **Partager** et saisissez les noms d’utilisateur exacts des personnes avec qui le partager, séparés par des virgules. Chacune doit avoir un compte sur votre serveur (voir ci-dessus). Sous le champ, Pairlist propose les personnes de vos autres projets qui correspondent à votre saisie ; touchez un nom pour l’ajouter.

- Chaque membre peut ajouter, modifier, terminer, déplacer et supprimer des tâches, commenter, joindre des fichiers et ajouter des sections.
- Seule la personne propriétaire renomme le projet, le supprime et change ses membres. **Gérer** retire l’accès quand vous supprimez un nom. Un membre retiré perd aussitôt son accès. Une tâche ouverte sur son appareil se ferme à la synchronisation suivante, et les tâches qui lui étaient assignées deviennent non assignées.
- Assignez une tâche à la personne propriétaire ou à n’importe quel membre. Avec **Les deux** (deux personnes) ou **Tout le monde** (plus de deux personnes), la tâche n’est assignée à personne en particulier.
- **Notifications** (la cloche) liste les tâches qu’une autre personne vous a assignées, ainsi que les tâches que vous avez créées ou qui vous sont assignées et qu’une autre personne a terminées. Chacune arrive aussi sous forme de notification sur les appareils où les rappels sont activés. Rouvrir la tâche retire la notification indiquant qu’elle est terminée, et **Marquer comme lu** vide la liste. Les sous-tâches terminées avec leur tâche parente comptent aussi comme terminées.
- La boîte de réception est privée. Déplacer une tâche dans la vôtre la retire, avec ses sous-tâches, de la liste partagée.
- L’activité appartient au projet : les nouveaux membres voient donc aussi les entrées antérieures à leur arrivée, sur 180 jours au maximum. Cela inclut les titres des tâches que vous avez supprimées ou sorties du projet.

Une version de l’application Android antérieure à la prise en charge des membres n’affiche que le premier membre et ne peut changer les membres que d’un projet qui en compte un au maximum ; mettez-la à jour pour en gérer davantage.

Pour créer un sous-projet, choisissez un **Projet parent** dans la boîte de dialogue du projet. Dans le navigateur, faites glisser un projet dans la barre latérale ou sur la page **Projets** (cliquez sur le titre au-dessus de la liste). Dans l’application Android, ouvrez **Listes → Gérer les projets** et faites glisser la poignée. Un mouvement latéral change le niveau. Chaque personne organise les projets pour elle-même : un projet partagé peut donc se trouver à un endroit différent chez chaque membre. Supprimer un projet fait remonter ses sous-projets d’un niveau.

## Saisie rapide {#quick-input}

Tapez une date, un projet ou une priorité dans le titre de la tâche et Pairlist renseigne automatiquement les champs correspondants. La saisie comprend toujours l’anglais, plus la langue de l’interface : l’allemand avec une interface en allemand ou en anglais, sinon le français, l’espagnol, l’italien ou le néerlandais. **Garder le titre tel quel** conserve votre formulation.

- `demain 8h Préparer le thé p1 #Maison /Cuisine @tôt`
- `tous les lundis à 9h Relire les notes p3 @travail`
- `tous les mois le dernier vendredi Facturation` se répète le dernier vendredi de chaque mois.
- `tous les 3 jours Arroser les plantes` garde le rythme prévu.
- `tous les! 3 jours Arroser les plantes` compte à partir du jour où vous terminez la tâche.
- `chaque jour ouvré à 7h30 Préparer le sac` s’applique du lundi au vendredi, sans calendrier des jours fériés.
- `dans 3 mois Dentiste`, `dans deux semaines`, `fin du mois`, `week-end prochain` et `après-demain soir` comptent à partir d’aujourd’hui.
- `chaque 3e lundi et dernier jour ouvré jusqu'au 31 déc Rapport` se répète aux jours indiqués. La date de fin est comprise.
- `every 2 hours Drink water`, `chaque lun, mer à 17h Sport` et `tous les 15 et dernier jour du mois Loyer` fonctionnent aussi.
- `sans date` supprime la date.
- Avec une interface en français `demain 9h Appeler Marie` ou `tous les lundis Réunion`, en espagnol `pasado mañana por la tarde Dentista` ou `cada 2 semanas Riego`, en italien `domani alle 15 Chiamare Luca` ou `ogni venerdì Spesa`, en néerlandais `morgenochtend Bakker` ou `om de week Planten`.

Les éléments reconnus sont surlignés pendant la saisie. Après `#`, `/` et `@`, une liste de projets, de sections ou d’étiquettes apparaît. Touchez une entrée ou choisissez-la avec les flèches et Entrée. `#Inbox` (ou le nom de la boîte de réception dans la langue de l’interface) place la tâche dans la boîte de réception.

La reconnaissance repose sur des règles. Les dates comme 31.12.2027 et 2027-12-31 fonctionnent aussi. Elle comprend les formules de date courantes dans ces langues, mais pas les durées comme `pendant 45 min` ni les rappels relatifs comme `!30 min avant`. Une indication courte comme `le 3` ou `24.12` n’est lue comme une date qu’à la fin du titre ou après un mot comme `le`. Une heure reconnue crée un rappel. Choisissez un projet existant avec `#` et une section existante de ce projet avec `/`. Ajoutez de nouvelles sections avec le champ **Section**. Les éléments inconnus comme `#123` ou `/lait` restent dans le titre. La recherche trouve les `@étiquettes`. `p1` est la priorité la plus haute, `p4` la plus basse.

Une tâche ouverte et les listes affichent les champs avec les mêmes signes que vous tapez : `#Maison`, `/Cuisine`, `p1`, `@tôt`, `!08:00` pour un rappel et `+Anna` pour la personne à qui la tâche est assignée. Dans la tâche ouverte, cliquez sur l’un d’eux ou touchez-le pour le modifier ; dans le navigateur, vous modifiez le projet, la section et les étiquettes sur place. Le contour du cercle d’une tâche indique aussi la priorité : il prend la couleur de la priorité et s’épaissit pour `p2` et `p1`. Là où vous choisissez une priorité, trois barres montrent son niveau, toutes pleines pour `p1` et aucune pour `p4`.

## Saisie vocale {#voice-input}

Parlez librement, par exemple « appeler le dentiste demain à 9 h, payer le loyer vendredi, c’est urgent, et acheter du lait pour la maison » : Pairlist en fait des tâches séparées, avec date, priorité et projet.

- Touchez le micro à côté du bouton d’enregistrement quand vous ajoutez une tâche, ou sur un téléphone, maintenez le bouton plus enfoncé. Dans le navigateur, `Shift+Q` lance aussi la saisie vocale ; dans l’application Android, faites un appui long sur l’icône de l’application et choisissez **Dicter des tâches**. Autorisez le micro quand on vous le demande.
- Parlez, puis choisissez **Terminé** ou appuyez sur `Enter`. `Escape` abandonne l’enregistrement. Un enregistrement s’arrête de lui-même au bout de 5 minutes. Dans l’application Android, l’enregistrement occupe tout l’écran et montre un exemple de ce que vous pouvez dire ; le bouton avec la flèche correspond à **Terminé**, la croix abandonne l’enregistrement. Si vous l’avez lancé en maintenant le bouton plus, vous pouvez le garder enfoncé pendant que vous parlez : le relâcher envoie l’enregistrement, et faire glisser le doigt hors du bouton l’abandonne. Si vous relâchez dans la seconde qui suit le début de l’enregistrement, celui-ci reste ouvert et vous le terminez avec les boutons.
- **Vérifier les tâches** affiche une ligne par tâche, écrite en [saisie rapide](#quick-input), avec les éléments reconnus surlignés. Modifiez une ligne en tapant, retirez-en une avec la croix et regardez ce qui a été compris sous **Transcription**. **Ajouter 3 tâches** les ajoute toutes. Rien n’est enregistré avant. Si Pairlist n’a reconnu aucune tâche à effectuer, par exemple si vous avez seulement dicté une date, l’écran de vérification le signale et affiche la transcription ; recommencez en disant ce qu’il faut faire.
- Les tâches vont dans le projet ouvert, sauf si vous en nommez un autre. Les noms de projets, de sections, de personnes et d’étiquettes ne comptent que s’ils existent déjà. Dans les projets partagés, vous pouvez assigner des tâches à des personnes.

En mode local sur Android, ouvrez **Listes → Paramètres → Saisie vocale**. Saisissez l’adresse HTTPS d’un service vocal compatible avec OpenAI, votre clé API et un modèle de tâches. Ajoutez un modèle de transcription si le modèle de tâches a besoin de texte en entrée. Le micro apparaît une fois l’adresse, la clé et le modèle de tâches enregistrés. Pairlist envoie les enregistrements directement à ce service par le réseau. La clé est stockée sur l’appareil. Saisissez-la de nouveau après une restauration ou un import des données locales.

Quand vous utilisez un serveur Pairlist, le premier compte configure le service vocal avec **Saisie vocale**, dans le menu du compte. Votre serveur Pairlist transmet les enregistrements au service. Les autres comptes voient **Saisie vocale** dans leurs réglages sous forme de ligne d’état. Elle indique si le serveur est configuré, mais ils ne peuvent rien changer. Voir la [configuration du serveur](configuration.md#voice-input).

## Tâches récurrentes et sous-tâches {#recurring-tasks-and-subtasks}

Quand vous terminez une tâche récurrente, Pairlist conserve dans l’historique la date de l’occurrence terminée et calcule la prochaine échéance à venir. Les dates manquées sont sautées. Une répétition prend fin quand vous choisissez **Aucune**, ou après la date de fin indiquée sous **Fin**.

Sur Android, vous pouvez saisir les sous-tâches en même temps que la nouvelle tâche : tirez le panneau de la nouvelle tâche vers le haut, ou touchez sa poignée, et choisissez **Ajouter une sous-tâche**. Chaque ligne comprend les dates, les priorités et les étiquettes comme un titre.

**Ajouter une sous-tâche** dans une tâche ouverte permet de la découper sans limite de profondeur ; vous les saisissez l’une après l’autre et les cochez sur place. Les sous-tâches héritent du projet et de la section. Pour transformer une tâche existante en sous-tâche, indentez-la dans la liste ou choisissez sa **Tâche parente** dans la tâche ouverte. Les listes indiquent combien de sous-tâches sont terminées et permettent de les replier. Terminer une tâche termine aussi ses sous-tâches ouvertes, et **Annuler** dans le message rouvre exactement celles-là. Quand une tâche récurrente passe à l’échéance suivante, ses sous-tâches sont de nouveau ouvertes et leurs dates sont décalées vers l’avenir du même nombre de jours. Les sous-tâches qui ont leur propre répétition gardent leur rythme. Supprimer une tâche supprime ses sous-tâches.

## Rappels dans le navigateur {#reminders-in-the-browser}

L’échéance détermine les vues Aujourd’hui et À venir. Réglez **Me rappeler le** séparément pour une notification unique. Dans un projet partagé, tout le monde reçoit les rappels des tâches non assignées. Les rappels des tâches assignées vont à la personne concernée. Vous recevez aussi des notifications lorsque d’autres personnes vous assignent des tâches ou terminent des tâches qui vous concernent (voir [Partage et projets](#sharing-and-projects)). Les heures de rappel suivent le fuseau horaire de l’appareil. Les échéances sont des dates de calendrier.

Sur chaque appareil, ouvrez votre compte, choisissez **Activer les rappels**, puis autorisez les notifications.

- Les notifications push web nécessitent HTTPS (ou localhost) et un navigateur compatible dans lequel vous avez autorisé les notifications. Pairlist n’accepte que les services push de Chrome, Firefox, Safari et Edge.
- Le serveur vérifie toutes les dix secondes les rappels arrivés à échéance et tente une seule fois de les envoyer. La réception des notifications dépend du service push du navigateur : les rappels ne sont donc pas garantis. Les rappels manqués pendant une interruption ne sont pas envoyés plus tard.
- Pairlist vérifie l’abonnement actif à la connexion, à l’ouverture de l’application, au retour sur la page et après une coupure réseau. S’il manque l’autorisation, l’application affiche un avis ; autorisez les notifications dans les réglages du navigateur, puis touchez l’avis. La déconnexion supprime l’activation locale.

## Nouvelles versions dans le navigateur {#new-versions-in-the-browser}

Pairlist vous signale les changements. **✕** masque l’avis.

- **Nouvelle version de Pairlist : recharger** s’affiche au-dessus de votre liste, dans un onglet ouvert, après la mise à jour du serveur. Touchez l’avis pour charger la nouvelle version. Les modifications non envoyées sont conservées.
- **Nouveau dans Pairlist** s’affiche au-dessus de votre liste une fois dans chaque navigateur après une mise à jour. Touchez l’avis pour lire les nouveautés. **Nouveautés**, dans le menu du compte, les reprend toutes.
- **Mettre à jour le serveur** s’affiche en bas de la barre latérale quand une version plus récente du serveur existe, uniquement pour le premier compte, celui qui gère le serveur. Cliquez dessus pour lire les nouveautés et copier les commandes de mise à jour. Rien n’est mis à jour tant que vous ne les exécutez pas. Une fois masqué, l’avis ne revient que lorsqu’une version ultérieure a du nouveau à annoncer. L’entrée du menu du compte reste. Les téléphones n’ont pas de barre latérale et n’affichent que cette entrée.

Une version qui ne contient que de petites corrections n’affiche aucun avis.

## Application Android {#android-app}

L’application native demande Android 8 ou plus récent. Au premier démarrage, une courte introduction présente les principales fonctions : écrire une tâche entière en une ligne, dicter des tâches, partager et recevoir des rappels. Faites-la défiler ou touchez **Passer**. L’application demande ensuite comment vous voulez utiliser Pairlist : **Seulement sur ce téléphone** ou **Avec mon serveur**. Avec un serveur, saisissez son adresse ; **Passer, utiliser seulement sur ce téléphone** permet de commencer sans, et **Comment en installer un** présente les façons de faire tourner un serveur. Avec un serveur, vous vous connectez ensuite ou créez votre compte. Pour revoir l’introduction, ouvrez **Listes**, touchez **Paramètres** (avec un serveur, votre nom d’utilisateur) et choisissez **Afficher l’introduction**. Téléchargez l’application depuis la [page des versions](https://github.com/matthacksteiner/pairlist/releases), ou compilez-la vous-même comme décrit dans [android.md](android.md).

Partagez un lien ou un texte depuis une autre application et choisissez **Pairlist** : le panneau de nouvelle tâche s’ouvre par-dessus cette application, avec le texte déjà saisi. Le titre d’une page devient le nom de la tâche et le lien sa description. **Garder le titre tel quel** est coché d’office, pour éviter que Pairlist ne déduise du texte partagé une date, un projet ou des étiquettes ; décochez l’option pour activer cette détection. La tâche va dans la boîte de réception, sauf si vous choisissez un autre projet avant d’enregistrer. Enregistrer ou fermer le panneau vous ramène à l’application d’où venait le partage.

### Mettre à jour l’application Android {#updating-the-android-app}

Quand une mise à jour apporte des nouveautés qui vous concernent, une ligne au-dessus de votre liste indique **Nouvelle version disponible**. Touchez **Afficher** pour lire les nouveautés et **Mettre à jour** pour l’installer. L’installation ne commence que lorsque vous touchez **Mettre à jour**. La première fois, Android vous demande d’autoriser Pairlist à installer des applications : touchez **Ouvrir les réglages**, accordez l’autorisation et revenez. Selon la version d’Android et le téléphone, le système demande encore une confirmation. Pairlist se ferme pour la mise à jour ; rouvrez-le ensuite. Vos tâches, vos modifications non envoyées et vos réglages sont conservés.

- **✕** et **Plus tard** masquent la ligne jusqu’à ce qu’une version ultérieure ait du nouveau à annoncer. **Mise à jour disponible**, dans **Listes → Paramètres** (avec un serveur, votre nom d’utilisateur), reste affiché, y compris pour les versions qui ne contiennent que de petites corrections.
- Si la nouvelle version demande un serveur plus récent que le vôtre, l’application le signale au lieu de proposer **Mettre à jour**. Mettez d’abord le serveur à jour.
- **Nouveautés**, au même endroit, liste les changements de la version installée.
- L’application interroge GitHub au plus une fois par jour, quand vous l’ouvrez. Désactivez **Rechercher des mises à jour** si vous ne le souhaitez pas, ou si une autre application comme Obtainium tient Pairlist à jour.

Cela fonctionne avec les versions de la [page des versions](https://github.com/matthacksteiner/pairlist/releases). Une version que vous avez compilée ou signée vous-même ne recherche pas les mises à jour. Les versions antérieures à cette fonction demandent encore une mise à jour manuelle.

### Utiliser l’application sans serveur {#using-the-app-without-a-server}

**Seulement sur ce téléphone** ouvre votre boîte de réception sans compte. Les tâches, projets, rappels, commentaires et pièces jointes sont stockés sur votre téléphone. Les tâches récurrentes, les calendriers, les filtres, l’activité, les widgets et l’import Todoist fonctionnent aussi dans ce mode. L’ouverture de la base de données locale supprime l’activité de plus de 180 jours.

Le partage, l’assignation de tâches, le filtre **Assignée à**, les invitations, la synchronisation entre appareils et les notifications en direct demandent un serveur. Pour passer à un serveur, ouvrez **Listes → Paramètres → Se connecter à un serveur**. Vos tâches locales restent sur votre téléphone quand vous vous connectez. Pour les retrouver, choisissez **Seulement sur ce téléphone** dans **Changer de serveur**.

### Sauvegarder et restaurer les données locales {#backing-up-and-restoring-local-data}

Quand la sauvegarde Android est activée sur votre téléphone, Android peut sauvegarder la base de données locale de Pairlist sur votre compte Google et l’inclure dans un transfert de données vers un autre appareil. Après une restauration sur un nouveau téléphone, choisissez **Seulement sur ce téléphone** pour ouvrir les tâches restaurées. La sauvegarde cloud automatique est limitée à 25 Mio. Pairlist affiche un rappel dans les paramètres quand votre base dépasse cette limite.

Pour enregistrer vous-même une copie, ouvrez **Listes → Paramètres → Exporter les données** et choisissez où Android doit enregistrer le fichier `pairlist-YYYY-MM-DD.pairlist`. Il contient vos données locales, pièces jointes comprises. Conservez-le dans un endroit privé.

Pour restaurer un fichier, choisissez **Seulement sur ce téléphone**, puis ouvrez **Listes → Paramètres → Importer les données**. Choisissez le fichier et confirmez le remplacement des données locales actuelles. Si le fichier demande une version plus récente de Pairlist, mettez l’application à jour avant de réessayer. Si Pairlist ne peut pas ouvrir votre base de données locale, il affiche l’erreur et conserve le fichier de la base. Choisissez **Importer les données** sous l’erreur pour restaurer un export enregistré.

### Utiliser l’application avec un serveur {#using-the-app-with-a-server}

Saisissez l’origine HTTPS complète, sans chemin, par exemple `https://tasks.example.org`. Utilisez **Changer de serveur** sur l’écran de connexion ou sous votre nom d’utilisateur pour changer de serveur. Les comptes de serveurs différents sont séparés.

**Avant de passer de l’ancienne application WebView à la nouvelle, ouvrez l’ancienne en ligne et laissez toutes les modifications en attente se synchroniser.** La nouvelle application peut reprendre votre serveur et votre session lors d’une mise à jour par-dessus l’ancienne. Elle ne peut pas importer les modifications non envoyées restées dans le stockage du navigateur.

Tant qu’elle est ouverte, l’application attend les changements du serveur par long polling. Depuis le haut d’une liste, faites glisser votre doigt vers le bas pour synchroniser tout de suite. WorkManager demande une synchronisation en arrière-plan toutes les 15 minutes. L’économie de batterie, la connexion et la planification d’Android peuvent la retarder. Ouvrez l’application après un changement urgent. Une alarme déjà programmée peut encore sonner avant que son annulation soit synchronisée.

### Rappels et retour tactile {#reminders-and-touch-feedback}

- Android programme les alarmes en local et, au démarrage, actualise la liste à partir de la dernière planification enregistrée.
- Depuis **Listes**, ouvrez **Paramètres** ou touchez votre nom d’utilisateur, choisissez **Activer les rappels** et autorisez les notifications et, pour des heures précises, les alarmes et rappels. Si les notifications sont autorisées mais pas les alarmes et rappels, le bouton indique **Autoriser les rappels à l’heure**. Avec les deux, un rappel sonne comme un réveil : à l’heure, et tant qu’un rappel est prévu, Android affiche l’icône d’alarme dans la barre d’état et présente le prochain rappel comme prochaine alarme. Une heure choisie en même temps que la date crée aussi le rappel.
- Un rappel affiche la tâche, son projet et son échéance, avec trois boutons : **Terminer**, **Planifier** (choisir une autre date sans ouvrir l’application) et **Reporter**. Le report ne concerne que cet appareil et laisse la tâche telle quelle. Choisissez sa durée, de 5 minutes à un jour, sous **Durée du report**. Un rappel arrivé à échéance pendant que le téléphone était éteint est marqué comme manqué.
- Pour un rappel selon le lieu, ouvrez une tâche, touchez **Rappel**, puis **À un lieu**. Vous devez autoriser l’accès à votre position précise **en permanence** et activer la **Précision de la localisation** dans Android. Les services Google Play surveillent les lieux sur l’appareil ; votre position n’est jamais envoyée au serveur Pairlist. Le lieu choisi (nom, coordonnées, rayon) est enregistré avec la tâche : dans un projet partagé, les autres membres le voient. La recherche d’adresse utilise le géocodeur d’Android, généralement celui de Google. Jusqu’à 100 lieux sont surveillés, les plus récents d’abord. Android peut signaler une arrivée avec quelques minutes de retard, et les appareils sans services Google Play ne la signalent pas.
- L’application émet une courte vibration quand vous terminez une tâche, touchez le bouton principal d’un écran ou tirez suffisamment vers le bas pour lancer la synchronisation. Une vibration indique aussi le résultat de la synchronisation et celui de la saisie vocale. Maintenir le bouton plus produit une vibration croissante jusqu’au démarrage de la saisie vocale. Tout suit le réglage **Retour tactile** d’Android ; désactivez-le pour que l’application reste silencieuse.

## Import depuis Todoist {#import-from-todoist}

Ouvrez le menu de votre compte et choisissez **Importer depuis Todoist**. Sélectionnez une sauvegarde Todoist au format ZIP ou un ou plusieurs fichiers CSV de projets en UTF-8. Avec un serveur, l’aperçu envoie les fichiers à votre propre serveur Pairlist sans enregistrer l’archive ni créer de projets. En mode local, l’application lit les fichiers sur votre appareil. Les limites par import sont de 5 Mio de fichiers en entrée, 100 fichiers CSV, 8 Mio de fichiers CSV une fois décompressés et 15 000 lignes.

- Sélectionnez les projets, vérifiez les dates et renommez les projets en conflit. Chaque élément sélectionné crée un nouveau projet privé, y compris la boîte de réception Todoist si elle n’est pas vide. Sur Android en mode local, vous pouvez renommer les projets dans l’aperçu. Les projets restent privés et les noms d’origine des personnes assignées sont conservés dans les notes des tâches. Avec un serveur, utilisez **Projet et partage** pour ajouter une personne qui a déjà un compte Pairlist et faire correspondre les personnes assignées dans Todoist à vous-même ou à cette personne. Les noms sans correspondance restent dans les notes. Vous pouvez ajouter d’autres membres ensuite avec **Partager**.
- Les sections, les tâches imbriquées, les descriptions, les priorités et les étiquettes intégrées au texte sont prises en charge. Les dates reconnues sont renseignées. Vérifiez la prochaine occurrence proposée pour chaque répétition prise en charge. Une heure devient un rappel, sauf si elle est passée sur une tâche non récurrente. Les rappels Todoist, les échéances non résolues et les commentaires de tâche restent dans les notes. Les commentaires de projet apparaissent dans les réglages du projet, jusqu’à 50 000 caractères par projet. Les fichiers joints ne sont pas copiés.
- L’import est atomique. Pairlist détecte les doublons grâce à l’identifiant de projet Todoist dans les noms de fichiers de la sauvegarde, ou au nom du projet et au contenu du CSV. La boîte de confirmation permet d’annuler tout le lot pendant 15 minutes, tant que les projets restent inchangés.
