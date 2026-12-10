# Sito personale — Guido Martelli

Sito statico costruito con [Astro](https://astro.build) e pubblicato gratis su GitHub Pages.
Tutti i testi stanno in `src/content/`: per aggiornare il sito non serve toccare il codice.

## Dove sono i contenuti

| Cosa | File |
| --- | --- |
| Nome, frase sotto il nome, riquadro (città, studi, lingue), email, LinkedIn, testi di Contact, footer | `src/content/profile.json` |
| Storia "About" (titolo, paragrafi, Outside work) | `src/content/about.md` |
| Formazione | `src/content/education.json` |
| Esperienze | `src/content/experience.json` |
| Progetti (uno per file) | `src/content/projects/*.md` |
| Articoli (uno per file) | `src/content/articles/*.md` |
| CV scaricabile | `public/files/cv.pdf` |
| Immagini dei progetti | `public/images/projects/<progetto>/` |
| PDF dei progetti | `public/files/projects/` |

Nel testo dell'About, `**parole**` diventano **grassetto**.

## Operazioni comuni

**Aggiungere un progetto**
1. Copia `templates/project.md` in `src/content/projects/` e rinominalo, per esempio `dcf-model.md`.
2. Compila i campi. `category` può essere `personal`, `hackathon` o `university`: il filtro compare da solo.
3. Se hai screenshot, mettili in `public/images/projects/<nome>/` e scrivi i percorsi in `gallery`.
   Se il repository è privato, togli `github` e usa `pdf` o `demo`.

**Pubblicare un articolo**
1. Apri `src/content/articles/china-vs-us-valuation-multiples.md` (o copia `templates/article.md`).
2. Scrivi il testo sotto le righe `---`.
3. Cambia `status: coming-soon` in `status: published`. La scheda diventa cliccabile e nasce la pagina `/articles/<nome-file>/`.

**Sostituire il CV**: sovrascrivi `public/files/cv.pdf` con il nuovo file, stesso nome.

**Nascondere un progetto senza cancellarlo**: aggiungi `draft: true`.

Se un campo obbligatorio manca o è scritto male, la compilazione si ferma e dice quale file correggere:
il sito online resta quello di prima finché l'errore non è risolto.

## Modificare dal browser (senza installare niente)

1. Su GitHub apri il file, clicca la matita ✏️, modifica, poi **Commit changes**.
2. In un paio di minuti il sito si aggiorna da solo (scheda **Actions** per vedere l'avanzamento).

## Lavorare sul computer

Serve [Node.js](https://nodejs.org) 20 o più recente.

```bash
npm install        # la prima volta
npm run dev        # anteprima su http://localhost:4321 che si aggiorna mentre modifichi
npm run build      # controllo finale: crea il sito in dist/
```

Poi `git add`, `git commit` e `git push`: la pubblicazione parte da sola.

## Pubblicazione

- Il file `.github/workflows/deploy.yml` compila e pubblica il sito a ogni push sul ramo `main`.
- Su GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions** (una volta sola).
- Indirizzo: `https://<utente>.github.io/` se il repository si chiama `<utente>.github.io`,
  altrimenti `https://<utente>.github.io/<nome-repository>/`. Il sito si adatta da solo a entrambi.

## Struttura del codice

```
src/
  content/            contenuti (quelli da modificare)
  content.config.ts   regole dei campi di progetti e articoli
  components/         header, footer, scheda progetto, sezioni della home
  layouts/            struttura comune delle pagine
  pages/              home e pagina del singolo articolo
  scripts/site.ts     lightbox, filtri, indicatore del menu, animazioni desktop
  styles/global.css   stile; le animazioni sono solo per desktop con mouse
templates/            modelli per nuovi progetti e articoli
public/               file serviti così come sono (CV, immagini, favicon)
```
