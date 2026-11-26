# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Comandi

```bash
npm run dev      # Vite dev server con HMR
npm run build    # Build di produzione in dist/
npm run preview  # Serve la build per verifica locale
npm run lint     # ESLint su tutto il progetto
```

Non sono configurati test. Deploy su Vercel (presente `.vercel` in `.gitignore`).

## Stack

- **React 19** + **Vite 7** (JSX, niente TypeScript)
- **react-router-dom v7** (BrowserRouter)
- **Tailwind CSS 3** + PostCSS/Autoprefixer
- **GSAP** + **ScrollTrigger** per le animazioni allo scroll
- **lucide-react** per le icone
- ESLint flat config con `eslint-plugin-react-hooks` e `eslint-plugin-react-refresh`. Regola personalizzata: `no-unused-vars` ignora identificatori che iniziano con maiuscola o `_` (utile per gli import di componenti/asset).

## Architettura

Sito statico SPA in italiano per l'agriturismo Agape. Niente backend, niente CMS: tutti i contenuti sono hard-coded nei componenti/pagine, le immagini sono importate come asset Vite.

### Routing e layout globale

[src/App.jsx](src/App.jsx) è l'unico punto di ingresso del routing e monta il layout persistente in questo ordine: `NoiseOverlay` (SVG fullscreen), `ScrollToTop`, `PromoBar`, `Navbar`, `<Routes>`, `Footer`. Le rotte sono in italiano: `/`, `/appartamenti`, `/appartamenti/:slug`, `/contatti`, `/territorio`, `/galleria`, `/local-guide`. I plugin GSAP vengono registrati una sola volta qui (`gsap.registerPlugin(ScrollTrigger)`).

### Pages vs Components

- [src/pages/](src/pages/) — un componente per rotta. Le pagine compongono i componenti riutilizzabili e gestiscono il refresh di ScrollTrigger al mount (vedi `HomePage.jsx`: timer + listener `load` + cleanup di `ScrollTrigger.getAll()`).
- [src/components/](src/components/) — sezioni riutilizzabili (`Hero`, `Philosophy`, `Values`, `Apartments`, `Experiences`, `ApartmentDetail`, `Lightbox`, `Navbar`, `Footer`, `PromoBar`, `ScrollToTop`).

`HomePage` è una semplice composizione delle sezioni; le pagine "secondarie" (es. `LocalGuidePage`, `TerritorioPage`, `GalleryPage`, `ApartmentDetailPage`) contengono la maggior parte dei contenuti inline.

### Dati appartamenti

[src/data/apartments.js](src/data/apartments.js) esporta `APARTMENTS`, l'unica fonte di verità per gli appartamenti. Ogni appartamento ha: `id` (slug usato in `/appartamenti/:slug`), `name`, `type`, `pax`, `guests`, `bathrooms`, `desc`, `plus[]`, `amenities[{icon, label}]`, `images[{url, category}]`. Il campo `icon` è una **stringa** che corrisponde al nome di un'icona `lucide-react` — la mappatura avviene nei componenti che renderizzano le amenities. Le immagini sono importate staticamente da `src/assets/webp*/` (Vite le risolve in URL hashati al build).

### Pattern animazioni GSAP

Il pattern usato in tutto il progetto:

```jsx
useEffect(() => {
  const ctx = gsap.context(() => {
    gsap.from(ref.current, {
      scrollTrigger: { trigger: ref.current, start: 'top 88%', once: true },
      // ...
    })
  }, ref)
  return () => ctx.revert()
}, [deps])
```

`gsap.context` + `ctx.revert()` nel cleanup è obbligatorio per evitare leak di ScrollTrigger fra cambi di route. Se aggiungi una pagina nuova con animazioni allo scroll, ricorda anche il pattern di `HomePage` per forzare `ScrollTrigger.refresh()` dopo il mount (necessario quando le immagini caricano dopo il primo render e alterano l'altezza del documento).

### Stile e tema

Tailwind è esteso in [tailwind.config.js](tailwind.config.js) con la palette del brand:

- `corteccia` `#1A2B1C` — testi/foreground principali
- `panna` `#F3F5F0` — sfondo principale
- `salvia` `#DDE4D6` — accent chiaro
- `oliva` `#2D5A3D` — accent primario
- `argilla` `#7A9E7C` — accent secondario

Font families: `font-sans` = Plus Jakarta Sans (default body), `font-heading` = Outfit, `font-display` = Cormorant Garamond (per il corsivo decorativo). I font sono caricati via Google Fonts in [src/index.css](src/index.css), che definisce anche utility globali (`.font-display-italic`, `.noise-overlay`, `.magnetic-btn`, `.img-hover-container`, `.section-num`, `.no-scrollbar`) e lo stile della scrollbar. Breakpoint extra `xs: 480px`.

## Note operative

- I contenuti utente sono **in italiano** — mantieni questa lingua per testi visibili, label, alt e copy.
- Le directory `src/assets/webp`, `webp2`, `webp3`, `webp4` contengono asset di appartamenti/sezioni differenti: prima di aggiungere nuove immagini agli appartamenti, importarle in `src/data/apartments.js` (non referenziarle come stringhe, devono passare per Vite).
- Una directory aggiuntiva `~/Downloads/agape-immagini` è disponibile come working dir esterna per immagini sorgente.
