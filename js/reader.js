/* Booklet display: shared page frame, page-specific content and controls.
   All language is generated once per seed in generator.js. */
"use strict";

// Adjectives in order
const ADJECTIVE_HIERARCHY = [
  "Opinion",
  "Size",
  "Quality",
  "Age",
  "Shape",
  "Colour",
  "Origin",
  "Material",
  "Purpose",
];

const pageDescriptions = [
  { title: "Adjective Disorder", sample: "a blue small car", label: "Front cover" },
  { title: "The Test", sample: "a small blue car / a blue small car", label: "Test A" },
  {
    title: "Further Observations",
    sample: "a lovely wooden chair / a wooden lovely chair",
    label: "Tests B + C",
  },
  { title: "The Reveal", sample: "opinion → size → age → colour → material", label: "The rule" },
  {
    title: "Classification",
    sample: "a hideous enormous ancient yellow wooden chair",
    label: "The specimen",
  },
  { title: "Transposition", sample: "lovely · small · blue · wooden", label: "The diagram" },
  { title: "Complications", sample: "When ordering is not the only factor", label: "An exception" },
  { title: "Field Reference", sample: "A reproducible edition", label: "Back cover" },
];
const desktopSpreads = [[1], [2, 3], [4, 5], [6, 7], [8]];
const mobileQuery = window.matchMedia(
  "(max-width: 650px), (max-width: 950px) and (orientation: landscape) and (max-height: 500px)",
);
const $ = (id) => document.getElementById(id);
const input = $("seed");
const appShell = document.querySelector(".app-shell");
const openControlsButton = $("open-controls");
let currentPage = 1;
let activeSeed = "";
let currentEdition = null;

function currentSpreads() {
  return mobileQuery.matches ? pageDescriptions.map((_, index) => [index + 1]) : desktopSpreads;
}
function spreadIndex() {
  return currentSpreads().findIndex((pages) => pages.includes(currentPage));
}
// Small DOM helper: safely insert generated strings as text, not HTML.
function el(tag, className, text) {
  const element = document.createElement(tag);
  element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}
// convert *asterisks* to span elements w/ class
function appendMarkedText(element, text) {
  const parts = String(text).split(/(\*[^*]+\*)/g);
  for (const part of parts) {
    if (!part) continue;
    if (part.startsWith("*") && part.endsWith("*")) {
      element.append(el("span", "contrastive-emphasis", part.slice(1, -1)));
    } else {
      element.append(document.createTextNode(part));
    }
  }
  return element;
}
// title line break inserter
function coverTitleLines(titleText) {
  const parts = String(titleText).trim().split(/\s+/);
  if (parts.length <= 2) {
    return [titleText];
  }
  return [
    `${parts[0]} ${parts[1]}`, // keep article + first adjective together
    ...parts.slice(2, -2), // middle words individually
    parts.slice(-2).join(" "), // last two together
  ];
}
// Reusable labelled A/B specimen, shared by pages 2 and 3.
function renderSpecimenChoices(specimen, number) {
  const group = el("section", "zine-specimen-group");
  group.append(el("span", "zine-specimen-label", `Specimen ${number}`));
  for (const letter of ["A", "B"]) {
    const option = el("p", "zine-test-option");
    option.append(
      el("span", "zine-choice-letter", `${letter}.`),
      el("span", "", specimen[`option${letter}`]),
    );
    group.append(option);
  }
  return group;
}
// seeded replicable "random" specimen 000
function coverSpecimen(seed) {
  let state = 2166136261;
  for (const char of String(seed)) {
    state = Math.imul(state ^ char.charCodeAt(0), 16777619) >>> 0;
  }
  const random = (max) => {
    state ^= state << 13;
    state ^= state >>> 17;
    state ^= state << 5;
    return (state >>> 0) % max;
  };
  const category1 = random(9) + 1;
  const category2 = ((category1 + random(8)) % 9) + 1;
  const number1 = random(99) + 1;
  const number2 = ((number1 + random(98)) % 99) + 1;
  const adj = (category, number) => `‹adj:0${category}-${String(number).padStart(2, "0")}›`;
  const first = adj(category1, number1);
  const second = adj(category2, number2);
  return random(2)
    ? [`${first} ${second} ‹noun›`, `${second} ${first} ‹noun›`]
    : [`${second} ${first} ‹noun›`, `${first} ${second} ‹noun›`];
}
// p6 helper for inversion classes
function getP6MovementClass(referenceWords, currentWords, currentIndex) {
  const word = currentWords[currentIndex];
  const originalIndex = referenceWords.indexOf(word);
  const delta = Math.abs(currentIndex - originalIndex);
  if (delta === 0) return "is-same";
  if (delta === 1) return "is-shift-1";
  return "is-shift-far";
}

// ================================================================
// PAGE CONTENT (in printed reading order)
// ================================================================
function renderCover(edition) {
  const data = edition.pages.p1;
  const main = el("div", "zine-content");
  // Generated document title, one component per line.
  const title = el("h3", "");
  coverTitleLines(data.title).forEach((line) => {
    title.append(el("span", "", line));
  });
  // cover specimen
  const group = el("section", "zine-specimen-group");
  group.append(el("span", "zine-specimen-label", "Specimen 000"));
  const phrases = coverSpecimen(edition.coverSeed ?? edition.seed);
  ["A", "B"].forEach((letter, index) => {
    const option = el("p", "zine-test-option");
    option.append(el("span", "zine-choice-letter", `${letter}.`), el("span", "", phrases[index]));
    group.append(option);
  });
  main.append(
    title,
    el(
      "p",
      "zine-prose",
      "A compact investigation of things that sound wrong for no apparent reason.",
    ),
    group,
    el("p", "zine-prose", data.warning),
  );
  return main;
}

function renderTest(edition) {
  const data = edition.pages.p2;
  const specimen = edition.specimens.one;
  const main = el("div", "zine-content");
  // Static heading and Tracery-generated introduction.
  main.append(el("h3", "", "Which sounds better?"), el("p", "zine-prose", data.introduction));
  // One label for the specimen; A and B are subordinate choices.
  main.append(renderSpecimenChoices(specimen, "001"));
  main.append(el("p", "zine-prose", data.instruction));
  //
  const fieldNote = el("aside", "zine-field-note");
  const fieldNoteInner = el("div", "zine-field-note-inner");
  fieldNoteInner.append(
    el("span", "zine-specimen-label", "Field Note"),
    el("p", "zine-annotation", "Unexplained discomfort should be recorded, not dismissed."),
  );
  fieldNote.append(fieldNoteInner);
  main.append(fieldNote);
  return main;
}

function renderObservations(edition) {
  const main = el("div", "zine-content");
  // 1. Content heading
  main.append(el("h3", "", "Try these."));
  // 2. Introduction — placeholder until we add Tracery prose.
  main.append(el("p", "zine-prose", edition.pages.p3.introduction));
  // 3. Specimens 02 and 03 — one shared label per pair.
  [edition.specimens.two, edition.specimens.three].forEach((specimen, index) => {
    main.append(renderSpecimenChoices(specimen, String(index + 2).padStart(3, "0")));
  });
  // 4. Closing instruction
  main.append(el("p", "zine-prose", edition.pages.p3.closing));
  return main;
}

function renderReveal(edition) {
  const main = el("div", "zine-content");
  main.append(
    el("h3", "", "You already know the rule."),
    el(
      "p",
      "zine-prose",
      "People tend to follow a recognisable adjective order, often without consciously knowing the rule.",
    ),
  );
  // The fixed adjective hierarchy
  const hierarchy = el("div", "zine-hierarchy");
  hierarchy.append(el("span", "", "‹det› ↦"));
  const list = el("ol", "");
  ADJECTIVE_HIERARCHY.forEach((category) => {
    list.append(el("li", "", category));
  });
  hierarchy.append(list, el("span", "", "↦ ‹noun›"));
  main.append(hierarchy);
  // Compact answer key, using Tracery's existing results
  const key = el("div", "zine-answer-key");
  key.append(el("span", "", "Answers:"));
  [edition.specimens.one, edition.specimens.two, edition.specimens.three].forEach(
    (specimen, index) => {
      key.append(el("span", "", `${String(index + 1).padStart(3, "0")}: ${specimen.answer}`));
    },
  );
  main.append(
    el(
      "p",
      "zine-annotation",
      "Caution: categories may overlap, and individual adjectives may resist classification.",
    ),
    key,
  );
  return main;
}

function renderClassification(edition) {
  const data = edition.pages.p5;
  const main = el("div", "zine-content");
  // adjectives, words and index
  const adjectives = ADJECTIVE_HIERARCHY.map((category, index) => ({
    category,
    number: String(index + 1).padStart(2, "0"),
    word: (data.adjectives[category] ?? "").trim(),
  })).filter(({ word }) => word !== "");
  main.append(
    el("h3", "", "An over-described object."),
    el(
      "p",
      "zine-prose",
      "The following object has been subjected to an unnecessarily detailed description.",
    ),
  );
  // noun sub-heading
  const item = el("section", "zine-p5-item");
  item.append(
    el("span", "zine-specimen-label", "Reference Item"),
    el("p", "zine-p5-noun", addIndefiniteArticle(data.noun)),
  );
  main.append(item);
  // classification list
  const classification = el("section", "zine-p5-classification");
  const layout = ["vertical", "diagonal", "grid"].includes(data.layout) ? data.layout : "vertical";
  const list = el("ol", `zine-p5-list zine-p5-${layout}`);
  for (const { number, category, word } of adjectives) {
    const entry = el("li", "");
    entry.append(
      el("span", "zine-p5-number", number),
      el("span", "zine-p5-word", word),
      el("span", "zine-p5-category", category),
    );
    list.append(entry);
  }
  classification.append(list);
  main.append(classification);
  // final phrase
  const reconstructed = el("section", "zine-p5-reconstructed");
  reconstructed.append(
    el("span", "zine-specimen-label", "Reconstructed phrase"),
    el("p", "zine-specimen", data.phrase),
  );
  main.append(
    reconstructed,
    el(
      "p",
      "zine-annotation",
      "The adjectives follow the expected order. Their collective necessity remains unproven.", // ${String(data.count).padStart(2, "0")}
    ),
  );
  return main;
}

function renderTransposition(edition) {
  const data = edition.pages.p6;
  const main = el("div", "zine-content");
  const positions = ["a", "b", "c", "d"];
  const words = (sequence) => positions.map((position) => sequence[position]);
  const reference = words(data.reference);
  main.append(el("h3", "", "Controlled disorder."), el("p", "zine-prose", data.introduction));
  // blocks
  const diagram = el("section", "zine-p6-diagram");
  diagram.append(
    el("div", "zine-p6-determiner", "the"),
    el("div", "zine-p6-bracket zine-p6-bracket-left"),
  );
  const rows = [
    {
      label: "Expected order",
      inversions: 0,
      sequence: reference,
      operation: "reference",
    },
    {
      label: "Adjacent swap",
      inversions: 1,
      sequence: words(data.one),
      operation: data.one.operation,
    },
    {
      label: data.three.operation.startsWith("move-") ? "Single-word move" : "Distant swap",
      inversions: 3,
      sequence: words(data.three),
      operation: data.three.operation,
    },
    {
      label: "Full reversal",
      inversions: 6,
      sequence: [...reference].reverse(),
      operation: "reverse",
    },
  ];
  for (const row of rows) {
    const section = el("div", "zine-p6-row");
    section.dataset.operation = row.operation;
    const heading = el("div", "zine-p6-row-heading");
    heading.append(
      el("span", "zine-p6-row-label", row.label),
      el("span", "zine-p6-row-separator", "/"),
      el(
        "span",
        "zine-p6-row-count",
        `${row.inversions} inversion${row.inversions === 1 ? "" : "s"}`,
      ),
    );
    const blocks = el("div", "zine-p6-blocks");
    row.sequence.forEach((word, index) => {
      const movementClass = getP6MovementClass(reference, row.sequence, index);
      const block = el("span", `zine-p6-block ${movementClass}`);
      block.append(el("span", "zine-p6-block-word", word));
      blocks.append(block);
    });
    section.append(heading, blocks);
    diagram.append(section);
  }
  diagram.append(
    el("div", "zine-p6-bracket zine-p6-bracket-right"),
    el("div", "zine-p6-noun", data.noun),
  );
  main.append(
    diagram,
    el(
      "p",
      "zine-annotation",
      "Hatching indicates minor displacements; shading denotes major ones. Each inversion reverses the order of two adjectives." /* All four arrangements describe the same ${data.noun}. */,
    ),
  );
  return main;
}

function renderComplications(edition) {
  const data = edition.pages.p7;
  const main = el("div", "zine-content");
  main.append(
    el("h3", "", "Not quite so simple."),
    el(
      "p",
      "zine-prose",
      "The documented order is a useful guide, but context, meaning and preference can affect interpretation.",
    ),
  );
  const caseFile = el("section", "zine-specimen-group");
  caseFile.append(el("span", "zine-specimen-label", `Case file / ${data.label}`));
  for (const [letter, phrase] of [
    ["A", data.phraseA],
    ["B", data.phraseB],
  ]) {
    const option = el("p", "zine-test-option");
    option.append(
      el("span", "zine-choice-letter", `${letter}.`),
      appendMarkedText(el("span", ""), phrase),
    );
    caseFile.append(option);
  }
  main.append(caseFile, el("p", "zine-prose", data.explanation));
  const fieldNote = el("aside", "zine-field-note");
  const fieldNoteInner = el("div", "zine-field-note-inner");
  fieldNoteInner.append(
    el("span", "zine-specimen-label", "Field note"),
    el("p", "zine-annotation", "Exceptions are evidence, too.\nDo not discard them."),
  );
  fieldNote.append(fieldNoteInner);
  main.append(fieldNote);
  return main;
}

function renderBackCover(edition) {
  const data = edition.pages.p8;
  const main = el("div", "zine-content");
  main.append(el("h3", "", "Order of operations"), el("p", "zine-prose", data.referenceIntro));
  const reference = el("section", "zine-back-reference");
  reference.append(el("span", "zine-specimen-label", "Common sequence"));
  const list = el("ol", "zine-back-list zine-back-stacked");
  ADJECTIVE_HIERARCHY.forEach((category) => {
    list.append(el("li", "", category));
  });
  reference.append(list);
  main.append(reference);
  // Publication record.
  const colophon = el("section", "zine-back-colophon");
  colophon.append(el("span", "zine-specimen-label", "Publication record"));
  function addDetail(label, value, href) {
    const row = el("div", "zine-back-detail");
    row.append(el("span", "", label));
    const content = href ? document.createElement("a") : document.createElement("span");
    content.textContent = value;
    if (href) {
      content.href = href;
      content.target = "_blank";
      content.rel = "noopener noreferrer";
    }
    row.append(content);
    colophon.append(row);
  }
  addDetail("Edition", edition.seed);
  addDetail("Process", "Seeded generative grammar");
  addDetail("Author", "Luke Hall");
  addDetail("Website", "lukehall.co", "https://lukehall.co/");
  addDetail("Format", "One-sheet folded mini-zine");
  /*const editionURL = `https://lukehall.co/zine?seed=${encodeURIComponent(edition.seed)}`;*/
  const editionURL = new URL(window.location.href);
  editionURL.searchParams.set("seed", edition.seed);
  /*addDetail("Archive", "lukehall.co/zine?seed=" + edition.seed, editionURL);*/
  addDetail("Archive", editionURL.host + editionURL.pathname + editionURL.search, editionURL.href);

  main.append(
    el(
      "p",
      "zine-prose",
      "Each edition is generated independently. The archival address below reproduces this copy and then lets you create another.",
    ),
    colophon,
  );
  return main;
}

// page render order
const PAGE_RENDERERS = [
  renderCover,
  renderTest,
  renderObservations,
  renderReveal,
  renderClassification,
  renderTransposition,
  renderComplications,
  renderBackCover,
];

/* One photocopy filter per zine page */
const baseXerox = document.getElementById("xerox");
const xeroxDefs = baseXerox.parentElement;
const pageXeroxFilters = Array.from({ length: 8 }, (_, index) => {
  if (index === 0) return baseXerox;
  const clone = baseXerox.cloneNode(true);
  clone.id = `xerox-${index + 1}`;
  xeroxDefs.appendChild(clone);
  return clone;
});
let defectPage = null;
function setXeroxSeeds(editionSeed) {
  const ghostPage = 2 + (hashSeed(`${editionSeed}:ghost`) % 6);
  const eligiblePages = [2, 3, 4, 5, 6, 7].filter((page) => page !== ghostPage);
  defectPage = eligiblePages[hashSeed(`${editionSeed}:print-defect`) % eligiblePages.length];
  pageXeroxFilters.forEach((filter, pageIndex) => {
    const pageNumber = pageIndex + 1;
    filter.querySelectorAll("feTurbulence").forEach((turbulence, noiseIndex) => {
      const seed = hashSeed(`${editionSeed}:page-${pageIndex + 1}:noise-${noiseIndex}`);
      turbulence.setAttribute("seed", String(seed % 10000));
    });
    const hasGhost = pageNumber === ghostPage;
    const ghostTransfer = filter.querySelector('feComponentTransfer[result="faintGhost"]');
    if (ghostTransfer) {
      const func = ghostTransfer.querySelector("feFuncR");
      func.setAttribute("slope", hasGhost ? "0.14" : "0");
      func.setAttribute("intercept", hasGhost ? "0.86" : "1");
    }
  });
}

// build page
function createPageElement(number) {
  // generic page start content
  const data = pageDescriptions[number - 1];
  const page = el("article", "zine-page");
  if (number === defectPage) {
    page.classList.add("has-print-defect");
  }
  page.append(el("div", "low-toner-streak"));
  page.dataset.page = String(number);
  page.setAttribute("aria-label", `Page ${number}: ${data.title}`);
  const frame = el("div", "zine-frame");
  frame.style.setProperty(
    "--page-xerox-filter",
    `url("#xerox${number === 1 ? "" : `-${number}`}")`,
  );
  const header = el("header", "zine-header");
  header.append(el("h2", "zine-heading", data.title));

  // page-specific render calls
  const renderer = PAGE_RENDERERS[number - 1];
  const main = renderer ? renderer(currentEdition) : renderPlaceholder(number);

  //generic page end content
  const footer = document.createElement("footer");
  footer.className = "zine-footer";
  const isEven = number % 2 === 0;
  const folio = document.createElement("span");
  folio.className = "zine-folio";
  folio.textContent = String(number).padStart(2, "0");
  const footerTitle = document.createElement("span");
  footerTitle.className = "zine-footer-title";
  footerTitle.textContent = isEven ? "Adjective" : "Disorder";
  if (isEven) {
    footer.append(folio, footerTitle);
  } else {
    footer.append(footerTitle, folio);
  }

  frame.append(header, main, footer);
  page.append(frame);
  return page;
}

function render() {
  const spreads = currentSpreads();
  const index = spreadIndex();
  const pages = spreads[index];
  const booklet = $("booklet");
  booklet.replaceChildren(...pages.map(createPageElement));
  $("previous").disabled = index === 0;
  $("next").disabled = index === spreads.length - 1;
  $("reader-counter").textContent = `${index + 1} / ${spreads.length}`;
}
function turn(direction) {
  const spreads = currentSpreads();
  const nextIndex = Math.max(0, Math.min(spreads.length - 1, spreadIndex() + direction));
  currentPage = spreads[nextIndex][0];
  render();
}
function randomSeed() {
  if (window.crypto && typeof window.crypto.getRandomValues === "function") {
    const values = new Uint32Array(1);
    window.crypto.getRandomValues(values);
    return String(values[0]);
  }
  // A fallback for environments without crypto. Not used to generate content yet.
  return String(Math.floor(Math.random() * 0x100000000));
}
// convert back to JSON
function getSpecialEdition(seed) {
  const normalized = seed.trim().toLowerCase();
  const key = String(hashSeed(normalized));
  const editionId = EDITION_DATA.aliases[key];
  if (!editionId) return null;
  const encoded = EDITION_DATA.editions[editionId];
  const bytes = Uint8Array.from(atob(encoded), (char) => char.charCodeAt(0));
  return JSON.parse(new TextDecoder().decode(bytes));
}
function setSeed(value) {
  const cleaned = String(value).trim();
  if (!cleaned) return false;
  activeSeed = cleaned;
  setXeroxSeeds(activeSeed);
  currentEdition = getSpecialEdition(activeSeed) ?? generateEdition(activeSeed);
  const contentSeed = currentEdition.seed;
  currentEdition = {
    ...currentEdition,
    seed: activeSeed,
    coverSeed: contentSeed,
  };
  input.value = cleaned;
  $("edition-reference").textContent = `ADJ-1.0-${activeSeed}`;
  document.title = `Adjective Disorder: A Proc-Gen Grammar Zine_v1.0e${activeSeed}`;
  render();
  const url = new URL(window.location.href);
  url.searchParams.set("seed", activeSeed);
  window.history.replaceState(null, "", url);
  return true;
}
$("previous").addEventListener("click", () => turn(-1));
$("next").addEventListener("click", () => turn(1));
$("new-edition").addEventListener("click", () => setSeed(randomSeed()));
$("seed-form").addEventListener("submit", (event) => {
  event.preventDefault();
  if (!setSeed(input.value)) input.focus();
});

document.addEventListener("keydown", (event) => {
  if (document.getElementById("info-dialog")?.open) return;
  if (event.altKey || event.ctrlKey || event.metaKey) return;
  const target = event.target;
  if (
    target instanceof HTMLElement &&
    (target.closest("input, textarea, select") || target.isContentEditable)
  ) {
    return;
  }
  if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
    event.preventDefault();
    turn(event.key === "ArrowRight" ? 1 : -1);
  }
});

const onBreakpoint = () => render(); // Keep the exact current page when the grouping changes.
if (mobileQuery.addEventListener) mobileQuery.addEventListener("change", onBreakpoint);
else mobileQuery.addListener(onBreakpoint);
setSeed(new URLSearchParams(window.location.search).get("seed") || randomSeed());

// photocopy effect filter toggle
const photocopyToggle = $("photocopy-toggle");
photocopyToggle.addEventListener("click", () => {
  const enabled = document.body.classList.toggle("photocopy-on");
  document.body.classList.toggle("photocopy-off", !enabled);
  photocopyToggle.setAttribute("aria-pressed", String(enabled));
  photocopyToggle.textContent = `Photocopy effect: ${enabled ? "On" : "Off"}`;
});
