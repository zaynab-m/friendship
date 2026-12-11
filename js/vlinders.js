/* De morpho: tekenen, rondfladderen, glanzen en de vlinderregen. */
window.Vlinders = (() => {
  const rustig = matchMedia("(prefers-reduced-motion: reduce)");
  const tussen = (min, max) => min + Math.random() * (max - min);

  // Eén vleugel twee keer: de eerste wordt in CSS gespiegeld.
  const html = (soort = "") => {
    const id = soort.includes("groot") ? "vleugel-groot" : "vleugel";
    const vleugel = `<svg viewBox="0 0 200 220"><use href="#${id}"/></svg>`;
    return `<span class="vlinder ${soort}" aria-hidden="true">${vleugel}${vleugel}</span>`;
  };

  const maak = (maat) => {
    const houder = document.createElement("div");
    houder.innerHTML = html();
    const el = houder.firstChild;
    el.style.setProperty("--maat", `${maat}px`);
    el.style.setProperty("--slag", `${tussen(0.45, 0.95)}s`);
    return el;
  };

  // Laat een paar vlinders door een zaal zwerven. Ze staan stil zolang de zaal niet in beeld is.
  function fladder(zaal, aantal) {
    const laag = document.createElement("div");
    laag.className = "fladder";
    zaal.prepend(laag);
    const vluchten = [];
    for (let i = 0; i < aantal; i++) {
      const el = maak(tussen(26, 54));
      laag.append(el);
      const top = ((i + tussen(0.2, 0.8)) / aantal) * 100;
      el.style.top = `${top}%`;
      if (rustig.matches) {
        el.style.left = i % 2 ? "84%" : "4%";
        continue;
      }
      let x = tussen(0, 90);
      const stappen = Array.from({ length: 7 }, () => {
        const vorige = x;
        x = tussen(-6, 100);
        return { transform: `translate(${x}vw, ${tussen(-150, 150)}px) rotate(${x > vorige ? tussen(15, 45) : tussen(-45, -15)}deg)` };
      });
      const vlucht = el.animate(stappen, {
        duration: tussen(38000, 60000), iterations: Infinity, direction: "alternate", easing: "ease-in-out",
      });
      vlucht.currentTime = tussen(0, 30000);
      vlucht.pause();
      vluchten.push(vlucht);
    }
    new IntersectionObserver(([e]) => {
      zaal.classList.toggle("in-beeld", e.isIntersecting);
      vluchten.forEach((v) => (e.isIntersecting ? v.play() : v.pause()));
    }).observe(zaal);
  }

  // De iriserende glans schuift langzaam over de grote vlinders, en volgt de muis.
  function glans() {
    if (rustig.matches) return;
    const verloop = document.getElementById("glans-groot");
    const zichtbaar = new Set();
    const kijker = new IntersectionObserver((lijst) =>
      lijst.forEach((e) => zichtbaar[e.isIntersecting ? "add" : "delete"](e.target)));
    document.querySelectorAll(".vlinder.groot, .deur svg").forEach((el) => kijker.observe(el));
    let muis = 0;
    addEventListener("pointermove", (e) => { muis = (e.clientX / innerWidth) * 120; }, { passive: true });
    setInterval(() => {
      if (!zichtbaar.size || document.hidden) return;
      const x = Math.sin(performance.now() / 2600) * 70 + muis;
      verloop.setAttribute("gradientTransform", `translate(${x.toFixed(1)} 0)`);
    }, 70);
  }

  function regen() {
    if (rustig.matches || document.querySelector(".regen")) return;
    const laag = document.createElement("div");
    laag.className = "regen";
    document.body.append(laag);
    const vallen = Array.from({ length: innerWidth < 700 ? 45 : 80 }, () => {
      const el = maak(tussen(24, 70));
      el.style.left = `${tussen(-4, 98)}%`;
      laag.append(el);
      const h = innerHeight + 180;
      return el.animate(
        [0, 0.25, 0.5, 0.75, 1].map((d) => ({
          transform: `translate(${tussen(-70, 70)}px, ${d * h}px) rotate(${tussen(-50, 50)}deg)`,
        })),
        { duration: tussen(4000, 8000), delay: tussen(0, 4000), easing: "linear", fill: "both" },
      ).finished;
    });
    Promise.allSettled(vallen).then(() => laag.remove());
  }

  return { html, fladder, glans, regen, rustig };
})();
