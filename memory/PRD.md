# PRD — ELKYRIA PROD Website

## Problem statement (original, résumé)
Concevoir un site web complet pour ELKYRIA PROD, agence de communication digitale (Kinshasa). Design imposé : thème sombre (#0A0A0A), bleu logo #0066FF, typographie Poppins, navbar flottante en pilule (référence capture fournie). 5 pages : Accueil (hero vidéo showreel, à propos PDG Samuel Mfumunzimbu, piliers d'expertise, projets à la une, chiffres & témoignages, CTA + footer), À Propos (mission/vision, mot du PDG, méthodologie Brief→Stratégie→Création→Diffusion), Services (5 pôles), Portfolio (filtres dynamiques, grille HD, lecteurs vidéo), Contact & Devis (formulaire services/budget/message, coordonnées WhatsApp/tél/email, FAQ). Icônes SVG, responsive, navbar responsive. Bilingue FR/EN. Formulaire : envoi email Resend + sauvegarde base. Portfolio : projets MOCKED.

## Architecture
- Frontend : React 19 + react-router-dom 7, Tailwind, framer-motion, lenis (smooth scroll), lucide-react, sonner. i18n maison (contexte FR/EN), pages dans `src/pages/`, composants `src/components/`, textes centralisés `src/i18n/translations.js`, assets/constantes `src/data/siteData.js`.
- Backend : FastAPI + MongoDB (motor). `POST /api/quotes` : validation pydantic, sauvegarde `db.quotes`, emails via proxy Resend managé (notification agence + confirmation client, templates HTML inline, gate anti-phishing G2/G3).
- Env : `EMAIL_FROM_NAME="ELKYRIA PROD"`, `OWNER_EMAIL`, `EMAIL_REPLY_TO`, `EMERGENT_EMAIL_KEY` (absente).

## Personas
- Entrepreneur/PMI cherchant branding, site web ou campagne digitale.
- Artiste (musique/gospel) pour clips et production audiovisuelle.
- Organisations/ONG pour couverture événementielle et communication.
- Particuliers (mariages — concept « mariage raconté »).

## Core requirements (statique)
Site vitrine bilingue FR/EN, 5 pages, dark cinematic, Poppins, bleu #0066FF, navbar pilule flottante, responsive, animations framer-motion + lenis, formulaire devis → MongoDB + email, FAQ, liens réseaux sociaux.

## Implémenté (20/08/2026)
- 5 pages complètes avec contenu FR/EN tiré du PPTX (mission, vision, pôles, méthodologie, mariage raconté, mot du PDG composé d'après la promesse client).
- Hero vidéo (placeholder concert Pexels) avec reveal masqué ligne par ligne + parallaxe.
- Marquee éditorial lent, compteurs animés, bento grid piliers, témoignages, bannière CTA, footer complet.
- Portfolio : 9 projets MOCKED, filtres animés (AnimatePresence), 1 lecteur vidéo intégré.
- Contact : formulaire (pills services/budget), coordonnées, FAQ accordion ; `POST /api/quotes` testé (sauvegarde OK, toast succès).
- Mobile : menu hamburger plein écran, layouts responsives (testé 390px).

## Backlog priorisé
- P0 : injecter `EMERGENT_EMAIL_KEY` (provisionnement plateforme) pour activer l'envoi d'emails ; remplacer `OWNER_EMAIL` par l'email réel de l'agence.
- P0 : remplacer les coordonnées placeholders (WhatsApp, email, réseaux sociaux, adresse) par les vraies.
- P1 : vrais projets portfolio (visuels/vidéos clients), vrai showreel hero, vraie photo du PDG.
- P1 : vrais témoignages clients.
- P2 : page détail projet, blog/actualités, SEO (balises OG, sitemap), formulaire multi-étapes.

## Prochaines tâches
1. Récupérer les vraies coordonnées + email de réception des devis auprès du client.
2. Remplacer médias placeholders par les assets réels de l'agence.
3. Activer les emails dès que la clé est disponible (code déjà en place, aucun changement requis).
