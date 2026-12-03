---
title: "Comparer les applications de SSO"
description: "Keycloak, Authentik ou Authelia ? Comparatif des applications libres de SSO que je déploie : protocoles, licences, fonctionnalités, cas d'usage."
---

# 🔐 Authentification et SSO

Le SSO (Single Sign-On, ou authentification unique en français) centralise la gestion des utilisateurs et l'authentification. La gestion des comptes utilisateurs devient simplifiée :

- Les utilisateurs disposent d'un système d'authentification unique pour toutes les applications, c'est-à-dire qu'ils n'ont plus à retenir des mots de passe ou noms d'utilisateurs différents pour chaque application.
- Les administrateurs gèrent les comptes utilisateurs de toutes les applications sur une interface unique.

### 👍 Avantages

- Simplicité pour les utilisateurs,
- Gain de temps pour les utilisateurs et les administrateurs,
- Une fois le système mis en place, le besoin en compétences techniques est limité, **voire absent**, selon l'application utilisée.

### 👎 Inconvénients

- **Aucun pour vous !** C'est surtout la mise en place, que je réalise, qui peut être laborieuse ou complexe suivant l'application.

## La sélection

| | Licence | Version payante | Description |
| --- | --- | --- | --- |
| **[Authelia](https://www.authelia.com/)** | Apache-2.0 | Non | Un service d'authentification configuré en fichiers YAML, qui protège les applications publiées derrière un reverse proxy. |
| **[Authentik](https://goauthentik.io/)** | MIT | Oui (éditions entreprise) | Un SSO administré en interface web, avec des flux d'authentification personnalisables. |
| **[Keycloak](https://www.keycloak.org/)** | Apache-2.0 | Support payant (Red Hat) | Un SSO maintenu par Red Hat, qui fédère les annuaires d'entreprise (LDAP, Kerberos) et couvre OIDC et SAML. |

::: tip Choix par défaut
**Authentik**, sauf si demande explicite de votre part ou contrainte technique.
:::

::: details Détail des fonctionnalités
| Fonctionnalité | Authelia | Authentik | Keycloak |
| --- | --- | --- | --- |
| SSO OIDC (connecter vos applications) | ✅ | ✅ | ✅ |
| SAML (logiciels anciens, éditeurs) | ❌ | ✅ | ✅ |
| MFA (TOTP, clés WebAuthn, notifications) | ✅ | ✅ | ✅ |
| Interface d'administration web | ❌ (fichiers YAML) | ✅ | ✅ |
| Empreinte mémoire | légère | lourde | moyenne |
:::
