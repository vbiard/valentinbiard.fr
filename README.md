# valentinbiard.fr

Site vitrine de [valentinbiard.fr](https://valentinbiard.fr) : site statique VitePress, API de contact et captcha [Cap](https://capjs.js.org).

## Structure

```
.
├── compose.yaml          # stack de production (projet compose « valentinbiard-fr »)
├── compose.dev.yaml      # surcharge de développement (serveur VitePress avec rechargement à chaud)
├── .env.example          # variables attendues, à copier en .env
├── vitepress/
│   ├── Dockerfile        # cibles deps / dev / build / prod (nginx)
│   ├── nginx.conf        # configuration nginx de l'image de production
│   ├── package.json
│   ├── package-lock.json
│   └── site/             # contenu et thème VitePress
├── contact-api/
│   └── server.mjs        # révèle l'adresse mail après vérification du token Cap
└── caddy/
    └── valentinbiard.fr.caddy  # blocs de site pour le Caddy partagé (~/docker/proxy)
```

## Services

| Service       | Rôle                                                 | Réseaux            |
|---------------|------------------------------------------------------|--------------------|
| `vitepress`   | site statique servi par nginx                        | `proxy`            |
| `contact-api` | `POST /api/contact` : vérifie le token Cap, renvoie l'adresse mail | `default`, `proxy` |
| `cap`         | captcha à preuve de travail (widget public, admin en local sur `127.0.0.1:3000`) | `default`, `proxy` |
| `valkey`      | stockage de Cap                                      | `default`          |

Le réseau externe `proxy` est partagé avec le Caddy de `~/docker/proxy`, qui joint les services par leur nom (`vitepress`, `contact-api:8080`, `cap:3000`).

Les volumes de Cap gardent les noms de l'ancien projet `cap.js` (`capjs_cap_data`, `capjs_valkey_data`) afin de conserver les clés et les données existantes.

## Configuration

```bash
cp .env.example .env
chmod 600 .env
```

Puis renseigner les valeurs. `CAP_SITE_KEY` et `CAP_SECRET` se créent dans l'interface d'administration de Cap (`http://127.0.0.1:3000`, via un tunnel SSH), avec `ADMIN_KEY`.

## Développement

```bash
docker compose -f compose.yaml -f compose.dev.yaml up -d --build
```

Le dossier `vitepress/site` est monté dans le conteneur : les modifications sont visibles immédiatement. Le serveur de dev tourne avec l'utilisateur `DEV_UID:DEV_GID` défini dans `.env`, qui doit être propriétaire de `vitepress/site` (VitePress y écrit son cache).

Pour ajouter ou mettre à jour une dépendance, modifier `vitepress/package.json` et `vitepress/package-lock.json` sans installer Node sur l'hôte :

```bash
docker run --rm -u 1000:1000 -v ./vitepress:/app -w /app node:26.7.0-alpine3.24 npm install -D vitepress@next
```

puis relancer la commande `up --build` ci-dessus.

## Déploiement

```bash
docker compose up -d --build
```

L'image de production construit le site à partir du lockfile (`npm ci`), puis ne garde que les fichiers statiques dans une image nginx.

## Avant l'indexation

Retirer la balise `<meta name="robots" content="noindex, nofollow">` dans `vitepress/site/.vitepress/config.mts`.
