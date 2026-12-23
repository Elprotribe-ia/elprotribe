# API Cloudflare Pages Functions

Les routes sous `functions/api` sont exécutées côté serveur.

Avant d'activer les routes privées :
- Ajouter une authentification et vérifier la session sur chaque route.
- Appliquer des contrôles d'accès par propriétaire aux projets et fichiers.
- Ajouter validation de schéma, limites de taille, quotas et journalisation.
- Stocker les clés IA dans les Secrets Cloudflare, jamais dans le bundle client.
- Utiliser un stockage objet contrôlé pour les fichiers ; D1 conserve les métadonnées.
- Ne pas exposer de shell système. Le futur terminal devra passer par un service isolé, éphémère, avec quotas, permissions minimales et audit.

La route de santé et le registre d'agents sont publics et ne retournent aucune donnée privée.
