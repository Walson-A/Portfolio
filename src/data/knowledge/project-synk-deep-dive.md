# SYNK : Architecture et Spécifications Techniques (Deep Dive)

SYNK est un écosystème bilatéral (SaaS + Marketplace) conçu pour révolutionner la mise en relation entre artistes et studios de musique. Ce document constitue la source de vérité technique exhaustive pour le projet.

## 1. Architecture Mobile (Dual-App Marketplace)

L'application est développée avec **React Native** et **Expo**, adoptant une approche "Dual-App" au sein d'un seul binaire.

- **Routage Dynamique** : Utilisation de **Expo Router** avec des groupes (`app/(client)` et `app/(studio)`) pour isoler strictement les expériences utilisateur tout en partageant les services atomiques.
- **Gestion de Rôle** : Un `ProfileContext` gère le basculement entre le mode Artiste et Studio. Le changement de rôle déclenche une réinitialisation de la pile de navigation vers la racine correspondant au nouvel espace.
- **Performance UI** : Utilisation intensive de **Reanimated 3** pour des transitions fluides (60 FPS) et de flous gaussiens (Glassmorphism) optimisés pour éviter les ralentissements sur les versions Android/iOS plus anciennes.

## 2. Système SaaS : Le Moteur de Planning (Algorithmes)

Le cœur SaaS de SYNK gère la disponibilité des studios avec une complexité élevée, notamment pour les sessions nocturnes.

- **Concept de "Logical Day"** : Pour gérer les studios ouverts de nuit (ex: 22h00 - 04h00), SYNK utilise un algorithme de jour logique. Une session commençant à 02h00 du matin est rattachée au planning de la veille si elle s'inscrit dans la plage d'ouverture continue.
- **Génération Dynamique de Slots** : Les créneaux ne sont pas tous stockés en base de données. Le système combine la "Théorie" (planning hebdomadaire récurrent dans `studio_planning`) et la "Réalité" (exceptions, réservations et blocages manuels dans `slots`).
- **Logique de Réservation (Atomicité)** :
    1. Validation du préavis (**Min Booking Notice**) et de la fenêtre maximale (**Max Booking Window**).
    2. Vérification de la durée minimale de session.
    3. Passage en statut `pending` avec un verrou temporel de 10 minutes (TTL) géré via `pending_expires_at` pour éviter les doublons de réservation pendant le paiement.

## 3. Fintech & Flux Monétaires (Stripe Connect)

SYNK utilise **Stripe Connect Express** pour automatiser les paiements et les reversements.

- **Onboarding Embedded** : Intégration de l'onboarding Stripe via des **Account Sessions** sécurisées, permettant aux propriétaires de studios de configurer leurs informations bancaires sans quitter l'application.
- **Flux de Paiement** : Utilisation de `PaymentIntent` avec transfert automatique vers le compte Connect du studio (`transfer_data`).
- **Gestion des Revenus** : Calcul automatique des commissions SYNK et des revenus nets studios directement dans le flux transactionnel.
- **Réconciliation via Webhooks** : Un service de webhook robuste écoute les événements Stripe (`payment_intent.succeeded`, `account.updated`) pour :
    - Confirmer définitivement la réservation.
    - Marquer les créneaux comme `booked`.
    - Activer automatiquement le studio dans la marketplace une fois l'onboarding financier validé.

## 4. Infrastructure Cloud & Temps Réel

- **Base de Données & Auth** : PostgreSQL hébergé sur **Supabase**. Les politiques **RLS (Row Level Security)** assurent que les studios ne peuvent voir que leurs propres réservations et que les artistes ne peuvent pas modifier les créneaux d'autrui.
- **Synchronisation de Profils** : Un trigger et un service dédié synchronisent les données d'authentification Supabase avec la table `profiles` pour enrichir les métadonnées spécifiques au métier (rôle, avatar, bio).
- **Service de Notifications Push** : Architecture basée sur les **Expo Push Tokens**. Triggers automatiques lors de :
    - Réception d'une nouvelle réservation (pour le studio).
    - Confirmation de paiement (pour l'artiste).
    - Validation administrative du studio.

## 5. Moteur de Recherche Géo-Spatial

- **Map Clustering High-Perf** : Utilisation d'un algorithme de clustering côté client pour regrouper les marqueurs de studios sur la carte, garantissant une fluidité de navigation même avec des milliers de points d'intérêt.
- **Filtrage Avancé** : Système de filtrage multicritères (équipements, budget, disponibilité temps réel, type de cabine) combinant des requêtes Supabase optimisées.

## 6. Stack Technique Résumée

| Composant | Technologie |
| :--- | :--- |
| Frontend Mobile | React Native, Expo, TypeScript, Reanimated 3 |
| Backend API | Node.js, Express, TypeScript |
| Base de données | PostgreSQL (Supabase) |
| Fintech | Stripe Connect Express |
| Infrastructure | Docker (VPS), Supabase Storage |
| Communication | Expo Push Notifications, SendGrid |

## 7. Défis Techniques Majeurs Résolus

- **Zonage Horaire & Planning** : Calcul précis des disponibilités au travers de fuseaux horaires différents entre le serveur, le studio et le client.
- **Sync d'État Offline-Early** : Gestion de la persistance locale pour permettre une consultation du planning même en cas de réseau instable.
- **Onboarding Multiphasé** : Workflow complexe de création de studio en 7 étapes avec validation métier stricte à chaque palier.
