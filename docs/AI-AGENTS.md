# Agents IA ELPRO TRIBE

Le registre ELPRO TRIBE reprend le modèle d'agents spécialisés popularisé par le projet open source ECC (Everything Claude Code), puis l'adapte à notre architecture. Les instructions de rôle de ce dépôt sont rédigées spécifiquement pour ELPRO TRIBE ; les fichiers de prompts ECC ne sont pas copiés.

## Équipe initiale
- Orchestrateur
- Architecte logiciel
- Frontend
- Backend
- Base de données
- Débogage
- Sécurité
- Tests et qualité
- Recherche
- Créatif
- Automatisation

## Fonctionnement actuel
Le routeur classe la demande, sélectionne un agent principal et des expertises complémentaires. Le backend assemble leurs consignes et transmet une requête à Gemini. Il s'agit d'une orchestration multi-rôles dans un appel de modèle unique, pas encore de onze modèles autonomes travaillant en parallèle.

## Activation Cloudflare
Configurer les secrets suivants dans les paramètres du projet Pages :
- `GEMINI_API_KEY` : clé Google AI Studio.
- `ELPRO_API_TOKEN` : jeton d'accès privé choisi par l'administrateur.

Variable facultative :
- `GEMINI_MODEL` : modèle Gemini ; valeur par défaut `gemini-2.5-flash`.

Ne jamais placer ces valeurs dans les fichiers du dépôt, dans `VITE_*` ou dans le navigateur. La route `POST /api/chat` exige les deux secrets et un en-tête `Authorization: Bearer <ELPRO_API_TOKEN>`. Les conversations ne sont pas encore persistées en D1.
