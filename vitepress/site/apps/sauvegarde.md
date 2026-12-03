---
title: Comparer les applications de sauvegarde
description: "Restic, BorgBackup ou Proxmox Backup Server ? Comparatif des solutions libres de sauvegarde et restauration : licences, fonctionnalités, usages."
---

# 💾 Sauvegarde et restauration

La seule catégorie où je ne négocie pas : une sauvegarde non testée n'existe pas. Les trois outils couvrent des périmètres différents.

## La sélection

| | Licence | Version payante | Idéal pour |
| --- | --- | --- | --- |
| **Restic** | BSD-2-Clause | Non | Les fichiers et volumes, vers S3, SFTP ou le cloud de votre choix |
| **BorgBackup** | BSD-3-Clause | Non | Le vétéran éprouvé, très performant en déduplication, via SSH |
| **Proxmox Backup Server** | AGPL-3.0 | Abonnement optionnel (dépôt entreprise, support) | Les machines virtuelles et conteneurs d'une infrastructure Proxmox |

## Fonction par fonction

| Fonctionnalité | Restic | BorgBackup | Proxmox Backup |
| --- | --- | --- | --- |
| Déduplication | ✅ | ✅ | ✅ |
| Chiffrement | ✅ | ✅ | ✅ |
| Machines virtuelles et conteneurs entiers | ⚠️ | ⚠️ | ✅ |
| Stockage distant (S3, cloud) | ✅ | ⚠️ | ⚠️ |
| Vérification automatique des sauvegardes | ⚠️ | ⚠️ | ✅ |
| Restauration fichier par fichier | ✅ | ✅ | ✅ |

✅ natif · ⚠️ possible, avec des réserves · ❌ absent

## Mon choix par défaut

**Restic** pour tout ce qui est fichiers et conteneurs : simple, chiffre, envoie où on veut. **Proxmox Backup** quand le client tourne sur Proxmox : vérification automatique et restauration de VM en quelques minutes. **Borg** sur les environnements déjà rodés avec. Peu importe l'outil : la sauvegarde est testée en conditions réelles avant la mise en service.
