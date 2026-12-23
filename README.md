# ELPRO TRIBE

Plateforme d'assistance IA multi-agents, indépendante d'ELPRO AI STUDIO.

## Architecture initiale

- **Interface** : React + TypeScript + Vite.
- **Orchestration** : registre d'agents spécialisés et routeur de tâches (couche métier).
- **Fournisseurs IA** : adaptateurs isolés ; aucune clé API dans le navigateur.
- **Projets** : espace de travail et gestion des fichiers, prévus pour une API sécurisée.
- **Terminal** : interface prévue, mais aucune commande système n'est exécutée côté client.
- **Déploiement** : build statique compatible Cloudflare Pages.

## Démarrage

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Sécurité et état des fonctionnalités

Cette première base met en place l'interface et les contrats d'architecture. Les appels aux modèles, l'authentification, la persistance, les opérations de fichiers et l'exécution isolée nécessitent un backend sécurisé et une configuration de secrets. Ils ne sont pas simulés comme s'ils étaient déjà opérationnels.

## Variables sensibles

Ne jamais placer de clé API dans `VITE_*` ou dans le code livré au navigateur. Les secrets devront être configurés côté serveur (Cloudflare Workers/Secrets).
