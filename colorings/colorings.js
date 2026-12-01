/* =========================================================
   LEGG TIL BILDER HER
   ---------------------------------------------------------
   1. Legg bildene i mappen  colorings/images/
   2. Kopier en av blokkene under og fyll inn:
        title  = tittel på graden
        desc   = kort beskrivelse (kan stå tom: "")
        log    = filnavn på log-bildet
        graded = filnavn på det ferdige bildet
   Rekkefølgen her er rekkefølgen i slideshowet.
   ========================================================= */

const GRADES = [
  {
    title: "Det siste stykket",
    desc: "I denne filmen gikk jeg for en varm og grainy look.",
    log: "Siste stykket log.jpg",
    graded: "Siste stykket graded.jpg",
  },
  {
    title: "Ubudne gjester",
    desc: "Her tok jeg i bruk sterke highlights og dempet skygger for å skape en dramtisk og skremmende look.",
    log: "Ubudne gjester log 2.jpg",
    graded: "Ubudne gjester graded 2.jpg",
  },
  {
    title: "Detektiven Jim",
    desc: "Sterke kontraster og farger for en mørk, men samtidig interessant atmosfære.",
    log: "Jim log.jpg",
    graded: "Jim graded.jpg",
  },
  {
    title: "Ubudne gjester",
    desc: "Mye grain og kraftige highlights for å skape en organisk filmlook.",
    log: "Ubudne gjester log.jpg",
    graded: "Ubudne gjester graded.jpg",
  }];
 

const IMAGE_FOLDER = "images/";


/* =========================================================
   KODE – trenger ikke endres
   ========================================================= */

(() => {
  const compare = document.getElementById("compare");
  const range = document.getElementById("compareRange");
  const imgLog = document.getElementById("imgLog");
  const imgGraded = document.getElementById("imgGraded");
  const titleEl = document.getElementById("gradeTitle");
  const descEl = document.getElementById("gradeDesc");
  const countEl = document.getElementById("gradeCount");
  const dotsEl = document.getElementById("gradeDots");
  const prevBtn = document.getElementById("gradePrev");
  const nextBtn = document.getElementById("gradeNext");

  let current = 0;

  function setPos(value) {
    compare.style.setProperty("--pos", value + "%");
  }

  function show(index) {
    current = (index + GRADES.length) % GRADES.length;
    const g = GRADES[current];

    imgLog.src = IMAGE_FOLDER + g.log;
    imgGraded.src = IMAGE_FOLDER + g.graded;
    imgLog.alt = "Før (log): " + g.title;
    imgGraded.alt = "Etter (grade): " + g.title;

    titleEl.textContent = g.title;
    descEl.textContent = g.desc || "";
    descEl.style.display = g.desc ? "" : "none";
    countEl.textContent = current + 1 + " / " + GRADES.length;

    range.value = 50;
    setPos(50);

    dotsEl.querySelectorAll(".slider-dot").forEach((dot, i) => {
      dot.classList.toggle("is-active", i === current);
    });

    // Forhåndslast neste bilde for jevn bytting
    const next = GRADES[(current + 1) % GRADES.length];
    new Image().src = IMAGE_FOLDER + next.log;
    new Image().src = IMAGE_FOLDER + next.graded;
  }

  GRADES.forEach((g, i) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "slider-dot";
    dot.setAttribute("aria-label", "Gå til " + g.title);
    dot.addEventListener("click", () => show(i));
    dotsEl.appendChild(dot);
  });

  if (GRADES.length < 2) {
    prevBtn.style.display = "none";
    nextBtn.style.display = "none";
    dotsEl.style.display = "none";
  }

  range.addEventListener("input", () => setPos(range.value));
  prevBtn.addEventListener("click", () => show(current - 1));
  nextBtn.addEventListener("click", () => show(current + 1));

  // Piltaster bytter bilde (når ikke slideren har fokus)
  document.addEventListener("keydown", (e) => {
    if (document.activeElement === range) return;
    if (e.key === "ArrowLeft") show(current - 1);
    if (e.key === "ArrowRight") show(current + 1);
  });

  // Sveip opp/ned påvirker ikke noe; sveip sideveis på tittelfeltet bytter bilde
  let startX = null;
  const details = document.querySelector(".grade-details");
  details.addEventListener("touchstart", (e) => (startX = e.touches[0].clientX), { passive: true });
  details.addEventListener("touchend", (e) => {
    if (startX === null) return;
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 50) show(current + (dx < 0 ? 1 : -1));
    startX = null;
  });

  /* -------------------------------------------------------
     MUSEPEKER
     Med mus følger slideren pekeren, uten at man må klikke.
     På touch-skjermer drar man med fingeren som vanlig.
     Sett FOLLOW_MOUSE til false for å kreve klikk og dra.
     ------------------------------------------------------- */

  const FOLLOW_MOUSE = true;

  if (FOLLOW_MOUSE) {
    compare.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      const rect = compare.getBoundingClientRect();
      const pct = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
      range.value = pct;
      setPos(pct);
    });
  }

  if (GRADES.length) show(0);
})();
