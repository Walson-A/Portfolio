# Atlas : Intelligence Ambiante & Architecture Hybride (Deep Dive)

Atlas représente une évolution majeure dans la conception d'assistants vocaux personnels, passant d'un pipeline séquentiel classique à une architecture hybride temps réel basée sur le streaming audio natif et une mémoire cognitive distribuée.

## 1. Architecture Système (Le Hub d'Orchestration)

Atlas repose sur un triptyque technologique optimisé pour la latence et la pertinence :

- **Orchestration (Python)** : Gère le cycle de vie de la session, la détection de mot-clé local (**Porcupine**) et la coordination des flux WebSockets vers Gemini Live.
- **Moteur de Mémoire (Rust)** : Un service indépendant haute performance gérant le stockage vectoriel et le graphe de connaissances.
- **Intelligence Multimodale (Gemini Live)** : Utilisation du modèle `gemini-2.5-flash-native-audio` pour une compréhension directe du signal sonore sans passage par une transcription intermédiaire (réduction radicale de la latence).

## 2. Cognition & Mémoire (Le Moteur Rust)

Le cœur de l'intelligence d'Atlas réside dans sa capacité à retenir et lier des informations de manière persistante via son engine en Rust.

### Système de Mémoire à Trois Niveaux :
1.  **Mémoire Sémantique (Vectorielle)** : Stockage de faits isolés encodés en vecteurs de 384 dimensions. La recherche utilise la **similitude cosinus** pour retrouver des souvenirs par contexte plutôt que par mots-clés exacts.
2.  **Graphe de Connaissances (Relationnel)** : Permet à Atlas de comprendre les structures complexes (ex: "Walson" *développe* "Atlas"). Utilise **SQLite FTS5 (Trigram)** pour des recherches textuelles ultra-rapides.
3.  **Mémoire Épisodique (Sessionnaire)** : À la fin de chaque conversation, un résumé sémantique est généré par **Llama 3.3 70B** et stocké pour offrir une continuité narrative lors des sessions futures.

## 3. Protocole MCP & Orchestration d'Outils

Atlas adopte le **Model Context Protocol (MCP)** pour uniformiser la communication entre son cerveau (le LLM) et ses membres (les outils).

- **Abstraction JSON-RPC** : Toutes les capacités (mémoire, domotique, système) sont exposées via des interfaces JSON-RPC standardisées.
- **Function Tooling** : Atlas peut, en temps réel :
    - Piloter **Home Assistant** (scènes, lumières, couleurs).
    - Effectuer des recherches web via **Tavily**.
    - Contrôler le PC (lancement d'apps, volume, monitoring système).
    - Gérer sa propre mémoire (stockage, recherche, suppression sélective).

## 4. Pipeline Audio & "Barge-in" Naturel

L'expérience utilisateur est fluidifiée par un traitement audio asynchrone :

- **Hotword local** : Détection instantanée sans envoi de données dans le cloud.
- **Native Audio Streaming** : Le flux audio PCM est streamé directement vers Gemini. Atlas peut entendre l'utilisateur même pendant qu'il parle (**Barge-in**), permettant des interruptions naturelles identiques à une conversation humaine.
- **Feedback Immédiat** : Système de SFX et overlay visuel géré par des threads dédiés pour garantir qu'aucune latence LLM ne bloque l'UI.

## 5. Stack Technique Résumée

| Composant | Technologie | Rôle |
| :--- | :--- | :--- |
| **Logic Layer** | Python 3.11 | Orchestration, Audio IO, WS Client |
| **Cognitive Engine** | Rust | Mémoire Vectorielle, Graphe SQL, MCP Server |
| **LLM (Audio Native)** | Gemini 2.5 Flash | Raisonnement, STT/TTS Unifié |
| **Memory Summary** | Llama 3.3 70B | Compression épisodique (OpenRouter) |
| **Domotique** | REST API | Intégration Home Assistant |
| **Search Engine** | Tavily API | Recherche web temps réel |

## 6. Défis Techniques Majeurs Résolus

- **Désynchronisation Audio** : Gestion des buffers et du sample rate (16kHz in / 24kHz out) pour maintenir la cohérence du flux WebSockets.
- **Réconciliation de Mémoire** : Fusionner des faits sémantiques avec des relations de graphe pour éviter les doublons tout en enrichissant le contexte.
- **Interruption Contextuelle** : Annulation propre des threads de lecture audio lors d'un signal "stop" ou d'une interruption utilisateur détectée par le VAD de Gemini.
