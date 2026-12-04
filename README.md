# valentinbiard.fr

[![VitePress](https://img.shields.io/badge/VitePress-646CFF?logo=vitepress&logoColor=white)](https://vitepress.dev)
[![Vue.js](https://img.shields.io/badge/Vue.js-4FC08D?logo=vuedotjs&logoColor=white)](https://vuejs.org)
[![Node.js](https://img.shields.io/badge/Node.js-5FA04E?logo=nodedotjs&logoColor=white)](https://nodejs.org)
[![nginx](https://img.shields.io/badge/nginx-009639?logo=nginx&logoColor=white)](https://nginx.org)
[![Caddy](https://img.shields.io/badge/Caddy-1F88C0?logo=caddy&logoColor=white)](https://caddyserver.com)
[![Docker](https://img.shields.io/badge/Docker-2496ED?logo=docker&logoColor=white)](https://www.docker.com)
[![Valkey](https://img.shields.io/badge/Valkey-6983FF)](https://valkey.io)
[![Cap](https://img.shields.io/badge/Cap-555555)](https://capjs.js.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow)](LICENSE)

Code source et configuration de déploiement du site [valentinbiard.fr](https://valentinbiard.fr).

Le site est un site statique généré avec [VitePress] et servi par nginx. Il est déployé avec Docker Compose derrière le reverse proxy [Caddy]. La page de contact n'affiche l'adresse e-mail qu'après un captcha à preuve de travail fourni par [Cap], auto-hébergé.

## Structure

```
.
├── compose.yaml          # stack de production (projet Compose « valentinbiard-fr »)
├── compose.dev.yaml      # surcharge pour le développement
├── .env.example          # variables d'environnement attendues
├── caddy/
│   ├── Caddyfile         # reverse proxy, TLS et en-têtes HTTP
│   └── logs/             # logs d'accès (non versionnés)
├── contact-api/
│   └── server.mjs        # vérification du token Cap et envoi de l'adresse e-mail
└── vitepress/
    ├── Dockerfile        # cibles deps, dev, build et prod
    ├── nginx.conf        # configuration nginx de l'image de production
    ├── package.json
    ├── package-lock.json
    └── site/             # pages Markdown, configuration et thème VitePress
```

## Services

| Service       | Image                 | Rôle                                                              |
|---------------|-----------------------|-------------------------------------------------------------------|
| `caddy`       | `caddy`               | Reverse proxy et certificats TLS. Seul service exposé (ports 80 et 443). |
| `vitepress`   | construite localement | Site statique servi par nginx.                                    |
| `contact-api` | `node`                | `POST /api/contact` : vérifie le token Cap et renvoie l'adresse e-mail. |
| `cap`         | `tiago2/cap`          | Captcha à preuve de travail. L'interface d'administration n'écoute que sur `127.0.0.1:3000`. |
| `valkey`      | `valkey/valkey`       | Stockage de Cap.                                                  |

Les services partagent le réseau par défaut du projet. Caddy les joint par leur nom de service.

Domaines servis par Caddy :

- `valentinbiard.fr` : `/api/contact` vers `contact-api`, tout le reste vers `vitepress` ;
- `www.valentinbiard.fr` : redirection permanente vers `valentinbiard.fr` ;
- `cap.valentinbiard.fr` : seuls les fichiers du widget (`/assets/*`) et les routes de la clé de site sont transmis à `cap`. Les autres chemins renvoient 404.
- `appsmith.valentinbiard.fr` : application de démonstration Appsmith du dépôt [demo-reprise-donnees](https://github.com/vbiard/demo-reprise-donnees), déployée séparément dans `~/docker/demo-reprise-donnees`. Son conteneur `appsmith` rejoint le réseau de ce projet, et Caddy lui transmet toutes les requêtes. L'en-tête `X-Robots-Tag: noindex` évite l'indexation.

Volumes : `caddy_data` et `caddy_config` (certificats et état de Caddy), `cap_data` et `valkey_data` (clés et données de Cap).

### Page de contact

1. Le navigateur charge le widget Cap depuis `cap.valentinbiard.fr` et résout un défi de preuve de travail.
2. Il envoie le token obtenu à `POST /api/contact`.
3. `contact-api` vérifie le token auprès de Cap (`/<clé de site>/siteverify`) sur le réseau interne.
4. Si le token est valide, l'API renvoie l'adresse définie dans `CONTACT_EMAIL`. Sinon, elle répond 403.

L'adresse de contact n'apparaît donc ni dans le dépôt ni dans le HTML généré.

## Prérequis

- Docker avec le plugin Compose.
- Des enregistrements DNS de `valentinbiard.fr`, `www.valentinbiard.fr`, `cap.valentinbiard.fr` et `appsmith.valentinbiard.fr` qui pointent vers le serveur.
- Les ports 80 et 443 (TCP, et UDP pour HTTP/3) ouverts. Caddy obtient les certificats automatiquement.

## Configuration

```bash
cp .env.example .env
chmod 600 .env
```

| Variable           | Usage                                                                 |
|--------------------|-----------------------------------------------------------------------|
| `ADMIN_KEY`        | Clé d'accès à l'interface d'administration de Cap.                    |
| `CAP_SITE_KEY`     | Clé de site créée dans l'interface de Cap.                            |
| `CAP_SECRET`       | Secret associé à la clé de site.                                      |
| `CONTACT_EMAIL`    | Adresse renvoyée par `contact-api`.                                   |
| `DEV_UID`, `DEV_GID` | Développement uniquement : utilisateur propriétaire de `vitepress/site` sur l'hôte (voir `id`). |

L'interface d'administration de Cap n'est accessible qu'en local (`http://127.0.0.1:3000`), par exemple via un tunnel SSH.

La clé de site figure aussi en clair dans `caddy/Caddyfile` et dans `vitepress/site/contact.md`, avec le domaine `cap.valentinbiard.fr`. Il faut mettre ces deux fichiers à jour si la clé ou le domaine change.

## Développement

```bash
docker compose -f compose.yaml -f compose.dev.yaml up -d --build
```

Le service `vitepress` est alors remplacé par le serveur de développement de VitePress, avec rechargement à chaud. Le dossier `vitepress/site` est monté dans le conteneur. Le serveur tourne avec l'utilisateur `DEV_UID:DEV_GID`, qui doit pouvoir écrire dans ce dossier (VitePress y crée `.vitepress/cache`).

Le serveur de développement remplace le site de production derrière Caddy tant que cette configuration est active.

Pour ajouter ou mettre à jour une dépendance sans installer Node sur l'hôte :

```bash
docker run --rm -u "$(id -u):$(id -g)" -v ./vitepress:/app -w /app node:26.7.0-alpine3.24 npm install -D <paquet>
```

puis relancer la commande `up --build` ci-dessus.

## Déploiement

```bash
docker compose up -d --build
```

L'image de production installe les dépendances depuis le lockfile (`npm ci`) et génère le site. L'image finale ne contient que nginx et les fichiers statiques. Les fichiers de `/assets/` portent un hash dans leur nom et sont mis en cache un an. Les pages sont revalidées à chaque requête.

Caddy relit son `Caddyfile` au redémarrage du conteneur (`docker compose restart caddy`).

## Indexation

Le site est pour l'instant exclu des moteurs de recherche par une balise `robots` globale (`noindex, nofollow`) dans `vitepress/site/.vitepress/config.mts`. La page des mentions légales reste exclue même sans cette balise : elle a sa propre balise `noindex` et n'est pas dans le sitemap.

## Licence

Le code est publié sous licence [MIT](LICENSE) : fichiers Docker et Compose, configuration Caddy et nginx, `contact-api`, configuration et thème VitePress (`vitepress/site/.vitepress/`).

Le contenu du site (pages Markdown de `vitepress/site/` et images de `vitepress/site/public/`) n'est pas couvert par cette licence. Tous droits réservés.

[VitePress]: https://vitepress.dev
[Caddy]: https://caddyserver.com
[Cap]: https://capjs.js.org
