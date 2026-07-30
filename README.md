# Questionnaire de prévention BTP

Application mobile Forma Intérim destinée à évaluer les connaissances de prévention avant une mission BTP.

## Fonctionnement

- français, portugais et arabe avec affichage RTL ;
- 25 questions, dont 5 questions de sécurité critiques ;
- scènes réalistes contextualisées pour les questions, optimisées en WebP ;
- interface responsive adaptée aux mobiles, tablettes et ordinateurs ;
- réussite à partir de 18/25, sans erreur sur une question critique ;
- signature du candidat ;
- génération d'un justificatif PDF interne ;
- transmission du justificatif à l'agence par un Worker Cloudflare.

Le justificatif ne remplace ni une formation réglementaire, ni une habilitation, ni l'accueil sécurité de l'entreprise utilisatrice.

## Développement

```bash
npm install
npm run dev
```

Vérifications avant publication :

```bash
npm test
npm run build
```

## Production

L'application est construite avec Vite et déployée sur Vercel. Les fichiers de travail, aperçus et documents locaux sont exclus du déploiement.

URL : [code-securite-btp.vercel.app](https://code-securite-btp.vercel.app)
