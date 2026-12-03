# Projekt: Rapfradk-Vidoer — Modulær 9:16 Lyrik- & Edit-Video Motor

Dette repository (`Oy1111/Rapfradk-Vidoer`) bygger vertikale (`1080x1920`, `9:16`) musik- og lyrikvideoer i Remotion med en fast typografi- og timing-kerne og udskiftelige visuelle stilarter i `src/styles/`.

## Mappestruktur
- `public/audio/` — Lydfiler (`.mp3` / `.wav`)
- `public/assets/` — Billeder, udklip, baggrunde og hentede assets
- `public/fonts/` — Skrifttyper (fed condensed sans-serif + accent-/display-fonts)
- `src/core/` — Fast timing-motor, typografi (`KineticText.tsx`), valgfri hook-boks (`HookBox.tsx`), watermark (`Watermark.tsx`) og outro (`OutroCard.tsx`)
- `src/styles/` — Selvstående stil-komponenter + `src/styles/index.ts` registry
- `src/songs/` — Sangfiler i JSON med tidsstempler, tekstlinjer, `highlight`-ord, valgt `style` og `assets`

## Kerne-regler
1. **Bevar `src/core/`:** Lad den faste typografi, tekst-rytme, watermark og signatur-elementer ligge i `src/core/`, så videoerne bevarer en genkendelig kanalidentitet, medmindre brugeren beder om ændringer i kernen.
2. **Altid gennemsigtigt center-watermark (`RAPFRADK`):** Alle videoer og scener skal som standard indeholde et lille, semitransparent watermark midt på skærmen med teksten `"RAPFRADK"`. Det skal være diskret og gennemsigtigt (f.eks. lav opacity omkring `0.12–0.22`, lille størrelse og `pointer-events: none`), så det aldrig forstyrrer læsbarheden af hovedteksten eller selve motivet.
3. **Én stil = én fil i `src/styles/`:** Hver stil ligger i `src/styles/<stil-navn>.tsx` og registreres i `src/styles/index.ts`.
4. **Én sang = én datafil i `src/songs/`:** Hver video styres via `src/songs/<sang-navn>.json` (lyd, tidsstempler, tekst, `highlight`, valgt `style` og motiver/assets).

## Stil-katalog (inspireret af MusikFraFloor-serien)
Når brugeren beder om at genbruge en stil eller opfinde en ny stil, skal du tage udgangspunkt i disse stilarter og variationer:

1. **`noir-double-exposure` (Mørk portræt & double exposure):** Høj-kontrast sort/hvid eller farvetonet kunstnerportræt/udklip kombineret med lag som pengesedler, regn/striber, bygninger eller lysglimt via blend-modes (`screen` / `overlay`) og stor condensed tekst.
2. **`diskette-retro` (Floppy-disk / retro-skabelon):** Klassisk diskette-grafik (fx grøn/sort/lys label med `DANSKTOP` eller lignende), ofte brugt som intro/ramme eller skift over i en anden stil.
3. **`night-window-mood` (Sen nat & oplyst vindue):** Mørke natfacader eller mørke rum med ét eller få varmt oplyste vinduer/lamper, rolig stemning og stram hvid/gul versalskrift.
4. **`shadow-noir-walk` (Skarpe skygger & silhuetter):** Høj kontrast med lange skarpe skygger (fx personer i frakke/hat, biler eller bygninger) mod lys eller mørk baggrund med filmisk zoom/pan.
5. **`comic-street-cutout` (Comic / halftone / street-udklip):** Rå, grafisk plakat- og street-stil med udklippede motiver, halftone/punkt-teksturer, stærk rød/sort/hvid kontrast og markante overskrifter.
6. **`illustrated-room-story` (Illustreret historie & objekter):** Tegnede/stiliserede scener med hverdags- eller symbolske motiver (fx rum, bord, glas, rose, ur, flaske eller stabel), der understøtter teksten bogstaveligt eller metaforisk.
7. **`minimal-car-road` (Minimalistisk vej / bil / sol-motiv):** Enkle, rene kompositioner med bil, landevej, sol/cirkel eller stærk farveblok-kontrast og rolig bevægelse.
8. **`neon-cosmic-overlay` (Neon, stjernehimmel & flydende lag):** Mørk nat-/rum-/neon-æstetik med glødende kanter, flyvende objekter/polaroids/vinduer, pris-/tekst-tags og høj visuel energi.
9. **`tally-stress-minimal` (Tælestreger, noter & stramt fokus):** Enkel, næsten nøgen baggrund med få visuelle markører (som tælestreger, streger, ur eller tekstbokse), så ordene får fuldt fokus.
10. **Ny brugerdefineret stil:** Når brugeren siger *"lav en ny stil"*, opret en ny fil i `src/styles/` der kombinerer en frisk farvepalet, kamerabevægelse og motiv-/effektlag tilpasset sangens tekst.

## Arbejdsgange

### A. Når brugeren vil GENBRUGE en stil
- Opret eller opdatér kun sangens JSON i `src/songs/<sang-navn>.json` og sæt `"style"` til den ønskede stil.
- Lav ikke nye stil-filer, medmindre brugeren beder om det.

### B. Når brugeren beder om en NY stil
- Læs `src/core/types.ts` og en eksisterende stil i `src/styles/`.
- Opret `src/styles/<nyt-navn>.tsx` med tydelig visuel identitet, `interpolate()`/`spring()`-animationer og eksport i `src/styles/index.ts`.
- Sæt `"style": "<nyt-navn>"` i sangens JSON.

### C. Automatisk billedsøgning og download
- Når brugeren beder om et billede eller motiv (fx *"tag et billede af en dansk mønt"*):
  1. Søg efter et egnet billede via tilgængeligt billedsøge-værktøj / MCP.
  2. Gem filen lokalt i `public/assets/<navn>.png` (eller `.jpg`).
  3. Brug `staticFile("assets/<navn>.png")` i komponenten/JSON'en, og hav en ren SVG/CSS fallback hvis filen mangler.

## Tekniske standarder
- Opløsning: `1080x1920` (`9:16`), `30` eller `60` fps.
- Watermark: Altid centreret (`50%` horisontalt og vertikalt), lille, gennemsigtig tekst `"RAPFRADK"`, låst i kerne-laget over baggrund/scener men afbalanceret så hovedteksten altid står skarpt.
- Typografi: Meget fed, smal versalskrift (`fontWeight: 800-900`, tæt `lineHeight`, `letterSpacing` tilpasset condensed udtryk) med kraftig skygge/kontur og tydelig fremhævning af `highlight`-ord.