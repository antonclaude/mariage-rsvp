# 💒 Anton & Maya — Site de mariage

Site d'invitation de mariage en Next.js 14 + Tailwind CSS + TypeScript + Supabase.
Design inspiré de einvite.fr, 100 % responsive, bilingue FR/EN.

---

## Stack

| Technologie | Rôle |
|---|---|
| **Next.js 14** (App Router) | Framework React |
| **Tailwind CSS** | Styles utilitaires |
| **TypeScript** | Typage statique |
| **Supabase** | Base de données RSVP |
| **Framer Motion** | Animation loading screen |
| **Google Fonts** | Playfair Display · Caveat · DM Mono |

---

## 1. Installation locale

```bash
# Cloner / ouvrir le répertoire
cd mariage-rsvp

# Installer les dépendances
npm install

# Copier le fichier d'environnement
cp .env.local.example .env.local
# → Remplissez les variables Supabase (voir étape 2)

# Lancer en développement
npm run dev
# → http://localhost:3000
```

---

## 2. Configurer Supabase

### 2.1 Créer un projet

1. Rendez-vous sur [supabase.com](https://supabase.com) et créez un compte
2. Cliquez **New project** → donnez-lui un nom (ex: `mariage-rsvp`)
3. Choisissez la région **Europe West** (Paris)

### 2.2 Créer la table

1. Dans votre projet Supabase → **SQL Editor**
2. Copiez-collez le contenu de [`supabase_schema.sql`](./supabase_schema.sql)
3. Cliquez **Run**

### 2.3 Récupérer les clés API

1. **Settings → API**
2. Copiez :
   - `URL` → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon / public` → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `service_role` → `SUPABASE_SERVICE_ROLE_KEY`

### 2.4 Remplir `.env.local`

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_ROLE_KEY=eyJ...
```

---

## 3. Déployer sur Vercel

```bash
# Installer Vercel CLI (optionnel)
npm i -g vercel

# Déployer
vercel
```

**Ou via l'interface Vercel :**

1. Poussez le repo sur GitHub
2. [vercel.com](https://vercel.com) → **Import Git Repository**
3. Dans **Environment Variables**, ajoutez les 3 variables Supabase
4. Cliquez **Deploy** ✅

---

## 4. Personnalisation

### Changer les textes / prénoms

Tout le contenu est centralisé dans [`lib/translations.ts`](./lib/translations.ts).

### Changer le contact WhatsApp

Dans [`components/sections/ContactSection.tsx`](./components/sections/ContactSection.tsx),
remplacez le lien `https://wa.me/` par `https://wa.me/33612345678`.

### Ajouter de vraies photos

Placez vos photos dans `public/` et remplacez les `PolaroidFrame` dans les sections
correspondantes par des `<Image>` Next.js :

```tsx
import Image from 'next/image'

// Remplacez <PolaroidFrame ... /> par :
<div className="polaroid" style={{ transform: 'rotate(-4deg)' }}>
  <Image src="/votre-photo.jpg" width={260} height={300} alt="..." />
  <p className="font-caveat text-center mt-2">Votre légende</p>
</div>
```

### Changer le lieu (Google Maps)

Dans [`components/sections/VenueSection.tsx`](./components/sections/VenueSection.tsx),
modifiez le `href` du bouton avec vos coordonnées GPS ou adresse.

---

## 5. Consulter les réponses RSVP

Dans Supabase → **Table Editor** → `rsvp_responses`
Ou via la vue de synthèse : `rsvp_summary` (SQL Editor → `SELECT * FROM rsvp_summary`)

---

## Structure du projet

```
mariage-rsvp/
├── app/
│   ├── layout.tsx          # Polices + metadata + providers
│   ├── page.tsx            # Page principale
│   ├── globals.css         # Styles globaux + animations
│   └── api/rsvp/route.ts  # API RSVP → Supabase
├── components/
│   ├── LoadingScreen.tsx   # Animation intro
│   ├── LanguageToggle.tsx  # Bouton FR | EN
│   ├── ui/                 # Composants réutilisables
│   │   ├── FadeIn.tsx
│   │   ├── PolaroidFrame.tsx
│   │   ├── HeartSVG.tsx
│   │   └── SparkleIcon.tsx
│   └── sections/           # Sections de la page
│       ├── HeroSection.tsx
│       ├── DateSection.tsx
│       ├── ScheduleSection.tsx
│       ├── VenueSection.tsx
│       ├── DressCodeSection.tsx
│       ├── GiftsSection.tsx
│       ├── RSVPSection.tsx
│       ├── ContactSection.tsx
│       ├── ClosingSection.tsx
│       └── MemoriesSection.tsx
├── context/
│   └── LanguageContext.tsx # Contexte bilingue FR/EN
├── lib/
│   ├── translations.ts     # Tout le texte FR + EN
│   └── supabase.ts         # Client Supabase
├── .env.local.example
├── supabase_schema.sql
└── README.md
```

---

Fait avec ❤️ pour Anton & Maya — 01·08·2026
