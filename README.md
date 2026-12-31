# 🚂 Bezzati Express — Happy New Year Diya

Ek 3D scroll-journey New Year wish site: 2025 se 2026 tak train ka safar,
har station pe ek roast wish, last stop pe senti moment + fireworks. 🎆

## Content kaise edit kare

- **Station wishes**: `js/script.js` me sabse upar `WISHES` array hai — naam,
  emoji, text wahi se badlo. Station add/remove karo, baaki sab auto adjust.
- **Photos**: `images/` folder — `diya.jpg` (polaroid), `diya-smile.jpg`,
  `diya-dance.jpg`, `diya-field.jpg` (gallery). Replace karke commit kar do.
- **Last message / ticket**: `index.html` me directly text hai.

## Run locally

Koi build nahi hai — bas `index.html` browser me kholo, ya:

```bash
npx serve .
```

## Deploy (GitHub + Vercel)

```bash
# 1. GitHub (gh CLI: https://cli.github.com, ek baar `gh auth login`)
gh repo create new-year-wish --public --source=. --push

# 2. Vercel
npm i -g vercel
vercel login
vercel --prod
```

Ya bina CLI ke: [vercel.com/new](https://vercel.com/new) pe jao → GitHub repo
import karo → framework "Other" → Deploy. Static site hai, kuch configure
nahi karna.

---
Made with 50% pyaar, 50% bezzati.
