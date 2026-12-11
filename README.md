# Het Saida & Zaynab Vriendschapsmuseum

Een Sinterklaascadeau in de vorm van een website. Gewone HTML, CSS en JavaScript: geen installatie, geen build, geen backend.

## Wat staat waar

```
index.html               de kale pagina en de getekende vlinder
data.js                  ALLE teksten, foto's en tijdlijn-items  <- hier pas je dingen aan
css/style.css            vormgeving
js/vlinders.js           fladderen, glans en vlinderregen
js/app.js                bouwt de zalen, lightbox, kaartje en easter eggs
images/                  de verkleinde foto's die online komen
  entree/ zaal1/ tijdlijn/ dubai/ popster/ bioscoop/
originelen/              hier zet je grote foto's neer (gaan niet mee in git)
tools/verklein-fotos.py  maakt van originelen/ kleine WebP's in images/
tools/maak-site.sh       maakt de map site/ om te uploaden
```

## Lokaal bekijken

```bash
python3 -m http.server 8000
```

Open daarna http://localhost:8000. Dubbelklikken op `index.html` werkt ook.

Om de vraag aan de deur opnieuw te zien: open de pagina in een privévenster.

## Foto's toevoegen

1. Zet de foto in de juiste map, bijvoorbeeld `originelen/dubai/strand.jpg`. JPG, PNG, WebP en HEIC (op een Mac) werken.
2. Verklein hem. Het script maakt er WebP van, maximaal 1600px, en haalt de metadata eruit, ook de GPS-locatie.

   ```bash
   python3 tools/verklein-fotos.py
   ```

   Eenmalig nodig: `pip3 install pillow`
3. Voeg in `data.js` een blokje toe bij de juiste zaal:

   ```js
   {
     foto: "images/dubai/strand.webp",
     titel: "Zand in alles",
     jaar: "2024",
     regel: "Materiaal: zee, zon, zand in de tas tot op heden",
     alt: "Saida en Zaynab op het strand",
     vorm: "staand",        // staand, liggend, vierkant of breed
     focus: "50% 30%",      // optioneel: welk stuk in beeld blijft
   },
   ```

Bestaat een bestand nog niet, dan hangt er automatisch een vlinder-placeholder.

**Placeholders die nog op een foto wachten.** Gebruik voor het origineel deze naam, dan hoef je in `data.js` niets te veranderen:

| Origineel | Wat |
| --- | --- |
| `originelen/zaal1/begin.*` | jullie oudste foto samen |
| `originelen/tijdlijn/bruiloft.*` | Saida's trouwdag |
| `originelen/popster/popster-1.*` t/m `popster-4.*` | de AI-cartoons, liefst vierkant |

**Video.** Op een Mac maak je van een iPhone-video een klein MP4-bestand zonder locatie:

```bash
avconvert -s ~/Downloads/VIDEO.MOV -o images/tijdlijn/video.mp4 -p Preset960x540
```

Geef het blokje in `data.js` dan `video: "images/tijdlijn/video.mp4"` en een `foto` als voorbeeldplaatje. Video's werken in de tijdlijn, zaal 1 en Dubai. Voor een film in de bioscoop zet je het bestand in `images/bioscoop/` en voeg je een blokje toe bij `bioscoop.films`.

## Teksten en tijdlijn

Alles staat in `data.js`. Een mijlpaal toevoegen is een blok kopiëren in `tijdlijn.items`; de volgorde in het bestand is de volgorde op de site. Zoek op `CHECK` voor jaartallen en details die nog gecontroleerd moeten worden.

## Privacy: lees dit voor je hem online zet

- De cadeaupagina met de geheime code is **geen echte beveiliging**. In `data.js` staat alleen een vingerafdruk van de code, maar wie de bronbestanden leest of de link van een foto heeft, komt er toch bij. Het houdt alleen nieuwsgierige gasten tegen. Nieuwe code: open de site, typ in de console `museumCode("NIEUWECODE")` en zet de uitkomst bij `slot.code`. Uitzetten: `slot.aan: false`.
- `noindex` en `robots.txt` vragen zoekmachines om weg te blijven. Nette zoekmachines doen dat, maar het is geen slot.
- Houd de GitHub-repository **privé**. In een openbare repo kan iedereen alle foto's zien, ook oude versies.
- Deel de link alleen met Saida en kies een adres dat niet te raden is.

## Online zetten

### Netlify (aangeraden, de repo blijft privé)

```bash
./tools/maak-site.sh
```

Sleep daarna de map `site/` naar https://app.netlify.com/drop. Sleep niet de hele projectmap: dan gaan je originele foto's ook online.

### GitHub Pages

1. Push de code naar GitHub.
2. Ga naar Settings > Pages, kies "Deploy from a branch", branch `main`, map `/ (root)`.
3. Na een paar minuten staat de site op `https://<gebruikersnaam>.github.io/<repo>/`.

Let op: met een gratis GitHub-account werkt Pages alleen met een **openbare** repository. Voor een privé-repo heb je een betaald account nodig, en ook dan is de site zelf openbaar. Een `robots.txt` in een submap wordt door zoekmachines genegeerd; daar doet de `noindex` in de pagina het werk.

## Easter eggs (niet aan Saida laten lezen)

- Een berichtje in de console van DevTools.
- De Konami-code: ↑ ↑ ↓ ↓ ← → ← → B A.
- Op de telefoon: tik 5 keer snel op de vlinder in de footer.
