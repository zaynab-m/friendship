/* Bouwt het museum op uit data.js. Teksten en foto's pas je daar aan, niet hier. */
(() => {
  const M = window.MUSEUM;
  const { html: vlinder, fladder, glans, regen, rustig } = window.Vlinders;
  const $ = (kies, in_ = document) => in_.querySelector(kies);
  const $$ = (kies, in_ = document) => [...in_.querySelectorAll(kies)];
  const esc = (t = "") => String(t).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

  // ---------- Bouwstenen ----------

  const werken = []; // alles wat in de lichtbak kan, in volgorde per groep
  const registreer = (groep, foto) => werken.push({ groep, ...foto }) - 1;

  const plaatje = (f, direct) =>
    `<img src="${esc(f.foto)}" alt="${esc(f.alt || f.titel)}" ${direct ? "" : 'loading="lazy"'} decoding="async"${
      f.focus ? ` style="object-position:${esc(f.focus)}"` : ""}>`;

  const bordje = (f) => `
    <figcaption class="bordje">
      <h3>${esc(f.titel)}</h3>
      ${f.jaar ? `<p class="jaar">${esc(f.jaar)}</p>` : ""}
      ${f.regel ? `<p class="regel">${esc(f.regel)}</p>` : ""}
    </figcaption>`;

  function werk(f, groep, { metBordje = true, direct = false } = {}) {
    const vorm = ["liggend", "vierkant", "breed"].includes(f.vorm) ? f.vorm : "staand";
    const lijst = f.video
      ? `<div class="lijst"><span class="passe"><span class="beeld">
           <video src="${esc(f.video)}" poster="${esc(f.foto)}" controls muted loop playsinline preload="none" aria-label="${esc(f.alt || f.titel)}"></video>
         </span></span></div>`
      : `<button type="button" class="lijst" data-werk="${registreer(groep, f)}" aria-label="Bekijk groot: ${esc(f.titel)}">
           <span class="passe"><span class="beeld">${plaatje(f, direct)}</span></span></button>`;
    return `<figure class="werk ${vorm}">${lijst}${metBordje ? bordje(f) : ""}</figure>`;
  }

  const zaalkop = (z, nr) => `
    <div class="zaalkop">
      <p class="nr">Zaal ${nr}</p>
      <h2>${esc(z.titel)}</h2>
      <p class="tekst">${esc(z.tekst)}</p>
    </div>`;

  const sterren = (n) => Array.from({ length: n }, (_, i) => {
    // vaste, verspreide plekken langs de randen, zodat ze niet door de tekst prikken
    const links = i % 2 ? 90 + ((i * 37) % 8) : 1 + ((i * 29) % 6);
    return `<i class="ster decor" style="--maat:${12 + ((i * 7) % 16)}px;left:${links}%;top:${((i + 0.5) / n) * 96}%;animation-delay:-${(i * 1.3) % 5}s"></i>`;
  }).join("");

  const skyline = `
    <svg class="decor skyline" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <path fill="#b8622c" opacity=".55" d="M0 420V300h40v-50h46v40h30v-90h34v70h40v-40h44v50h30V210l26-22 26 22v60h40v-80h38v100h34v-60h44v70h150v-70h36v-50h30v60h34V190h44v90h36v-60l22-30 22 30v60h38v-90h46v70h30v-50h42v70h38v-40h50v180z"/>
      <g fill="#6f3413">
        <path d="M596 420V330h6v-70h6v-60h6v-54h6V96h5V52h3l2-50 2 50h3v44h5v50h6v54h6v60h6v70h6v90z"/>
        <path d="M228 420c2-110 0-190-4-262 52 38 88 130 92 262zM220 420V140h5v280zM204 246h26v8h-26z"/>
        <path fill-rule="evenodd" d="M392 420V226h108v194zM408 420h76V242h-76z"/>
        <path d="M748 420V238l44-46v228zM806 420V266l38-40v194z"/>
        <path fill-rule="evenodd" d="M878 420c-14-84 30-132 92-132s100 54 78 132zM926 388c34 18 78 2 84-30 4-28-26-42-56-34-30 8-50 46-28 64z"/>
        <path d="M0 420v-74h50v-40h44v60h60v54zM1080 420v-96h40v-44h34v70h46v70zM500 420v-60h40v-46h36v106zM664 420v-96h34v40h30v56zM300 420v-50h60v50z"/>
      </g>
    </svg>`;

  // ---------- Zalen ----------

  const zalen = [
    { id: "zaal1", data: M.zaal1 },
    { id: "tijdlijn", data: M.tijdlijn },
    { id: "dubai", data: M.dubai },
    { id: "popster", data: M.popster },
    { id: "bioscoop", data: M.bioscoop },
    { id: "trots", data: M.trots },
    { id: "gedicht", data: M.gedicht },
  ];

  $(".merk").innerHTML = `${vlinder()}<span>Saida & Zaynab</span>`;

  $("#zalen").innerHTML = `
    <section class="zaal donker" id="entree">
      ${sterren(10)}
      <div class="gevel">
        <div>
          ${vlinder("groot")}
          <h1>${esc(M.naam)}</h1>
          <p class="tekst">${esc(M.entree.tekst)}</p>
        </div>
        <div class="topstuk">${werk(M.entree.topstuk, "entree", { direct: true })}</div>
      </div>
      <nav id="plattegrond" aria-labelledby="plattegrond-kop">
        <h2 id="plattegrond-kop">${esc(M.entree.plattegrond)}</h2>
        <div class="kamers">${zalen.map((z, i) => `
          <a href="#${z.id}"><b>${i + 1}</b><span>${esc(z.data.titel)}<small>${esc(z.data.kort)}</small></span></a>`).join("")}
        </div>
      </nav>
    </section>

    <section class="zaal licht" id="zaal1">
      ${zaalkop(M.zaal1, 1)}
      <div class="salon">${M.zaal1.fotos.map((f) => werk(f, "zaal1")).join("")}</div>
    </section>

    <section class="zaal donker" id="tijdlijn">
      ${zaalkop(M.tijdlijn, 2)}
      <ol class="lijn">${M.tijdlijn.items.map((m, i) => `
        <li class="mijlpaal">
          ${vlinder()}
          <div>
            <p class="wanneer">${esc(m.jaar)}</p>
            <h3>${esc(m.titel)}</h3>
            <p class="verhaal">${esc(m.tekst)}</p>
          </div>
          ${m.fotos?.length ? `<div class="reeks">${m.fotos.map((f) => werk(f, `tijdlijn${i}`, { metBordje: false })).join("")}</div>` : ""}
        </li>`).join("")}
      </ol>
    </section>

    <section class="zaal" id="dubai">
      <i class="decor zon"></i>
      ${skyline}
      ${zaalkop(M.dubai, 3)}
      <div class="salon">${M.dubai.fotos.map((f) => werk(f, "dubai")).join("")}</div>
      <p class="dubai-slot">${esc(M.dubai.slot)}</p>
    </section>

    <section class="zaal donker" id="popster">
      <i class="decor spots"></i>
      ${zaalkop(M.popster, 4)}
      ${M.popster.muziek?.length ? `
      <div class="platen">
        <h3>${esc(M.popster.muziekTitel)}</h3>
        <div class="singles">${M.popster.muziek.map((n, i) => `
          <div class="single" data-nummer="${i}">
            <div class="speler"><button type="button" aria-label="Speel ${esc(n.titel)} van ${esc(n.artiest)}">
              <i class="plaat"></i><span class="speel" aria-hidden="true"></span></button></div>
            <p class="nummer">${esc(n.titel)}</p>
            <p>${esc(n.artiest)}</p>
            <a href="https://www.youtube.com/watch?v=${esc(n.youtube)}" target="_blank" rel="noopener">Open in YouTube</a>
          </div>`).join("")}
        </div>
      </div>` : ""}
      <div class="rek">${M.popster.albums.map((a) => `
        <article class="album">
          <div class="hoes"><i class="plaat"></i>
            <button type="button" data-werk="${registreer("popster", { ...a, jaar: a.artiest })}" aria-label="Bekijk groot: ${esc(a.titel)}">${plaatje(a)}</button>
          </div>
          <h3>${esc(a.titel)}</h3>
          <p>${esc(a.artiest)}</p>
          <p>${esc(a.regel)}</p>
        </article>`).join("")}
      </div>
    </section>

    <section class="zaal donker" id="bioscoop">
      ${zaalkop(M.bioscoop, 5)}
      <div class="theater">
        <div class="programma" role="group" aria-label="Kies een film">${M.bioscoop.films.map((f, i) => `
          <button type="button" class="filmkaart" data-film="${i}" aria-pressed="${i === 0}">
            <small>${esc(f.genre)}</small><b>${esc(f.titel)}</b><span>${esc(f.regel)}</span>
          </button>`).join("")}
        </div>
        <div class="podium">
          <p class="lichtbord" aria-live="polite"><small>${esc(M.bioscoop.nuTeZien)}</small><b></b></p>
          <div class="doek">
            <video playsinline preload="none"></video>
            <i class="gordijn links"></i><i class="gordijn rechts"></i>
            <button type="button" class="knop start"></button>
          </div>
        </div>
      </div>
    </section>

    <section class="zaal licht" id="trots">
      ${zaalkop(M.trots, 6)}
      <div class="kast"><ul>${M.trots.redenen.map((t) => `
        <li>${vlinder()}<h3>${esc(t.titel)}</h3><p>${esc(t.tekst)}</p></li>`).join("")}
      </ul></div>
    </section>

    <section class="zaal donker" id="gedicht">
      ${sterren(14)}
      ${zaalkop(M.gedicht, 7)}
      <div class="strofes">${M.gedicht.strofes.map((s) => `
        <p class="strofe">${s.map((r, i) => `<span style="--i:${i}">${esc(r)}</span>`).join("\n")}</p>`).join("")}
      </div>
    </section>

    <section class="zaal donker" id="uitgang">
      ${sterren(8)}
      ${vlinder("groot")}
      <h2>${esc(M.uitgang.titel)}</h2>
      <p class="tekst">${esc(M.uitgang.tekst)}</p>
      <div class="gastenboek">
        <h3>${esc(M.uitgang.gastenboekTitel)}</h3>
        <ul>${M.uitgang.gastenboek.map((g) => `
          <li><blockquote>${esc(g.tekst)}</blockquote><cite>${esc(g.naam)}</cite></li>`).join("")}
        </ul>
      </div>
    </section>`;

  $("#voet").innerHTML = `
    <button type="button" aria-label="Een vlinder">${vlinder()}</button>
    <p>${esc(M.footer)}</p>`;

  // ---------- Foto's die er nog niet zijn ----------

  $$(".beeld img, .hoes img").forEach((img) => {
    const leeg = () => {
      const knop = img.closest("[data-werk]");
      const w = werken[knop.dataset.werk];
      w.ontbreekt = true;
      knop.disabled = true;
      const vak = document.createElement("span");
      vak.className = `leeg ${w.kleur || ""}`;
      vak.innerHTML = w.groep === "popster"
        ? `<span>${esc(w.titel)}</span>${vlinder()}<small>${esc(w.artiest)}</small>`
        : `${vlinder()}<span>Dit werk is nog onderweg naar het museum</span>`;
      img.replaceWith(vak);
    };
    if (img.complete && !img.naturalWidth && img.loading !== "lazy") leeg();
    else img.addEventListener("error", leeg, { once: true });
  });

  // ---------- Lichtbak ----------

  const bak = $("#lichtbak");
  let reeks = [];
  let nu = 0;

  function toon(i) {
    nu = (i + reeks.length) % reeks.length;
    const w = reeks[nu];
    const img = $("img", bak);
    img.src = w.foto;
    img.alt = w.alt || w.titel;
    $("figcaption", bak).innerHTML =
      `<b>${esc(w.titel)}</b>${w.regel ? esc(w.regel) : ""}${reeks.length > 1 ? `<br>${nu + 1} van ${reeks.length}` : ""}`;
    $$(".vorige, .volgende", bak).forEach((k) => (k.hidden = reeks.length < 2));
  }

  document.addEventListener("click", (e) => {
    const knop = e.target.closest("[data-werk]");
    if (!knop) return;
    const w = werken[knop.dataset.werk];
    reeks = werken.filter((x) => x.groep === w.groep && !x.ontbreekt);
    toon(reeks.indexOf(w));
    bak.showModal();
  });
  $(".sluit", bak).onclick = () => bak.close();
  $(".vorige", bak).onclick = () => toon(nu - 1);
  $(".volgende", bak).onclick = () => toon(nu + 1);
  $("figure", bak).onclick = (e) => { if (e.target === e.currentTarget) bak.close(); };
  bak.addEventListener("keydown", (e) => {
    if (reeks.length < 2) return;
    if (e.key === "ArrowLeft") toon(nu - 1);
    if (e.key === "ArrowRight") toon(nu + 1);
  });
  let start = null;
  bak.addEventListener("touchstart", (e) => {
    start = e.touches.length === 1 ? [e.touches[0].clientX, e.touches[0].clientY] : null;
  }, { passive: true });
  bak.addEventListener("touchend", (e) => {
    if (!start || reeks.length < 2 || (window.visualViewport?.scale ?? 1) > 1.05) return;
    const dx = e.changedTouches[0].clientX - start[0];
    const dy = e.changedTouches[0].clientY - start[1];
    start = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4) toon(nu + (dx < 0 ? 1 : -1));
  }, { passive: true });

  // ---------- Muziek ----------
  // De speler van YouTube laadt pas na een klik. Er speelt altijd maar één plaat.

  let draait = null;
  const stopPlaat = () => {
    if (draait) draait.frame.replaceWith(draait.knop);
    draait = null;
  };
  $$(".single button").forEach((knop) => {
    knop.onclick = () => {
      const n = M.popster.muziek[knop.closest(".single").dataset.nummer];
      stopPlaat();
      sluitGordijn();
      const frame = document.createElement("iframe");
      frame.title = `${n.titel} van ${n.artiest}`;
      frame.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
      frame.referrerPolicy = "strict-origin-when-cross-origin"; // zonder referrer weigert YouTube
      frame.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(n.youtube)}?autoplay=1&playsinline=1&rel=0`;
      knop.replaceWith(frame);
      draait = { frame, knop };
    };
  });

  // ---------- Bioscoop ----------

  const doek = $(".doek");
  const film = $("video", doek);
  const startKnop = $(".start", doek);

  function sluitGordijn() {
    film.pause();
    film.controls = false;
    doek.classList.remove("open");
  }

  function kiesFilm(i) {
    const f = M.bioscoop.films[i];
    sluitGordijn();
    film.src = f.video;
    film.setAttribute("aria-label", f.titel);
    $(".lichtbord b").textContent = f.titel;
    startKnop.textContent = M.bioscoop.start;
    $$(".filmkaart").forEach((k, n) => k.setAttribute("aria-pressed", n === i));
  }

  function startFilm() {
    stopPlaat();
    film.controls = true;
    doek.classList.add("open");
    film.play().catch(() => { /* de bezoeker kan zelf op play drukken */ });
  }

  kiesFilm(0);
  startKnop.onclick = startFilm;
  film.addEventListener("ended", () => {
    if (document.fullscreenElement) document.exitFullscreen();
    sluitGordijn();
    startKnop.textContent = M.bioscoop.nogEens;
    film.load(); // terug naar het begin, ook als de server niet kan spoelen
  });
  $$(".filmkaart").forEach((kaart) => {
    kaart.onclick = () => {
      kiesFilm(Number(kaart.dataset.film));
      $(".podium").scrollIntoView({ block: "center", behavior: rustig.matches ? "auto" : "smooth" });
      startFilm();
    };
  });
  // Loopt ze de zaal uit, dan pauzeert de film.
  new IntersectionObserver(([e]) => { if (!e.isIntersecting) film.pause(); }).observe($("#bioscoop"));

  // ---------- Beweging ----------

  [["#entree", 3], ["#zaal1", 3], ["#tijdlijn", 5], ["#dubai", 3], ["#popster", 3], ["#bioscoop", 2], ["#trots", 2], ["#gedicht", 5], ["#uitgang", 5]]
    .forEach(([id, n]) => fladder($(id), n));
  glans();

  if (!rustig.matches) {
    document.documentElement.classList.add("beweeg");
    const kijker = new IntersectionObserver((lijst) => lijst.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("gezien");
      kijker.unobserve(e.target);
    }), { rootMargin: "0px 0px -12% 0px" });
    $$(".strofe").forEach((s) => kijker.observe(s));
  }

  // ---------- De deur: vraag, kaartje, open ----------

  const deuren = $("#deuren");
  const balie = $("#balie");
  const museum = $("#museum");
  const onthoud = {
    lees: () => { try { return localStorage.getItem("museum-code") === M.slot.code; } catch { return false; } },
    zet: () => { try { localStorage.setItem("museum-code", M.slot.code); } catch { /* privévenster */ } },
  };

  // Een vingerafdruk van de code (FNV-1a), zodat hij niet leesbaar in data.js staat.
  function vingerafdruk(tekst) {
    let h = 2166136261;
    for (const c of "morpho:" + tekst.toUpperCase().replace(/\s+/g, "")) {
      h ^= c.codePointAt(0);
      h = Math.imul(h, 16777619);
    }
    return (h >>> 0).toString(36);
  }
  window.museumCode = (code) => vingerafdruk(String(code));

  function toonVraag() {
    const s = M.slot;
    document.title = s.tabTitel;
    let hint = 0;
    balie.innerHTML = `
      <form class="vraag cadeau" autocomplete="off">
        <p class="stempel" aria-hidden="true">${esc(s.stempel)}</p>
        <h1>${esc(s.titel)}</h1>
        <ol class="stappen">${s.stappen.map((st) => `<li>${esc(st)}</li>`).join("")}</ol>
        <div class="hints" aria-live="polite"></div>
        <button type="button" class="hint-knop">${esc(s.hintKnop)}</button>
        <label for="antwoord">${esc(s.label)}</label>
        <input id="antwoord" type="text" autocapitalize="characters" autocorrect="off" spellcheck="false" required maxlength="20">
        <p class="fout" role="alert" hidden></p>
        <button class="knop">${esc(s.knop)}</button>
      </form>`;
    const veld = $("#antwoord");
    const hintKnop = $(".hint-knop", balie);
    hintKnop.onclick = () => {
      const p = document.createElement("p");
      p.textContent = hint < s.hints.length ? `Hint ${hint + 1}: ${s.hints[hint]}` : s.geenHints;
      $(".hints", balie).append(p);
      hint++;
      if (hint > s.hints.length) hintKnop.hidden = true;
    };
    $("form", balie).onsubmit = (e) => {
      e.preventDefault();
      if (vingerafdruk(veld.value) === s.code) {
        onthoud.zet();
        document.title = M.naam;
        toonKaartje(true);
      } else {
        const fout = $(".fout", balie);
        fout.textContent = s.fout;
        fout.hidden = false;
        veld.classList.remove("schud");
        void veld.offsetWidth;
        veld.classList.add("schud");
        veld.select();
      }
    };
  }

  function toonKaartje(focus) {
    const k = M.kaartje;
    balie.innerHTML = `
      <div class="kaartje">
        <div class="hoofd">
          <p class="aanhef">${esc(k.aanhef)}</p>
          <h1>${esc(k.titel)}</h1>
          <dl>${k.regels.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join("")}</dl>
        </div>
        <div class="strook"><p>${esc(k.strook)}</p><button type="button" class="knop">${esc(k.knop)}</button></div>
      </div>`;
    const knop = $(".knop", balie);
    if (focus) knop.focus({ preventScroll: true });
    knop.onclick = () => {
      knop.disabled = true;
      $(".kaartje", balie).classList.add("gescheurd");
      const wacht = (ms) => new Promise((r) => setTimeout(r, rustig.matches ? 0 : ms));
      wacht(900).then(() => {
        deuren.classList.add("open");
        return wacht(1700);
      }).then(() => {
        deuren.remove();
        document.body.classList.remove("dicht");
        museum.inert = false;
        const kop = $("#entree h1");
        kop.tabIndex = -1;
        kop.style.outline = "none";
        kop.focus({ preventScroll: true });
      });
    };
  }

  if (M.slot.aan && !onthoud.lees()) toonVraag();
  else { document.title = M.naam; toonKaartje(false); }

  // ---------- Easter eggs ----------

  const [kop, ...rest] = M.easterEggs.console;
  console.log(`%c🦋 ${kop}`, "font: 700 22px Georgia, serif; color: #1f5bff; padding: 8px 0");
  rest.forEach((r) => console.log(`%c${r}`, "font-size: 14px"));

  const melding = $("#melding");
  let meldingWeg;
  function geheim() {
    if (document.body.classList.contains("dicht")) return;
    regen();
    melding.textContent = M.easterEggs.konami;
    melding.classList.add("toon");
    clearTimeout(meldingWeg);
    meldingWeg = setTimeout(() => melding.classList.remove("toon"), 6000);
  }

  const CODE = "ArrowUp ArrowUp ArrowDown ArrowDown ArrowLeft ArrowRight ArrowLeft ArrowRight b a";
  let toetsen = [];
  addEventListener("keydown", (e) => {
    toetsen = [...toetsen, e.key.length === 1 ? e.key.toLowerCase() : e.key].slice(-10);
    if (toetsen.join(" ") === CODE) geheim();
  });

  let tikken = [];
  $("#voet button").onclick = () => {
    const t = Date.now();
    tikken = [...tikken.filter((x) => t - x < 3000), t];
    if (tikken.length >= 5) { tikken = []; geheim(); }
  };
})();
