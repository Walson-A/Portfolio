# Projet: SYNK (synk)

## Description Courte
Écosystème Fullstack : Application mobile & Infrastructure SaaS pour studios.

## Description Détaillée
SYNK est une plateforme bilatérale connectant artistes et studios de musique. L'écosystème intègre une application mobile 'Dual-Experience' (Artiste/Studio) et un backend robuste automatisé. Le mode studio fonctionne comme un véritable outil SaaS pour piloter le planning, les revenus et les réservations en temps réel. L'infrastructure assure une gestion fluide des paiements et une automatisation complète des tâches administratives via un moteur de cron dédié.

## Rôle
Lead Fullstack Developer

## Stack Technique
React Native, Expo, Node.js, Express, TypeScript, Supabase, Stripe Connect, Docker, node-cron, Resend, Google Maps SDK

## Détails Techniques
1. **Architecture Dual-App** : Gestion des interfaces Artiste et Studio via des groupes de routes Expo au sein d'un seul binaire.
2. **Moteur d'Automatisation (Cron)** : Système backend gérant le nettoyage des réservations fantômes, la libération des slots expirés et l'envoi de rappels push prédictifs.
3. **Fintech & Stripe Connect** : Onboarding financier intégré et gestion des flux de reversements automatisés avec vérification de signature via webhooks.
4. **Moteur de Recherche Maps** : Carte interactive haute performance avec clustering pour une navigation fluide sur des centaines de marqueurs.
5. **Infrastructure Docker** : Déploiement containerisé sur VPS personnel avec pipeline multi-stage pour une performance optimale.

## Statut
Terminé (2025-12) - Durée: 3 mois

## Contributeurs
- Walson Argan René (https://github.com/Walson-A)

## GitHub
https://github.com/Walson-A
## Lien
https://synk-app.com