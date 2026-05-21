# Audit Technique et Critique du Portfolio (walsondev.com)

**Date d'audit :** Mai 2026
**Standard de comparaison :** Applications web de niveau production / Senior Software Engineering

Cette analyse a été révisée pour fournir un avis froid, objectif et sans complaisance. Le projet est évalué non pas comme un simple "projet étudiant", mais comme une application en production destinée à démontrer une véritable ingénierie logicielle.

---

## 1. Architecture et Base de Code : Ce qui ne va pas

Bien que l'utilisation de la stack moderne (Next.js 15, Tailwind v4, React 19) soit un bon point de départ, l'exécution manque de rigueur sur plusieurs aspects critiques :

### L'Absence Totale de Tests
C'est le drapeau rouge (red flag) le plus évident. Il n'y a **aucun test unitaire, d'intégration ou end-to-end (E2E)** dans le dépôt (ni Jest, ni Vitest, ni Playwright/Cypress).
* **Critique :** Un portfolio de "Software Engineer" qui ne comporte pas de tests envoie un message contradictoire. Comment garantir que la logique de rate-limiting, la génération des embeddings ou l'interface du RAG ne cassent pas lors d'une mise à jour de dépendance ? En l'état, c'est du "code qui marche", pas de l'ingénierie fiable.

### La Gestion du RAG et de l'IA (AtlasBot)
* **Fuite de mémoire potentielle et gestion globale :** L'utilisation de `globalThis.__vectorStore` dans un environnement Serverless (Vercel) pour contourner les cold starts est une bidouille (`src/app/api/atlas-chat/route.ts`). Bien que cela fonctionne à petite échelle, ce n'est pas une architecture scalable ou idiomatique.
* **Typage TypeScript défaillant :** L'API d'AtlasBot désactive sciemment le linter pour utiliser des types `any` (`// eslint-disable-next-line @typescript-eslint/no-explicit-any`). C'est inacceptable dans un projet TypeScript moderne, surtout lorsqu'on manipule des payloads d'API externes (OpenRouter).
* **Gestion du contexte (Token Limit) inexistante :** Le client envoie l'intégralité de l'historique des messages à chaque requête. Si un utilisateur s'amuse à parler longtemps, l'API OpenRouter finira par renvoyer une erreur 400 (dépassement de la limite de tokens du modèle). L'application crashera silencieusement ou affichera une erreur générique, ruinant l'expérience.

---

## 2. Interface Utilisateur (UI), UX et Accessibilité

### Les "Hacks" CSS
* **L'hérésie du `font-size: 90%` :** Dans `src/app/globals.css`, la règle `font-size: 90%; /* Simulates 90% zoom level */` sur le `body` est un aveu de faiblesse en matière de Responsive Design. Plutôt que de gérer correctement les breakpoints (`sm:`, `md:`, `lg:`) et les échelles typographiques de Tailwind, le choix a été de "dézoomer" brutalement tout le site. Cela casse l'accessibilité, ignore les préférences du navigateur de l'utilisateur et rend le site potentiellement illisible sur certains appareils mobiles.

### La Performance Perçue vs Réelle
* L'utilisation massive d'animations Framer Motion non optimisées (ex: les orbes en arrière-plan qui tournent en boucle infinie avec des `blur-[120px]`) consomme énormément de ressources GPU. Sur un mobile d'entrée de gamme ou un PC portable en mode économie d'énergie, cela provoque des saccades (jank) et vide la batterie. Le design "Dark Premium" ne doit pas se faire au détriment de la performance énergétique.

---

## 3. SEO et Infrastructure

### Les Lacunes de Visibilité
* **Le Minimum Syndical :** Le composant `layout.tsx` a des balises metadata de base, mais il manque des éléments cruciaux pour un site en production. Il n'y a pas de `sitemap.xml` dynamique, pas de `robots.txt` clair.
* **Absence de OpenGraph Image :** Un portfolio sert à être partagé (LinkedIn, Twitter). Ne pas avoir d'image `og:image` dédiée (le code indique `// Using professional photo since og-image is missing`) est une erreur de marketing personnel. Quand on envoie le lien, on veut une carte de prévisualisation parfaite (générée via `@vercel/og` par exemple), pas juste un recadrage aléatoire de la photo de profil.

---

## Conclusion et Bilan Froid

**Est-ce que ça remplit bien son objectif ?**
* **Pour un recruteur RH ou un manager non-technique :** Oui, le site "en jette". Le vernis (Tailwind, animations, chatbot IA) est très beau et fait illusion.
* **Pour un Tech Lead ou un ingénieur senior qui inspecte le code :** Le constat est plus sévère. Le code révèle un profil "Front-End / Intégrateur" qui aime les technos brillantes (Next 15, RAG), mais qui manque encore de maturité sur l'ingénierie fondamentale : pas de tests, des hacks CSS pour éviter le vrai responsive, des `any` en TypeScript, et des cas d'usage non gérés (overflow de tokens IA).

### Plan d'Action Radical (Si on veut élever le niveau au standard "Senior/Production") :

1. **Supprimer les Hacks CSS** : Enlever le `font-size: 90%` et implémenter un vrai responsive design typographique fluide (clamp) ou basé sur les classes Tailwind.
2. **Mettre en place une vraie architecture de Tests** : Installer Vitest/Jest pour tester la logique (rate-limiting, cosine similarity) et Playwright pour s'assurer que le Chat et la navigation ne cassent pas.
3. **Sécuriser l'IA (AtlasBot)** :
   - Côté client : Implémenter une fenêtre glissante (sliding window) pour ne garder que les 4-5 derniers messages afin de ne jamais exploser la limite de tokens.
   - Côté code : Virer tous les `any` et typer correctement les requêtes OpenRouter.
4. **Prouver la maîtrise SEO/Performance** : Générer dynamiquement l'image OpenGraph (`/api/og`) et implémenter la génération de sitemap.