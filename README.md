# Portfolio — Imane Najib

Portfolio professionnel moderne pour **Imane Najib**, étudiante ingénieure en Génie Logiciel et Systèmes d'Information Distribués (ENSET Mohammedia) et développeuse Full Stack, à la recherche d'un stage PFE de 4 à 6 mois à partir de février 2027.

> Interface en anglais, thème sombre par défaut (bascule clair/sombre), entièrement responsive et accessible.

---

## ✨ Aperçu

- **Stack** : React 19, TypeScript, Vite 8, Tailwind CSS 4, Framer Motion, Lucide React, React Icons (logos officiels des technologies).
- **Sections** : Home, About, Skills, Experience, Projects, Education & Certifications, Contact.
- **Fonctionnalités** :
  - navigation fluide entre sections avec lien actif et barre de progression de lecture ;
  - animations d'apparition au scroll et micro-interactions (respect de `prefers-reduced-motion`) ;
  - thème clair/sombre persistant (`localStorage`, clé `imane-portfolio-theme`), sans flash au chargement ;
  - bouton « Back to top » avec anneau de progression ;
  - téléchargement direct du CV PDF ;
  - formulaire de contact validé côté client (nom, email, sujet, message) qui ouvre le client email avec un brouillon pré-rempli ;
  - SEO de base (title, description, Open Graph, Twitter Card, JSON-LD `Person`), `robots.txt`, `site.webmanifest`, favicon ;
  - accessibilité : lien d'évitement, landmarks, labels, `aria-*`, focus visible, contrastes travaillés ; audit axe-core sans violation.

---

## 🚀 Démarrage

Prérequis : **Node.js 20.19+** (ou 22.12+) et npm.

```bash
# 1. Installer les dépendances
npm install

# 2. Lancer le serveur de développement (http://localhost:5173)
npm run dev

# 3. Vérifier les types TypeScript
npm run typecheck

# 4. Générer le build de production (dossier dist/)
npm run build

# 5. Prévisualiser le build de production (http://localhost:4173)
npm run preview
```

> Le build exécute `tsc -b && vite build`. Aucun backend n'est nécessaire : le site est 100 % statique.

---

## 🗂️ Structure du projet

```text
portfolio/
├─ public/
│  ├─ cv/Imane_Najib_CV.pdf     # CV réel téléchargeable (remplaçable)
│  ├─ favicon.svg               # Favicon « IN »
│  ├─ og-image.png              # Image de partage social 1200×630
│  ├─ robots.txt
│  └─ site.webmanifest
├─ scripts/                     # Outils de QA / génération (non inclus dans le build)
│  ├─ functional-check.mjs      # Tests fonctionnels + audit axe-core (Playwright + Chrome)
│  ├─ visual-check.mjs          # Captures d'écran multi-viewports / multi-thèmes
│  ├─ section-shots.mjs         # Captures détaillées par section
│  └─ generate-og.mjs           # Régénère public/og-image.png
├─ src/
│  ├─ components/
│  │  ├─ ui/                    # Logo, Reveal, SectionHeading, SpotlightCard, TechIcon
│  │  ├─ Navbar.tsx             # Navigation desktop/mobile, thème, progression
│  │  ├─ Hero.tsx               # Section d'accueil + CTA + réseaux
│  │  ├─ HeroVisual.tsx         # Fenêtre « profile.json » animée
│  │  ├─ About.tsx
│  │  ├─ Skills.tsx             # 7 catégories de compétences
│  │  ├─ Experience.tsx         # Timeline d'expériences
│  │  ├─ Projects.tsx           # Cartes projets (featured + grille)
│  │  ├─ ProjectVisuals.tsx     # Maquettes illustratives des projets (CSS/JSX)
│  │  ├─ Education.tsx          # Formation + certifications
│  │  ├─ Contact.tsx            # Coordonnées + formulaire validé (mailto)
│  │  ├─ Footer.tsx
│  │  └─ BackToTop.tsx
│  ├─ data/portfolio.ts         # ⭐ TOUT le contenu du site (source unique)
│  ├─ hooks/
│  │  ├─ useTheme.ts            # Gestion + persistance du thème
│  │  └─ useActiveSection.ts    # Suivi de la section active
│  ├─ App.tsx
│  ├─ index.css                 # Design system (tokens, composants, animations)
│  └─ main.tsx
├─ index.html                   # SEO, JSON-LD, script anti-flash du thème
├─ vite.config.ts
└─ package.json
```

---

## ✏️ Personnalisation

Tout le contenu éditorial se trouve dans **`src/data/portfolio.ts`**. Les commentaires `// EDIT` signalent les éléments à compléter.

### 1. Informations générales, réseaux et CV

Dans l'objet `profile` :

- `email`, `phoneDisplay`, `phoneHref`, `linkedin`, `github` : coordonnées et liens (déjà renseignés et vérifiés).
- `cvUrl` / `cvFileName` : chemin et nom du CV téléchargé depuis le bouton **Download CV**.
  Pour mettre à jour le CV, remplacez simplement `public/cv/Imane_Najib_CV.pdf` par le nouveau fichier (en gardant le même nom), ou adaptez `cvUrl` et `cvFileName`.

### 2. Compétences, expériences, projets, formation

- **Skills** : `skillCategories` — 7 catégories demandées (`Programming Languages`, `Frontend Development`, `Backend Development`, `Databases`, `Frameworks & Tools`, `AI & Machine Learning`, `Software Engineering`). Chaque compétence associe un `name` et une clé d'icône (`icon`).
  Les icônes disponibles sont listées dans `src/components/ui/TechIcon.tsx` (logos officiels via Simple Icons / Font Awesome pour les technologies, icônes Lucide pour les concepts).
- **Experience** : `experiences` — entreprise, rôle, période, description, applications livrées (C3M), points clés, stack ou domaines d'expertise.
- **Projects** : `projects` — description, problème résolu, fonctionnalités clés, technologies, lien GitHub.
  - Les liens GitHub des 3 projets sont **vides** (`github: ''`) car aucune URL publique n'était fournie dans le CV. Dès que vous renseignez une URL, le lien **« View on GitHub »** apparaît automatiquement sur la carte concernée.
  - Les visuels des projets (`ProjectVisuals.tsx`) sont des **maquettes illustratives** (HTML/CSS, sans image externe) et non des captures réelles. Vous pouvez les remplacer par vos propres captures si vous le souhaitez.
- **Education / Certifications** : `education` et `certifications`, avec les intitulés exacts du CV.

> **À vérifier avant mise en ligne** — quelques libellés ont été reformulés à partir du contexte du CV, qui ne précisait pas tout :
>
> - **Intitulés de poste** (`role`) : *Software Development Intern* (C3M, SmartProg), *Project Developer — Academic Project* (ENSET), *Web Development Intern* (Ministère). Le CV mentionne les entreprises, dates et réalisations, sans intitulé de poste. Ajustez-les si besoin.
> - **C3M — « Core stack »** : `React`, `Spring Boot`, `MySQL` proviennent des dépôts locaux liés à C3M (`ACP_FrontEnd`, `supplier-management`) et non du CV. Pour masquer ce bloc, supprimez les champs `stackLabel` et `stack` de l'expérience `c3m`.
> - **ENSET Mohammedia — `credential`** : « Engineering Program » est un libellé éditorial (le CV indique le parcours « Génie Logiciel et Systèmes d'Information Distribués » sans préciser le diplôme).
> - Les textes de présentation (Hero, About, « Problem solved », badges) sont des reformulations professionnelles des informations du CV, sans expérience, compétence ni certification inventée.

### 3. Formulaire de contact

Le formulaire est **statique** (pas de backend, aucune donnée stockée) :

1. validation côté client des 4 champs (messages d'erreur accessibles, focus sur le premier champ invalide) ;
2. construction d'un lien `mailto:najibimane093@gmail.com?subject=…&body=…` ;
3. ouverture du client email par défaut avec le brouillon pré-rempli ;
4. affichage d'un panneau de confirmation avec un lien de secours vers le brouillon.

Pour brancher un vrai envoi (Formspree, Resend, EmailJS, API personnelle…), remplacez la fonction `handleSubmit` dans `src/components/Contact.tsx` par votre appel réseau, puis adaptez l'état de succès. La validation et les états d'erreur sont déjà en place.

### 4. Design system (couleurs, typographies)

- Les tokens de thème sont définis en haut de `src/index.css` (`:root` pour le thème sombre, `[data-theme="light"]` pour le thème clair) et exposés à Tailwind via `@theme inline`.
- Accents : violet `#8B5CF6` → bleu `#3B82F6` → cyan `#22D3EE` ; fonds `#050816` (sombre) et `#F6F7FC` (clair).
- Polices variables auto-hébergées via Fontsource : **Space Grotesk** (titres), **Inter** (texte), **JetBrains Mono** (labels).
- Pour changer le thème par défaut, modifiez le script d'initialisation dans `index.html` et `getInitialTheme` dans `src/hooks/useTheme.ts`.

### 5. Image de partage social (Open Graph)

`public/og-image.png` (1200×630) est générée par :

```bash
npm run og
# ou : node scripts/generate-og.mjs
```

Le script (`scripts/generate-og.mjs`) utilise Chrome installé localement (`C:/Program Files/Google/Chrome/Application/chrome.exe` par défaut, surchargeable avec la variable d'environnement `CHROME_PATH`) et les polices Fontsource du projet.

Après déploiement, remplacez dans `index.html` les chemins relatifs `og:image` / `twitter:image` (`/og-image.png`) par leur **URL absolue** (`https://votre-domaine.com/og-image.png`) pour une compatibilité maximale avec les réseaux sociaux.

---

## 🎨 Direction artistique

- **Editorial tech / aurora glass** : fonds navy profond, halos violet/bleu/cyan, grille fine, cartes en verre à bordures fines et léger halo qui suit le curseur.
- Typographie éditoriale : Space Grotesk pour les grands titres, Inter pour la lecture, JetBrains Mono pour les labels techniques.
- Composants réutilisables : `SectionHeading`, `SpotlightCard`, `Reveal`, `TechIcon`, `Logo`.
- Animations mesurées (Framer Motion) : apparitions douces, flottement des badges du Hero, transitions de thème, menu mobile animé ; tout est désactivé ou raccourci si `prefers-reduced-motion` est activé.

---

## ♿ Accessibilité & performance

- Structure sémantique : `<header>`, `<nav aria-label="Primary">`, `<main id="main-content">`, `<section aria-labelledby>`, `<footer>`.
- Lien d'évitement « Skip to main content » (premier élément focusable) qui déplace réellement le focus sur `<main>`.
- Navigation mobile : `aria-expanded`, `aria-controls`, fermeture par `Échap` / clic sur le fond, verrouillage du scroll, restitution du scroll.
- Formulaire : labels associés, `aria-required`, `aria-invalid`, `aria-describedby`, erreurs en `role="alert"`, confirmation en `role="status"`.
- Images décoratives masquées (`aria-hidden`), liens externes avec `rel="noopener noreferrer"` et mention « opens in a new tab ».
- `prefers-reduced-motion` respecté (animations et défilement fluide désactivés).
- Polices auto-hébergées, aucune image lourde (les visuels sont en CSS/JSX), code découpé par Vite.

---

## ✅ Vérifications automatisées (optionnelles)

Des scripts de contrôle sont fournis dans `scripts/`. Ils utilisent `playwright-core` avec **Google Chrome installé localement** (chemin `C:/Program Files/Google/Chrome/Application/chrome.exe`) et supposent que le site tourne sur `http://127.0.0.1:5173/`.

```bash
# Terminal 1
npm run dev

# Terminal 2 — 138 contrôles : contenu, navigation, menu mobile, thème, CV,
# back-to-top, formulaire, 320/390/1440 px, reduced motion + audit axe-core
npm run qa

# Captures d'écran (desktop sombre/clair, tablette, mobile) dans le dossier temporaire
npm run qa:shots
```

- Pour tester le **build de production** : lancez `npm run preview` puis `BASE_URL=http://127.0.0.1:4173/ npm run qa` (PowerShell : `$env:BASE_URL='http://127.0.0.1:4173/'; npm run qa`).
- Les captures sont écrites dans `C:/Users/<utilisateur>/AppData/Local/Temp/opencode/portfolio-shots/` (aucun fichier de test n'est ajouté au build).
- `scripts/section-shots.mjs` permet des captures ciblées, par exemple :
  `node scripts/section-shots.mjs d1440 1440 900 dark "#about,#skills,#projects"`.

> `axe-core` est une dépendance de développement uniquement, utilisée par le script de QA.

---

## 🌍 Déploiement

Le site est un site statique (une seule page, navigation par ancres) : aucun rewrite SPA n'est nécessaire.

1. `npm run build` → dossier `dist/`.
2. Déployez `dist/` sur votre hébergeur (Vercel, Netlify, Cloudflare Pages, GitHub Pages, serveur Nginx/Apache…).

**À noter :**

- Les liens `/cv/Imane_Najib_CV.pdf` et `/og-image.png` sont **absolus à la racine du domaine**. Pour un déploiement dans un sous-chemin (ex. `https://user.github.io/portfolio/`), définissez `base` dans `vite.config.ts` et préfixez `cvUrl` dans `src/data/portfolio.ts` ainsi que les balises `og:image` / `twitter:image` dans `index.html`.
- Ajoutez éventuellement un `sitemap.xml` et l'URL de votre domaine dans `public/robots.txt`.
- Pensez à mettre à jour l'URL canonique / `og:url` si vous ajoutez ces balises.

---

## 📄 Sources des informations

- CV PDF fourni par Imane Najib (`cv_versionFr-1.pdf`, version française) — contenu repris et reformulé en anglais.
- Profil GitHub : `https://github.com/imane-najib` (vérifié).
- Profil LinkedIn : `https://www.linkedin.com/in/imane-najib-bb15b22a0/`.
- Dépôts locaux liés à C3M pour la stack React / Spring Boot / MySQL.

Aucune expérience, compétence, technologie ou certification n'a été inventée.
