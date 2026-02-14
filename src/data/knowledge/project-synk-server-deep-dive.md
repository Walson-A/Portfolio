# SYNK Backend : Architecture API et Automatisation (Deep Dive)

Le backend de SYNK (**Synk-Server**) est une API REST robuste développée en **Node.js** et **TypeScript**. Il sert de chef d'orchestre entre l'application mobile, la base de données Supabase, et les services tiers comme Stripe et Resend.

## 1. Architecture Core & Design Patterns

- **Framework** : Express.js avec une structure modulaire (Routes -> Controllers -> Services).
- **Type Safety** : Utilisation stricte de TypeScript pour garantir la cohérence des interfaces entre le frontend mobile et le backend.
- **Gestion d'Erreurs Centralisée** : Un middleware `errorHandler` global capture les exceptions et renvoie des codes d'erreur métier standardisés, évitant ainsi les plantages silencieux.

## 2. Le Moteur d'Automatisation (Cron Engine)

SYNK s'appuie sur `node-cron` pour gérer le cycle de vie des données sans intervention humaine.

- **Stratégie de "Double Balayage" (Minute-by-Minute)** :
    - **Cleanup des Réservations Fantômes** : Suppression des réservations `pending` de plus de 15 minutes n'ayant pas abouti au paiement.
    - **Libération de Slots** : Remise en disponibilité des créneaux horaires dont le verrou temporel (`pending_expires_at`) a expiré, garantissant que le planning ne reste jamais bloqué indûment.
- **Notifications Prédictives** :
    - **T-24h / T-30m** : Envoi automatisé de notifications push via l'SDK Expo pour réduire le taux de "no-show".
    - **Post-Session** : Déclenchement automatique d'une demande d'avis (Review) 2 heures après la fin réelle de la session.

## 3. Intégration Fintech & Stripe Connect

Le backend gère la complexité des flux financiers multi-utilisateurs.

- **Stripe Connect Express** : Automatisation du KYC (Know Your Customer) et de la gestion des comptes studios.
- **Webhook Security** : Un endpoint dédié (`/api/wh/stp`) traite les événements Stripe en mode "Raw Body" pour vérifier cryptographiquement la signature des requêtes.
- **Payout Management** : Logique de transfert automatique des fonds vers les comptes studios après déduction de la commission plateforme.

## 4. Sécurité et Autorisation

- **Supabase Integration** : Le backend utilise le client `@supabase/supabase-js` pour interagir avec PostgreSQL, tout en respectant les politiques RLS (Row Level Security).
- **Admin layer** : Middleware `isAdmin` qui interroge la table `profiles` pour accorder des droits étendus (modération, validation de studios) aux comptes privilégiés.
- **Validation de Données** : Utilisation de **Multer** pour le stockage sécurisé des médias (covers, galeries) vers le bucket Supabase Storage.

## 5. Déploiement & DevOps (VPS Personnel)

- **Containerisation** : Utilisation de **Docker** avec un `Dockerfile` multi-stage pour minimiser la taille de l'image de production (basée sur Alpine Linux).
- **Environnement** : Configuration optimisée pour un VPS personnel avec gestion des logs via **Winston** et monitoring via **Morgan**.
- **Performance** : Utilisation d'un cache de slots éphémères pour optimiser les requêtes de recherche géospatiale complexes.

## 6. Stack Technique Backend

| Composant | Technologie |
| :--- | :--- |
| Langage | TypeScript / Node.js |
| Framework | Express.js |
| Base de données | PostgreSQL (Supabase) |
| Tâches de fond | Node-Cron |
| Notifications | Expo Server SDK |
| Emails | Resend / React Email |
| Fintech | Stripe SDK |
| DevOps | Docker / VPS |

## 7. Défis Métier Résolus

- **Atomicité des Réservations** : Prévention des réservations en double via un système de verrouillage optimiste en base de données.
- **Reminders Fiables** : Mise en place d'un système de fenêtres de tir temporelles pour garantir que les notifications sont envoyées exactement au bon moment, même en cas de redémarrage du serveur.
- **Réversibilité des Exceptions** : Logique complexe pour restaurer des créneaux spécifiques (open exceptions) sans corrompre le planning récurrent hebdomadaire.
