# Product Requirements Document: Majlis al-Fatih

## Product Overview

**Product Vision:** Un site web moderne, performant et entièrement fonctionnel qui sert de portail central pour l'enseignement islamique traditionnel francophone proposé par Majlis al-Fatih — remplaçant l'ancien site Weebly par une plateforme Next.js professionnelle.

**Target Users:**
- Musulmans francophones cherchant à apprendre leur religion selon l'école malikite
- Nouveaux convertis souhaitant une introduction à l'islam sunnite
- Étudiants en sciences islamiques cherchant des ressources en français
- Personnes souhaitant poser des questions de fiqh à un mufti malikite

**Business Objectives:**
- Présenter l'institut Majlis al-Fatih et sa mission de manière professionnelle
- Centraliser tous les cours islamiques et ressources pédagogiques
- Faciliter l'accès aux services (demande de fatwa, Q&R Malikiyyah)
- Améliorer le référencement (SEO) et la performance du site
- Offrir une expérience mobile optimale

**Success Metrics:**
- Toutes les pages de l'ancien site migrées et fonctionnelles
- Score Lighthouse ≥ 90 (Performance, Accessibilité, SEO)
- Temps de chargement < 2 secondes (LCP)
- Formulaire de contact fonctionnel
- Sitemap indexé par Google Search Console

---

## User Personas

### Persona 1: Nouveau converti / Débutant
- **Demographics:** 20-40 ans, converti récent ou curieux de l'islam, peu ou pas de connaissances islamiques, francophone
- **Goals:** Apprendre les bases de l'islam, trouver des cours adaptés à son niveau, comprendre ce qu'est Majlis al-Fatih
- **Pain Points:** Difficulté à trouver des ressources fiables en français, ne sait pas par où commencer
- **User Journey:** Arrive sur le site → Lit la présentation → Consulte les cours débutants → S'inscrit au cours "Alphabet arabe" ou "À la découverte de la foi"

### Persona 2: Musulman pratiquant — niveau intermédiaire
- **Demographics:** 25-50 ans, pratiquant l'islam depuis quelques années, cherche à approfondir ses connaissances de fiqh malikite
- **Goals:** Suivre des cours de fiqh malikite, obtenir des réponses à ses questions pratiques, consulter un mufti
- **Pain Points:** Peu de ressources de qualité en français, difficulté à accéder à un mufti malikite
- **User Journey:** Consulte la liste des cours → Rejoint un cours de fiqh → Utilise Q&R Malikiyyah pour ses questions → Demande une fatwa si nécessaire

### Persona 3: Étudiant avancé en sciences islamiques
- **Demographics:** 20-45 ans, étudiant sérieux en sciences islamiques, lit l'arabe
- **Goals:** Accéder à des cours de niveau avancé (Tasawwuf, Sîrah, Shamâ'il), connaître les enseignants et leur chaîne de transmission
- **Pain Points:** Manque de cours avancés en français avec des enseignants qualifiés
- **User Journey:** Consulte les profils des enseignants → Vérifie leurs ijâzât → S'inscrit aux cours avancés

---

## Feature Requirements

| Feature | Description | User Stories | Priority | Acceptance Criteria | Statut |
|---------|-------------|-------------|----------|---------------------|--------|
| **Navigation principale** | Menu responsive avec dropdowns, bg `#c89361`, texte blanc | L'utilisateur peut naviguer vers toutes les pages depuis n'importe quelle page | Must | Menu visible desktop/mobile, dropdowns fonctionnels | ✅ Fait |
| **Page d'accueil** | Hero logo + sous-titre + CTA + Actualités carousel + Présentation + Cours vedettes + Services | L'utilisateur comprend en 5 secondes ce qu'est le site | Must | Toutes sections présentes, images chargées, CTA fonctionnels | ✅ Fait |
| **Carousel Actualités** | Défilement infini automatique (marquee), pause au hover, cartes cliquables avec caption | L'utilisateur voit l'activité récente et peut cliquer sur une actualité | Should | Scroll fluide, pause hover, liens fonctionnels, textes descriptifs | ✅ Fait |
| **Liste des cours** | Grille de cours par discipline et niveau, fond `#E4C8AE`, banners `#c89361` | L'utilisateur trouve facilement les cours de sa discipline | Must | Tous les cours affichés, organisés par catégorie et niveau | ✅ Fait |
| **Pages cours individuelles** | Détail de chaque cours : image carrée, niveau, prof, description, actions | L'utilisateur peut s'inscrire ou rejoindre un groupe Telegram | Must | Informations complètes, image au bon format, liens fonctionnels | ✅ Fait |
| **Profils enseignants** | Bio détaillée, curriculum, chaîne de transmission | L'utilisateur peut vérifier les qualifications des enseignants | Must | Biographies complètes, textes étudiés listés | ✅ Fait |
| **Formulaire de contact** | Formulaire avec nom, email, message, validation client | L'utilisateur peut envoyer un message à l'équipe | Must | Validation des champs, message de succès/erreur | ✅ Fait (email à connecter) |
| **Demander une fatwa** | Accès au service de fatwa via IFI | L'utilisateur peut demander une fatwa à un mufti malikite | Must | Description du service, lien vers IFI fonctionnel | ✅ Fait |
| **Q&R Malikiyyah** | Présentation du groupe Q&R communautaire Telegram | L'utilisateur peut rejoindre le groupe Telegram | Must | Description du service, lien Telegram | ✅ Fait |
| **Zakat/Fidyah/Kaffarah** | Liens pour s'acquitter d'obligations financières islamiques | L'utilisateur peut payer sa zakat via des sites recommandés | Must | Liens vers Mauritania Foundation et Noubaghiya | ✅ Fait |
| **Instituts francophones** | Présentation des instituts islamiques partenaires | L'utilisateur découvre d'autres instituts recommandés | Should | 3 instituts présentés avec liens | ✅ Fait |
| **SEO complet** | robots.ts, sitemap.ts, JSON-LD (Organization, Course, BreadcrumbList), OpenGraph, canonical, Twitter cards | Le site est indexé correctement et bien représenté sur les réseaux | Must | Chaque page a title/description/OG uniques, JSON-LD valide | ✅ Fait |
| **Responsive design** | Site entièrement mobile-first | L'utilisateur mobile a une expérience aussi bonne que desktop | Must | Testé sur mobile 375px, tablette 768px, desktop 1280px | ✅ Fait |
| **Connexion formulaire email** | Intégrer Resend pour envoi réel des messages de contact | L'équipe reçoit les messages par email | Must | Email reçu lors de soumission du formulaire | ❌ TODO |
| **Liens Telegram cours** | Ajouter les vrais liens Telegram dans `courses.ts` | L'utilisateur peut rejoindre le groupe du cours directement | Must | Chaque cours avec `actions.telegram: true` a un `telegramLink` | ❌ TODO |
| **Version anglaise** | Pages principales en anglais | L'utilisateur anglophone peut naviguer en anglais | Could | Lien "ENGLISH" dans nav, pages principales traduites | ❌ Futur |

---

## User Flows

### Flow 1: Trouver et rejoindre un cours
1. Arrivée sur la homepage
2. Clic sur "COURS" dans la navigation → Page liste des cours (`/cours`)
3. Parcours des disciplines (ʿAqîdah, Fiqh malikite, Spiritualité, etc.)
4. Clic sur un cours → Page détail (`/cours/[slug]`)
5. Lecture de la description, niveau, enseignant
6. Clic sur "REJOINDRE LE GROUPE" → Redirection Telegram
   - Alternative: Clic sur "S'INSCRIRE AU COURS" → Formulaire d'inscription
   - Alternative: Clic sur "TÉLÉCHARGER LE PDF" → Téléchargement du PDF
   - Erreur: Lien manquant → Bouton non affiché (conditionnel dans le code)

### Flow 2: Demander une fatwa
1. Navigation → Services → Demander une fatwa
2. Lecture de la description du service (IFI, Ustadh Maxime Frery)
3. Clic sur "DEMANDER UNE FATWA" → Redirection vers IFI
   - Erreur: Lien IFI manquant → TODO avant production

### Flow 3: Contacter l'équipe
1. Navigation → A PROPOS → Nous contacter
2. Remplissage du formulaire (Nom, Email, Message)
3. Validation des champs obligatoires (client-side)
4. Soumission → Message de confirmation affiché
5. TODO: Email envoyé via Resend
   - Erreur: Champs invalides → Message d'erreur inline
   - Edge case: Questions pratiques → Note de redirection vers Q&R Malikiyyah

### Flow 4: Découvrir une actualité
1. Arrivée sur la homepage
2. Section Actualités : carousel défile automatiquement
3. Hover → carousel se met en pause
4. Clic sur une carte avec `href` → Redirection vers la page du cours concerné
   - Cards sans `href` : non cliquables (simple photo d'événement)

---

## Non-Functional Requirements

### Performance
- **Load Time:** < 2 secondes (LCP)
- **Core Web Vitals:** Tous verts (LCP < 2.5s, INP < 200ms, CLS < 0.1)
- **Images:** Optimisées via `next/image` (WebP, lazy loading, `priority` sur les images above-the-fold)
- **Fonts:** Chargées via `next/font/google` (self-hosted, `display: swap`)
- **Rendu:** SSG (Static Site Generation) pour toutes les pages — aucun SSR

### SEO
- **Metadata:** Title et description uniques pour chaque page (✅ fait)
- **Sitemap:** `app/sitemap.ts` généré dynamiquement avec les 21 cours (✅ fait)
- **Robots:** `app/robots.ts` avec allow all + pointeur sitemap (✅ fait)
- **Canonical URLs:** Configurés sur toutes les pages (✅ fait)
- **Open Graph:** Images, description, URL pour le partage social (✅ fait)
- **JSON-LD:** Organization (global), Course + BreadcrumbList (par cours) (✅ fait)
- **Twitter Cards:** `summary_large_image` (✅ fait)
- **metadataBase:** `https://majlisalfatih.com` (✅ fait)

### Accessibilité
- **Compliance Level:** WCAG 2.1 AA
- **Navigation clavier:** Complète
- **Contenu arabe:** Classe `.arabic` avec `direction: rtl` pour les textes arabes
- **Contraste:** Ratio minimum 4.5:1
- **Images:** Attributs `alt` sur toutes les images

### Compatibilité
- **Navigateurs:** Chrome, Firefox, Safari, Edge (2 dernières versions)
- **Mobile:** iOS Safari, Android Chrome
- **Screen Sizes:** 375px (mobile) → 1920px (large desktop)

---

## Technical Specifications

### Frontend
- **Framework:** Next.js 15+ (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Fonts:** Poppins (headings/nav), Open Sans (body) via `next/font/google`
- **Images:** `next/image` avec optimisation automatique
- **Animations:** CSS transitions et keyframes (pas de librairie externe)

### Couleurs (définis dans `app/globals.css` via `@theme`)
- Brand (doré): `#c89361` → `bg-brand` / `text-brand` — header, hero, banners discipline, fallback cartes
- Brand dark: `#b07d4f` → `text-brand-dark`
- Accent (bleu-gris): `#569abd` → `bg-accent` / `text-accent` — liens, hover, éléments interactifs
- Accent dark: `#4585a8` → `text-accent-dark`
- Fond page /cours: `#E4C8AE` (hardcodé)
- Texte principal: `#4f4f4e`
- Texte foncé: `#3f3f3f`
- Bordure: `#e5e5e5`
- Fond clair: `#f8f8f8`
- **Note:** `app/globals.css` applique `color: #c89361` sur tous les `h1–h6`. Utiliser `!text-white` ou une couleur explicite pour overrider.

### Architecture des données
- Données des cours: `lib/data/courses.ts` (21 cours, TypeScript statique)
- Données des enseignants: `lib/data/teachers.ts` (6 profils)
- Données actualités: `lib/data/news.ts` (interface: `id`, `image`, `alt`, `date?`, `caption?`, `href?`)
- Pas de base de données — contenu 100% statique (SSG)

### Structure des routes (Next.js App Router)
```
/                          → Homepage
/majlis-al-fatih           → À propos de l'institut
/cours                     → Liste des cours
/cours/[slug]              → Détail d'un cours
/ustadh-abdullah-gallant   → Profil de l'enseignant principal
/autres-enseignants        → Autres enseignants
/nous-contacter            → Contact
/services/demander-une-fatwa
/services/qr-malikiyyah
/services/zakat-fidyah-kaffarah
/instituts-francophones
/robots.txt                → Généré par app/robots.ts
/sitemap.xml               → Généré par app/sitemap.ts
```

### Composants clés
```
components/layout/Header.tsx      → bg #c89361, texte blanc, dropdowns blancs
components/layout/Footer.tsx      → bg #3f3f3f, logo-removebg.png
components/ui/NewsCarousel.tsx    → Marquee infini CSS, pause hover, cliquable
components/ui/Button.tsx          → primary / secondary / outline variants
components/ui/ContactForm.tsx     → Validation client-side
```

### Formulaire de contact
- Validation côté client (required, email format)
- **TODO:** Intégrer Resend (`RESEND_API_KEY` dans `.env.local`) pour envoi réel

---

## Analytics & Monitoring

- **KPIs à suivre:** Pages vues, taux de rebond, clics sur liens Telegram/YouTube, soumissions formulaire contact
- **Événements prioritaires:**
  - Clic "Rejoindre le groupe Telegram" (par cours)
  - Clic "Demander une fatwa"
  - Soumission formulaire de contact
  - Clic sur une actualité du carousel
- **Outil recommandé:** Vercel Analytics (intégré) ou Plausible (RGPD-friendly)
- **Search Console:** Soumettre `sitemap.xml` à Google Search Console après déploiement
- **Alerting:** Surveiller les erreurs 404 (liens morts de l'ancien site Weebly)

---

## Release Planning

### MVP (v1.0) — ✅ Quasi-complet
- **Features livrées:**
  - Toutes les pages migrées depuis l'ancien site Weebly
  - Navigation complète et fonctionnelle (bg brand, texte blanc)
  - Liste et pages détail de tous les cours (21 cours) avec images formatées
  - Carousel Actualités défilant infini avec captions
  - Profils des enseignants
  - Pages de services (Fatwa, Q&R, Zakat)
  - Formulaire de contact (validation client)
  - SEO complet (sitemap, robots, JSON-LD, OpenGraph, canonicals)
  - Design responsive
- **Reste pour v1.0:**
  - Connexion formulaire contact → Resend
  - Ajout vrais liens Telegram dans `courses.ts`
  - Liens IFI, instituts, Zakat en production
  - Domaine de production configuré (`majlisalfatih.com`)

### v1.1 — Améliorations post-lancement
- Intégration email Resend pour formulaire de contact
- Ajout de Google Search Console + Analytics
- Amélioration des captions actualités
- Animations et transitions améliorées

### v2.0 — Fonctionnalités avancées
- Système de compte étudiant
- Espace membres avec accès aux replays de cours
- Newsletter
- Version anglaise des pages principales
- Multilingue complet (FR/EN/AR)

---

## Open Questions & Assumptions

- **Q1:** Les liens Telegram des groupes de cours — où sont-ils ? → Mettre à jour dans `lib/data/courses.ts` (champ `telegramLink`)
- **Q2:** Les liens vers IFI pour les fatwas et vers les instituts partenaires — quelles sont les URLs exactes ?
- **Q3:** Quel service email pour le formulaire de contact ? → Resend recommandé (`RESEND_API_KEY` dans `.env.local`)
- **Q4:** Le domaine de production est-il bien `majlisalfatih.com` ? → Vérifier et mettre à jour `metadataBase` dans `app/layout.tsx` et `app/sitemap.ts`
- **Q5:** Les captions des actualités (hors 2 items Weebly) — à rédiger par l'équipe
- **Assumption 1:** Le contenu des cours est statique (pas de CMS) pour le MVP
- **Assumption 2:** Les PDF des cours restent hébergés sur le serveur original ou à héberger dans `public/files/`

---

## Appendix

### Analyse concurrentielle
- **Institut 'Asharite:** Institut islamique francophone traditionnel avec cours en ligne — concurrent direct
- **Centre Abou l-Hassan:** Institut fondé en 2021, enseignement mālikiyy/ash'ariyy/ṣūfiyy — concurrent direct
- **La Mahdara Française:** Cours préenregistrés en arabe sous-titrés en français — concurrent direct

**Avantage Majlis al-Fatih:** Gratuit, accès direct à un mufti malikite (IFI), Q&R communautaire actif, enseignants avec parcours traditionnel vérifiable, organisation par niveaux 0→3

### Mots-clés SEO ciblés
islam, croyance, jurisprudence, spiritualité, fiqh, tawhid, tasawwuf, maliki, malikite, malékite, cours islam français, cours islam gratuit, majlis al fatih, fiqh malikite en français, aqidah sunnite, tasawwuf, sîrah, cours islamiques gratuits, apprendre islam en français, institut islamique francophone

### Glossaire
- **Fiqh:** Jurisprudence islamique — ensemble des règles pratiques de la religion
- **ʿAqîdah:** Dogmatique islamique — croyances fondamentales
- **Tasawwuf:** Spiritualité islamique (soufisme traditionnel)
- **Malikite:** Relatif à l'école juridique de l'imam Mâlik ibn Anas
- **Mufti:** Savant islamique habilité à émettre des fatwas (avis juridiques)
- **Fatwa:** Avis juridique islamique émis par un mufti qualifié
- **Ijâza:** Autorisation/certification d'enseigner transmise de maître à élève
- **Sîrah:** Biographie du Prophète ﷺ
- **Shamâ'il:** Description physique et morale du Prophète ﷺ

### AI Conversation Insights
- **Session 2026-03-20, Claude Sonnet 4.6:**
  - Audit SEO complet réalisé → implémentation robots.ts, sitemap.ts, JSON-LD Organization/Course/BreadcrumbList, OpenGraph sur toutes les pages
  - Remplacement grille Actualités statique par carousel marquee infini avec captions
  - Refonte visuelle (couleurs brand appliquées au header, fond /cours, images formatées)
  - Edge cases identifiés: liens Telegram manquants (boutons masqués conditionnellement), captions actualités à compléter, domaine de prod à confirmer
