# Volan — site de prezentare (`volan.arkheon.tech`)

Site static (Astro) pentru aplicația Volan: pagină de prezentare + paginile legale obligatorii
(Termeni, Confidențialitate/GDPR, Cookies, Livrare și Retur, Ștergerea contului, Contact).

Tema (culori, tipografie, spațieri) este preluată din sistemul de design al aplicației
(`../shared/design-tokens/tokens.json`), așa că site-ul arată ca aplicația, cu temă luminoasă și
întunecată.

## Dezvoltare

```bash
cd web
npm install
npm run dev      # http://localhost:4321
npm run build    # generează site-ul static în dist/
npm run preview  # servește dist/ local
npm run check    # verificare tipuri/șabloane (astro check)
```

## Structură

```
src/
  data/site.ts          # SURSA UNICĂ pentru datele firmei (CUI, reg. com., adresă, contact)
  styles/global.css     # tokenii de design → variabile CSS (light/dark)
  layouts/              # Base.astro (cap SEO/temă), Legal.astro (pagini legale)
  components/            # Nav, Footer, Hero(componente), PhoneMockup, Icon, Logo, ...
  pages/                # index + paginile legale + contact + 404
public/                 # favicon, logo, og-cover, robots.txt, manifest
```

### Cum actualizezi datele firmei

Toate identificatorii (denumire, CUI, nr. reg. com., sediu, e-mail, telefon) sunt într-un singur
loc: **`src/data/site.ts`**. Modifici acolo și se propagă în footer, în paginile legale și în pagina
de Contact.

### De completat înainte de lansarea comercială

În `src/pages/termeni.astro` există două marcaje vizibile:

- `[nr. înregistrare ASF/RAF — de completat]` — numărul de înregistrare ca intermediar în asigurări
  (după autorizarea/înregistrarea la ASF). **Nu vinde RCA înainte de a-l obține.**
- `[denumire distribuitor — de completat]` — distribuitorul autorizat prin care se livrează rovinieta.

> Paginile legale sunt redactate temeinic, dar **nu** înlocuiesc avizul unui jurist. Recomand o
> revizuire juridică înainte de lansare.

## Publicare la `volan.arkheon.tech`

Site-ul e 100% static (`dist/`), deci poate fi găzduit gratuit oriunde. Recomandat: **Azure Static
Web Apps** (se potrivește cu creditul tău Azure + GitHub Student Pack).

### Varianta A — Azure Static Web Apps (recomandat)

1. În Azure Portal → **Create resource** → **Static Web App** (plan **Free**).
2. Sursă: GitHub → repo-ul tău; **App location** `web`, **Output location** `dist`,
   build preset **Custom** cu `npm run build`. (Azure generează un workflow GitHub Actions.)
3. După deploy, în resursa SWA → **Custom domains** → adaugă `volan.arkheon.tech`.
4. La furnizorul DNS al `arkheon.tech`, adaugă înregistrarea cerută de Azure:
   - de regulă un **CNAME** `volan` → `<numele>.azurestaticapps.net`
   - (sau înregistrarea de validare TXT afișată de Azure).
5. Certificatul HTTPS este emis automat de Azure.

### Varianta B — Cloudflare Pages / Netlify

- Build command: `npm run build` · Output dir: `dist` · Root: `web`.
- Adaugi domeniul `volan.arkheon.tech` și un **CNAME** `volan` → ținta platformei.

### Varianta C — GitHub Pages

- `npm run build`, publici `dist/` (de ex. cu `actions/deploy-pages`); **CNAME** `volan` → `<user>.github.io`.

## Note

- **Fără tracking terț** (nu folosim Google Analytics/Fonts de la terți; fontul Inter e găzduit local
  prin `@fontsource-variable/inter`). De aceea nu e nevoie de banner de cookie-uri non-esențiale.
- `npm audit` raportează vulnerabilități în unelte de **build/dev** (Astro `define:vars`, esbuild dev
  server, `@astrojs/check`). Acestea **nu** afectează fișierele statice publicate din `dist/`. Poți
  rula `npm audit fix --force` ulterior, dar re-testează `npm run build` după.
