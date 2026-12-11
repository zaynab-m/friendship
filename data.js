/*
  HET SAIDA & ZAYNAB VRIENDSCHAPSMUSEUM: alle teksten en foto's
  ----------------------------------------------------------
  Dit is het enige bestand dat je hoeft aan te passen.

  Een foto ziet er zo uit:
    {
      foto: "images/zaal1/katten.webp",   // pad naar het bestand
      titel: "Twee katten in het wild",
      jaar: "± 2014",                     // mag elke tekst zijn, "" = niet tonen
      regel: "Materiaal: ...",            // het grapje op het bordje
      alt: "Wat er op de foto te zien is",
      vorm: "staand",                     // staand, liggend, vierkant of breed
      focus: "50% 30%"                    // optioneel: welk stuk in beeld blijft
    }

  Bestaat het bestand (nog) niet, dan hangt er vanzelf een vlinder-placeholder.

  Zoek op "CHECK" voor de plekken waar ik een jaartal of detail niet zeker wist.
*/
window.MUSEUM = {
  naam: "Het Saida & Zaynab Vriendschapsmuseum",

  // De cadeaupagina: eerst raden voor wie het is, dan de code van de Sint.
  // Zet aan op false om hem over te slaan. Dit is GEEN echte beveiliging, zie README.
  slot: {
    aan: true,
    tabTitel: "Niet openen! 🎁",        // wat er in het tabblad staat tot de code klopt
    stempel: "Niet openen",
    titel: "Wacht! Dit cadeau mag nog niet open.",
    stappen: [
      "Lees dit hardop voor zodat iedereen het hoort.",
      "Raad samen voor wie dit cadeau is. Iedereen mag een gok doen.",
      "Goed geraden? Dan fluistert de Sint je de geheime code toe. Zonder code blijft dit cadeau dicht.",
    ],
    hintKnop: "Help, geef ons een hint",
    hints: [
      "Deze persoon heeft meer kwastjes dan een schilder, maar heeft nog nooit een muur geverfd.",
      "Als deze persoon door een deur loopt, komt haar haar meestal twee seconden later binnen.",
      "Deze persoon heeft een dubbele baan: overdag aan het werk, 's avonds 'even' studeren tot middernacht.",
    ],
    geenHints: "Meer hints zijn er niet. Jullie kunnen dit!",
    label: "Geheime code van de Sint",
    knop: "Open het cadeau",
    fout: "Die code klopt niet. Niet valsspelen, eerst raden!",
    // De code zelf staat hier niet, alleen een vingerafdruk ervan. Een nieuwe code?
    // Open de site, typ in de console museumCode("NIEUWECODE") en plak de uitkomst hier.
    code: "1cs8ulg",
  },

  kaartje: {
    aanhef: "Lieve Saida,",
    titel: "Sint heeft een museum geopend… speciaal voor jou.",
    regels: [
      ["Toegang voor", "Saida (en niemand anders)"],
      ["Geldig tot", "altijd, altijd"],
      ["Prijs", "15 jaar vriendschap, al betaald"],
    ],
    strook: "Toegang 1 beste vriendin",
    knop: "Scheur je kaartje af",
  },

  entree: {
    tekst:
      "Zeven zalen over twee meisjes die negen waren, of misschien tien en nooit meer uitgepraat raakten. Aanraken mag. Huilen ook, maar denk aan je mascara.",
    topstuk: {
      foto: "images/entree/topstuk.webp",
      titel: "Saida & Zaynab",
      jaar: "Het topstuk van de collectie",
      regel: "Materiaal: 15 jaar vriendschap, 1 bos krullen (Saida), oneindig veel make-up",
      alt: "Saida en Zaynab leunen tegen elkaar op een terras, in een rode en een groene jurk",
      vorm: "staand",
    },
    plattegrond: "Plattegrond",
  },

  zaal1: {
    titel: "Waar het begon",
    kort: "De kindertijd",
    tekst:
      "Vroeg werk. De kunstenaars experimenteren hier nog volop met oogpotlood, houding en wat je allemaal met haar kunt doen.",
    fotos: [
      {
        foto: "images/zaal1/begin.webp", // placeholder: zet hier jullie oudste foto samen
        titel: "Het allereerste begin",
        jaar: "± 2011",
        regel: "Materiaal: twee meisjes, dromen die niemand kon zien",
        alt: "Saida en Zaynab toen ze negen of tien jaar oud waren",
        vorm: "liggend",
      },
      {
        foto: "images/zaal1/katten.webp",
        titel: "Twee katten in het wild",
        jaar: "Uit de snorharenperiode", // CHECK: jaartal
        regel: "Materiaal: oogpotlood, rode lippenstift, nul schaamte",
        alt: "Saida en Zaynab met getekende snorharen, klauwend naar de camera",
        vorm: "liggend",
        focus: "50% 100%",
      },
      {
        foto: "images/zaal1/zwart-wit.webp",
        titel: "Studie in zwart-wit met de krullen van Saida",
        jaar: "Uit de snorharenperiode", // CHECK: jaartal
        regel: "Materiaal: hetzelfde oogpotlood, nu met een heel serieus filter",
        alt: "Zwart-witfoto van Saida en Zaynab met snorharen, Saida houdt haar krullen omhoog",
        vorm: "liggend",
      },
      {
        foto: "images/zaal1/groepsfoto.webp",
        titel: "Groepsportret met bril, neus en ogen",
        jaar: "Uit de stickerjaren", // CHECK: jaartal
        regel: "Materiaal: één telefoon, vier vriendinnen, te veel stickers",
        alt: "Selfie van vier vriendinnen met stickers van een bril, een neus en ogen",
        vorm: "breed",
      },
    ],
  },

  // Voeg een mijlpaal toe door een blok { ... } te kopiëren. De volgorde hier is de volgorde op de site.
  // fotos mag leeg blijven: fotos: []
  tijdlijn: {
    titel: "Vijftien jaar in vogelvlucht",
    kort: "De tijdlijn",
    tekst: "Nou ja, in vlindervlucht.",
    items: [
      {
        jaar: "Daarvoor",
        titel: "Van ver",
        tekst: "We komen allebei uit Afghanistan. Saida uit Oeliatoe, een plek waar zelfs Google Maps eerst even voor moet gaan zitten.", // CHECK: spelling Oeliatoe
        fotos: [],
      },
      {
        jaar: "± 2011", // CHECK
        titel: "De ontmoeting",
        tekst: "We waren negen. Of tien. De historici zijn er nog steeds niet uit, de vriendschap wel.",
        fotos: [],
      },
      {
        jaar: "3 augustus 2021",
        titel: "Uitzicht in Kroatië", // CHECK: plaats en datum komen uit de gegevens van de video
        tekst: "Twee vriendinnen, één berg en precies genoeg wind voor een dramatisch haarmoment.",
        fotos: [
          {
            video: "images/tijdlijn/kroatie.mp4",
            foto: "images/tijdlijn/kroatie.webp",
            titel: "Haar in de wind",
            jaar: "3 augustus 2021",
            regel: "Materiaal: zonsondergang, rotsen, 5 seconden video",
            alt: "Saida en Zaynab zitten op een bergrand en kijken naar de zonsondergang",
            vorm: "breed",
          },
        ],
      },
      {
        jaar: "Zomer in Turkije", // CHECK: jaartal en of al deze foto's van die reis zijn
        titel: "Jurkjes, watervallen en maïs",
        tekst: "Overdag bij de waterval, 's avonds onder duizend lampjes. En altijd tijd om even bij te werken in het gras.",
        fotos: [
          {
            foto: "images/tijdlijn/waterval.webp",
            titel: "Stippen en bloemen bij de waterval",
            jaar: "Turkije",
            regel: "Materiaal: twee jurken, twee flesjes water, heel veel waterval",
            alt: "Saida en Zaynab voor een waterval, in een stippenjurk en een blauwe bloemenjurk",
            vorm: "staand",
          },
          {
            foto: "images/tijdlijn/haven-mais.webp",
            titel: "Portret met maïskolven",
            jaar: "Turkije, bij nacht",
            regel: "Materiaal: gegrilde maïs, vastgehouden als een handtas",
            alt: "Saida en Zaynab met gegrilde maïskolven voor een verlichte haven",
            vorm: "staand",
            focus: "50% 70%",
          },
          {
            foto: "images/tijdlijn/lichtjes.webp",
            titel: "Onder duizend lampjes",
            jaar: "Turkije, bij nacht",
            regel: "Materiaal: lampjes, water en een meneer die door het beeld liep",
            alt: "Saida en Zaynab op een brug onder een gordijn van lichtjes",
            vorm: "staand",
          },
          {
            foto: "images/tijdlijn/grasveld.webp",
            titel: "Het atelier in de openlucht",
            jaar: "Turkije",
            regel: "Materiaal: gras, spiegeltje, kwast, gouden licht",
            alt: "Saida en Zaynab op de rug gezien in het gras, een van hen werkt haar make-up bij",
            vorm: "staand",
            focus: "50% 75%",
          },
        ],
      },
      {
        jaar: "Tussendoor, altijd",
        titel: "De gewone dagen",
        tekst: "Een rondje fietsen, een kop koffie, een spiegel die we niet voorbij kunnen lopen.",
        fotos: [
          {
            foto: "images/tijdlijn/fietstocht.webp",
            titel: "Pauze op de fiets",
            jaar: "Een zonnige dag",
            regel: "Materiaal: 1 fiets, 2 vriendinnen, weinig gefietst",
            alt: "Selfie van Saida en Zaynab in het park, Zaynab leunt op het stuur van een fiets",
            vorm: "liggend",
          },
          {
            foto: "images/tijdlijn/ronde-spiegel.webp",
            titel: "Dubbel zelfportret in ronde spiegel",
            jaar: "",
            regel: "Materiaal: twee telefoons, want één hoek is geen hoek",
            alt: "Saida en Zaynab maken allebei een foto in een grote ronde spiegel",
            vorm: "staand",
            focus: "50% 45%",
          },
          {
            foto: "images/tijdlijn/spiegel-geel.webp",
            titel: "Overleg op het toilet",
            jaar: "",
            regel: "Materiaal: geel linnen, groen hoesje, vergadering van drie kwartier",
            alt: "Spiegelselfie van Saida in het geel en Zaynab in het groen",
            vorm: "staand",
            focus: "50% 70%",
          },
        ],
      },
      {
        jaar: "Ergens tussen twee commits", // CHECK
        titel: "Allebei engineer",
        tekst: "Andere meisjes ruilden nagellak. Wij ook, maar daarna ruilden we code.",
        fotos: [],
      },
      {
        jaar: "2025",
        titel: "Saida trouwt",
        tekst: "De bruid straalde. De beste vriendin huilde als een kind. Beide make-ups hebben het bijna overleefd.",
        fotos: [
          {
            foto: "images/tijdlijn/bruiloft.webp", // placeholder: voeg een trouwfoto toe, of maak fotos: []
            titel: "De bruid",
            jaar: "2025",
            regel: "Materiaal: liefde, kant, waterproof mascara",
            alt: "Saida op haar trouwdag",
            vorm: "liggend",
          },
        ],
      },
      {
        jaar: "2026", // CHECK
        titel: "Een nieuwe deur",
        tekst: "Een eigen huis, waar elke kamer meteen kleur krijgt. De logeerkamer is vast voor mij.",
        fotos: [],
      },
      {
        jaar: "Nu",
        titel: "Jij, hier, in dit museum",
        tekst: "Je staat zelf in de tijdlijn. Zwaai even.",
        fotos: [],
      },
    ],
  },

  dubai: {
    titel: "Dubai",
    kort: "Onze favoriete plek",
    tekst: "Hier waren we op ons gelukkigst. Hier deden we dua's en soms kwamen ze zo snel uit dat we er stil van werden.",
    fotos: [
      {
        foto: "images/dubai/turquoise-water.webp",
        titel: "Twee dames aan turquoise water",
        jaar: "Dubai, overdag", // CHECK: jaartal
        regel: "Materiaal: zon, zijde, twee flesjes water",
        alt: "Selfie van Saida en Zaynab bij het turquoise water met de skyline van Dubai",
        vorm: "liggend",
      },
      {
        foto: "images/dubai/slappe-lach.webp",
        titel: "De slappe lach",
        jaar: "Souk Al Bahar",
        regel: "Niet geposeerd. Oké, de eerste dertig wel.",
        alt: "Saida en Zaynab lachen naar elkaar voor Souk Al Bahar",
        vorm: "staand",
        focus: "50% 45%",
      },
      {
        foto: "images/dubai/souk-al-bahar.webp",
        titel: "Nacht in paars en groen",
        jaar: "Souk Al Bahar",
        regel: "Materiaal: chiffon, gouden lampjes, twee tassen met een eigen agenda",
        alt: "Saida in het paars en Zaynab in het groen voor de verlichte Souk Al Bahar",
        vorm: "staand",
        focus: "50% 70%",
      },
      {
        foto: "images/dubai/skyline-bewogen.webp",
        titel: "Dansende skyline",
        jaar: "Dubai, bij nacht",
        regel: "Bewogen foto, onbewogen vriendschap",
        alt: "Saida en Zaynab aan het water, met de lichten van de skyline als bewogen strepen",
        vorm: "staand",
        focus: "50% 85%",
      },
      {
        foto: "images/dubai/roos-en-parfum.webp",
        titel: "Dame met roos, dame met parfum",
        jaar: "Dubai, in de mall",
        regel: "Materiaal: 1 rode roos, 1 tas parfum, 0 spijt",
        alt: "Spiegelfoto in een mall: Zaynab met een rode roos, Saida met een tas parfum",
        vorm: "staand",
        focus: "50% 85%",
      },
    ],
    slot: "Inshallah, snel weer samen.",
  },

  // Zet je AI-cartoons in images/popster/ met deze bestandsnamen, dan verschijnen ze vanzelf.
  // kleur (nacht, roze, goud of turkoois) is de hoes zolang er nog geen afbeelding is.
  popster: {
    titel: "De Popster-vleugel",
    kort: "Onze albumhoezen",
    tekst: "In een ander universum verkopen wij stadions uit. In dit universum ook, maar dan in ons hoofd.",
    // Echte muziek, via de officiële video's op YouTube.
    // youtube = het stukje na "watch?v=" in de link van de video.
    muziekTitel: "Zet de plaat maar op",
    muziek: [
      { titel: "Narein", artiest: "TUL8TE", youtube: "wfIAhprUwcA" },
      { titel: "Hattan", artiest: "Majid Al Mohandis", youtube: "qUYOA532kBU" },
    ],
    albums: [
      {
        foto: "images/popster/popster-1.webp",
        titel: "Krul & Steil",
        artiest: "Saida & Zaynab",
        regel: "Het debuut. Saida doet de krullen, Zaynab het steile werk.",
        alt: "Cartoon van Saida en Zaynab als popsterren op de hoes van Krul & Steil",
        kleur: "nacht",
      },
      {
        foto: "images/popster/popster-2.webp",
        titel: "Inshallah (Dubai Remix)",
        artiest: "Saida & Zaynab",
        regel: "Met de zomerhit: Koffers Al Klaar",
        alt: "Cartoon van Saida en Zaynab als popsterren op de hoes van Inshallah",
        kleur: "goud",
      },
      {
        foto: "images/popster/popster-3.webp",
        titel: "Make-up On Point",
        artiest: "Saida",
        regel: "Soloalbum. Duurt lang, want ze was nog niet klaar.",
        alt: "Cartoon van Saida als popster op de hoes van Make-up On Point",
        kleur: "roze",
      },
      {
        foto: "images/popster/popster-4.webp",
        titel: "Zero Bugs (Live)",
        artiest: "Saida & Zaynab",
        regel: "Live opgenomen. In productie. Op vrijdag.",
        alt: "Cartoon van Saida en Zaynab als popsterren op de hoes van Zero Bugs",
        kleur: "turkoois",
      },
    ],
  },

  // Staande filmpjes (9:16) werken het mooist. Ze spelen met geluid zodra Saida op start tikt.
  bioscoop: {
    titel: "De Bioscoop",
    kort: "Vier wereldpremières",
    tekst: "Telefoons mogen aan blijven. Anders hadden we deze films nooit gehad.",
    nuTeZien: "Nu te zien",
    start: "Start de film",
    nogEens: "Nog een keer",
    films: [
      {
        video: "images/bioscoop/bestfriend.mp4",
        titel: "My beautiful bestfriend",
        genre: "Romantische film",
        regel: "Opgenomen in Dubai. Met ondertiteling, want dit moest gewoon gezegd worden.",
      },
      {
        video: "images/bioscoop/snoop.mp4",
        titel: "Snoop Dogg in the houseee",
        genre: "Muziekfilm",
        regel: "Twee vlechten en één gastrol die nog steeds van niets weet.",
      },
      {
        video: "images/bioscoop/denker.mp4",
        titel: "De Denker",
        genre: "Kunstfilm",
        regel: "Vrij naar Rodin. Het origineel kon ook niet zo lang serieus blijven.",
      },
      {
        video: "images/bioscoop/dansen.mp4",
        titel: "Dansen in het donker",
        genre: "Actiefilm",
        regel: "Je ziet bijna niks en toch weet je precies hoe leuk het was.",
      },
    ],
  },

  // Elke reden is een vlinder in de vitrinekast.
  trots: {
    titel: "Muur van Trots",
    kort: "Wat ik je te weinig zeg",
    tekst: "Een verzamelaar spaart zeldzame vlinders. Ik spaar redenen om trots op je te zijn.",
    redenen: [
      { titel: "Je komt van ver", tekst: "Van Oeliatoe naar waar je nu staat. Dat is geen reis, dat is een prestatie." },
      { titel: "Je bouwt", tekst: "Software engineer bij Sogeti. Jij maakt dingen die gisteren nog niet bestonden." },
      { titel: "Je blijft leren", tekst: "Een master naast je werk. Ik word al moe als ik het opschrijf." },
      { titel: "Je durft te dromen", tekst: "En erom te vragen. Kijk eens hoeveel er al is uitgekomen." },
      { titel: "Je blijft jezelf", tekst: "Krullen los, make-up perfect en altijd helemaal Saida." },
      { titel: "Je bent mijn zusje", tekst: "Niet van bloed maar van hart. Daar ben ik het allertrotst op." },
    ],
  },

  gedicht: {
    titel: "Het Gedicht",
    kort: "Van Sint, via Zaynab",
    tekst: "Ga even zitten op het bankje in het midden van de zaal.",
    strofes: [
      [
        "Lieve Saida, luister even goed,",
        "Sint heeft iets gemaakt dat je echt zien moet:",
        "geen chocoladeletter, geen pakje van papier,",
        "maar een heel museum — en het staat gewoon hier.",
      ],
      [
        "We komen van ver, uit Afghanistan, allebei,",
        "maar jij uit Oeliatoe, dat hoort er echt bij.",
        "Sint zocht op de kaart en zijn paard zocht mee,",
        "na drie dagen zoeken stonden ze in zee.",
      ],
      [
        "Het begon toen we negen waren, of misschien was het tien,",
        "twee meisjes met dromen die niemand kon zien.",
        "Nu zijn we vijfentwintig en kijk eens wat er staat:",
        "een vriendschap die nooit, maar dan ook nooit vergaat.",
      ],
      [
        "Jij met je krullen, die bos vol met glans,",
        "je make-up altijd on point, niemand maakt een kans.",
        "Je tut je zo op dat de spiegel je groet,",
        "want Saida weet altijd precies hoe dat moet.",
      ],
      [
        "We zijn allebei engineer, we spreken in code,",
        "bij ons raken bugs heel snel uit de mode.",
        "Jij werkt bij Sogeti én doet je master erbij —",
        "dat jij dat zo doet, maakt mij zo trots en zo blij.",
      ],
      [
        "In Dubai waren we zo gelukkig, jij en ik,",
        "de leukste tijd, een herinnering in elk ogenblik.",
        "We deden er dua's, heel stil en oprecht",
        "en soms is het stiekem eng: zo snel werden dromen echt.",
      ],
      [
        "En die blauwe vlinder, jij weet waar hij voor staat,",
        "voor groeien, voor vliegen, hoe ver je ook gaat.",
        "Zijn blauw is geen verf maar licht dat hij vindt,",
        "zo straalt ook de band die ons al zo lang verbindt.",
      ],
      [
        "Je kunt hem niet vasthouden, alleen naast hem staan,",
        "hem zien openvouwen en hem laten gaan.",
        "Zo zijn wij ook samen: ik laat je vrij",
        "en toch vlieg je altijd het dichtst aan mijn zij.",
      ],
      [
        "Dus Saida, mijn zusje, niet van bloed maar van hart,",
        "dit museum bewaart ons, vanaf onze start.",
        "Ik ben zó trots op jou en ik hou van je, meid,",
        "voor nu en voor later, voor altijd, altijd. 💙",
      ],
    ],
  },

  uitgang: {
    titel: "Ik hou van je, Saida 💙",
    tekst: "Bedankt voor je bezoek. Je mag altijd terugkomen, het museum sluit nooit.",
    gastenboekTitel: "Uit het gastenboek",
    gastenboek: [
      { tekst: "Mooier dan mijn eigen paleis. Het paard wilde niet meer weg.", naam: "Sint" },
      { tekst: "Beste museum ooit. Ik ben wel de maker, maar toch.", naam: "Zaynab" },
      { tekst: "Deze regel is voor jou. App me wat je hier zou schrijven.", naam: "Saida" },
    ],
  },

  footer: "Built with ❤️ and zero bugs (ok, misschien één)",

  easterEggs: {
    console: [
      "Hé Saida. Natuurlijk open jij DevTools.",
      "while (true) { vriendschap++; }  // geen bug, dit hoort zo",
      "Psst: ↑ ↑ ↓ ↓ ← → ← → B A   (op je telefoon: tik 5 keer op de vlinder helemaal onderaan)",
    ],
    konami: "Geheime zaal gevonden: het vlinderhuis 🦋",
  },
};
