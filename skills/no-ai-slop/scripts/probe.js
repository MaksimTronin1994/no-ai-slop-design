/* Looks for signs of AI slop in the page it runs in. No dependencies, changes nothing.
   Paste it into a browser console or a JavaScript tool, or let audit.mjs run it.
   Returns { page, findings: [{ rule, name, count, examples }] }; rule numbers are those of references/rules.md, 0 is a plain defect.
   A finding is a place to look at, not a verdict. */
(() => {
  const EXAMPLES = 5;
  const found = new Map();
  const add = (rule, name, example) => {
    const key = `${rule} ${name}`;
    const entry = found.get(key) ?? { rule, name, count: 0, examples: [] };
    const text = String(example).replace(/\s+/g, " ").trim().slice(0, 110);
    const isNew = !entry.examples.includes(text) && entry.examples.length < EXAMPLES;
    found.set(key, { ...entry, count: entry.count + 1, examples: isNew ? [...entry.examples, text] : entry.examples });
  };

  const styleOf = (el) => getComputedStyle(el);
  const boxOf = (el) => el.getBoundingClientRect();
  const textOf = (el) => (el.innerText ?? el.textContent ?? "").replace(/\s+/g, " ").trim();
  const isShown = (el) => {
    const box = boxOf(el);
    return box.width > 1 && box.height > 1 && styleOf(el).visibility !== "hidden";
  };
  const nameOf = (el) => `<${el.tagName.toLowerCase()}> ${textOf(el).slice(0, 60)}`;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1;
  const pen = canvas.getContext("2d", { willReadFrequently: true });
  const rgba = (colour) => {
    if (/^rgba?\(/.test(colour)) {
      const parts = colour.match(/[\d.]+/g).map(Number);
      return [parts[0], parts[1], parts[2], parts[3] ?? 1];
    }
    /* oklch(), lab() and color() are not parsed: paint the colour and read the pixel. */
    pen.clearRect(0, 0, 1, 1);
    pen.fillStyle = colour;
    pen.fillRect(0, 0, 1, 1);
    const [r, g, b, a] = pen.getImageData(0, 0, 1, 1).data;
    return [r, g, b, a / 255];
  };
  const colourfulness = ([r, g, b]) => Math.max(r, g, b) - Math.min(r, g, b);

  const all = [...document.body.querySelectorAll("*")].filter(
    (el) => !el.closest("script, style, noscript, template") && isShown(el),
  );
  const html = all.filter((el) => !(el instanceof SVGElement));
  const buttons = html.filter((el) => {
    if (el.matches("button, [role=button], input[type=submit]")) return true;
    const isPainted = rgba(styleOf(el).backgroundColor)[3] > 0.5 || styleOf(el).backgroundImage.includes("gradient");
    return el.matches("a") && isPainted && boxOf(el).height >= 28;
  });

  /* Words */
  const AI_WORDS =
    /\b(elevat(e|es|ing)|seamless(ly)?|unlock(s|ing)?|empower(s|ing)?|revolutioni[sz]e|cutting[- ]edge|robust|effortless(ly)?|supercharge[ds]?|game[- ]chang(er|ing)|reimagined?|next[- ]generation|world[- ]class|transformative|leverage|delve|streamline[ds]?|all[- ]in[- ]one|ai[- ]powered|with precision|take .{3,30} to the next level|not just .{3,40}, but)\b/i;
  const BUILDER_WORDS = /\b(modules?|schema|cadence|normali[sz]ed|surfaced|entit(y|ies)|payload|data layer|quadrant|ingest(ion|ed)?)\b/i;
  const CLAIM = /(\d[\d,.]*\s?(k|m|b)?\+(?!\d)|\b99(\.\d+)?\s?%|\b\d+(\.\d+)?x\b)/i;
  const MONTH = "(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*";
  const DATE_SHAPES = {
    "year first": /\b\d{4}-\d{2}-\d{2}\b/,
    "with slashes": /\b\d{1,2}\/\d{1,2}\/\d{2,4}\b/,
    "month first": new RegExp(`\\b${MONTH}\\.? \\d{1,2}\\b(?!\\d)`, "i"),
    "day first": new RegExp(`\\b\\d{1,2}(st|nd|rd|th)?( of)? ${MONTH}\\b`, "i"),
  };
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const seenText = new Map();
  const dateShapes = new Map();
  while (walker.nextNode()) {
    const el = walker.currentNode.parentElement;
    const text = walker.currentNode.textContent.replace(/\s+/g, " ").trim();
    if (!text || !el || el.closest("script, style, noscript, code, pre, textarea") || !isShown(el)) continue;
    if (/(?![©®™])\p{Extended_Pictographic}/u.test(text)) add(18, "emoji in the interface", text);
    if (AI_WORDS.test(text)) add(3, "AI words", text);
    if (BUILDER_WORDS.test(text)) add(4, "builder's words", text);
    if (/\S\s*—\s*\S|[→←⟶➜✓✔★☆]/.test(text)) add(8, "unusual characters", text);
    if ((/\S\s[·•|]\s\S/.test(text) && !/\d\s·\s\d/.test(text)) || /^[·•|]$/.test(text)) add(9, "separator characters", text);
    if (CLAIM.test(text) && text.length < 80) add(11, "figure to check for a source", `${text} / ${textOf(el.parentElement).slice(0, 60)}`);
    if (/^0\d\.?$/.test(text) && !el.closest("table, time")) add(14, "numbered block", textOf(el.parentElement).slice(0, 80));
    if (/^live( now)?$/i.test(text)) add(20, "says live", nameOf(el.parentElement));
    if (/\b(something went wrong|invalid input|an error occurred|oops)\b/i.test(text)) add(10, "error that says nothing", text);
    if (text.split(" ").length >= 4) seenText.set(text, (seenText.get(text) ?? 0) + 1);
    for (const [shape, pattern] of Object.entries(DATE_SHAPES)) if (pattern.test(text)) dateShapes.set(shape, text);
  }
  for (const [text, times] of seenText) if (times >= 3) add(1, "the same line again and again", `${times} times: ${text}`);
  if (dateShapes.size > 1) for (const [shape, text] of dateShapes) add(12, "dates written in several ways", `${shape}: ${text}`);

  for (const heading of html.filter((el) => el.matches("h1, h2, h3"))) {
    if (/^(welcome|hello|hi\b|hey\b|good (morning|afternoon|evening))/i.test(textOf(heading))) add(6, "greeting", nameOf(heading));
    const before = heading.previousElementSibling;
    if (!before || !isShown(before) || before.matches("nav, ol, ul, h1, h2, h3, img, picture, svg")) continue;
    const label = textOf(before);
    const isSmall = parseFloat(styleOf(before).fontSize) < parseFloat(styleOf(heading).fontSize) * 0.8;
    if (label.length > 2 && label.length < 45 && isSmall && !before.querySelector("a, button, input") && boxOf(before).height < 48)
      add(5, "small label over a heading", `${label} / ${textOf(heading).slice(0, 50)}`);
  }

  /* Buttons */
  for (const button of buttons) {
    const text = textOf(button) || button.value || "";
    if (/^(submit|ok|okay|confirm|continue|proceed|apply|yes|click here|learn more|get started|let.s go!?)\s*[→>]?$/i.test(text)) add(7, "button that names no act", text);
    const last = button.lastElementChild;
    const isArrowIcon = last instanceof SVGElement && /arrow-right|arrowright|chevron-right/i.test(last.getAttribute("class") ?? "");
    if (text && (/[→›»➜]$/.test(text) || isArrowIcon)) add(21, "arrow on a button", text);
  }
  const isFilled = (el) => {
    const colour = rgba(styleOf(el).backgroundColor);
    const isDark = colour[0] + colour[1] + colour[2] < 300;
    return (colour[3] > 0.8 && (isDark || colourfulness(colour) > 70)) || styleOf(el).backgroundImage.includes("gradient");
  };
  const filled = buttons.filter((el) => isFilled(el) && textOf(el) && boxOf(el).top < innerHeight && boxOf(el).bottom > 0 && !el.closest("li, tr, [role=row]"));
  if (filled.length > 1) for (const el of filled) add(28, "several filled buttons on the first screen", textOf(el));

  /* Decoration and shape */
  const hasFrame = (el) => ["Top", "Right", "Bottom", "Left"].every((side) => parseFloat(styleOf(el)[`border${side}Width`]) > 0);
  const sizes = new Map();
  let pills = 0;

  const checkPaint = (el, s, box) => {
    const left = parseFloat(s.borderLeftWidth);
    const isStrip = left >= 2 && left > parseFloat(s.borderRightWidth) && left > parseFloat(s.borderTopWidth);
    if (isStrip && textOf(el) && rgba(s.borderLeftColor)[3] > 0.1) add(15, "coloured left border", nameOf(el));
    if (/\) [2-9]px 0px 0px 0px inset/.test(s.boxShadow)) add(15, "left border made of shadow", nameOf(el));
    if (s.backgroundImage.includes("gradient")) {
      const cell = parseFloat(s.backgroundSize);
      const isLattice = s.backgroundImage.includes("repeating") || (/px/.test(s.backgroundSize) && cell > 0 && cell <= 120);
      const isText = s.backgroundClip === "text" || s.webkitBackgroundClip === "text";
      const isSwatch = box.width < 80 || box.height < 40;
      if (isLattice && !isSwatch) add(17, "grid or dots behind", nameOf(el));
      if (!isLattice) add(16, isText ? "gradient text" : "gradient", nameOf(el));
    }
    const shadow = s.boxShadow.match(/^(\w+\([^)]*\)) (-?[\d.]+)px (-?[\d.]+)px ([\d.]+)px/);
    if (shadow && Number(shadow[4]) >= 12 && colourfulness(rgba(shadow[1])) > 60 && rgba(shadow[1])[3] > 0.1) add(16, "coloured glow", nameOf(el));
    const blur = s.filter.match(/blur\((\d+)/);
    if (blur && Number(blur[1]) >= 20) add(16, "blurred blob", nameOf(el));
    const isRound = parseFloat(s.borderTopLeftRadius) >= box.height / 2 - 1 || s.borderTopLeftRadius === "50%";
    const isDot = isRound && box.width <= 14 && Math.abs(box.width - box.height) < 2;
    if (isDot && s.animationName !== "none" && s.animationIterationCount === "infinite") add(20, "pulsing dot", nameOf(el.parentElement));
    const text = textOf(el);
    const isPill = isRound && box.height >= 16 && box.height <= 32 && box.width > box.height * 1.4 && text.length > 1 && text.length < 24;
    if (isPill && rgba(s.backgroundColor)[3] > 0.05 && !el.closest("button, a, input, label")) pills += 1;
  };

  const checkLetters = (el, s, box) => {
    if (![...el.childNodes].some((node) => node.nodeType === 3 && node.textContent.trim().length > 1)) return;
    const size = parseFloat(s.fontSize);
    sizes.set(size, (sizes.get(size) ?? 0) + 1);
    if (size < 14) add(35, "letters under 14 px: is the line needed?", `${size}px ${textOf(el)}`);
    if (s.display.startsWith("inline") || el.closest("button, a, [role=button], label, svg")) return;
    const height = box.height - parseFloat(s.paddingTop) - parseFloat(s.paddingBottom);
    const lines = Math.round(height / (parseFloat(s.lineHeight) || size * 1.3));
    const perLine = textOf(el).length / Math.max(1, lines);
    if (lines >= 4 && perLine < 22 && size < 24) add(34, "squeezed text", `${Math.round(perLine)} letters a line: ${textOf(el)}`);
  };

  const checkNesting = (el, s, box) => {
    if (hasFrame(el) && !el.matches("input, select, textarea, button, a, td, th, img, label")) {
      let up = el.parentElement;
      while (up && up !== document.body && !hasFrame(up)) up = up.parentElement;
      if (up && up !== document.body) add(32, "frame inside a frame", nameOf(el));
    }
    const parent = el.parentElement;
    if (!parent || parent === document.body) return;
    const outer = parseFloat(styleOf(parent).borderTopLeftRadius);
    const inner = parseFloat(s.borderTopLeftRadius);
    const around = boxOf(parent);
    const gap = box.left - around.left;
    const isInCorner = Math.abs(gap - (box.top - around.top)) <= 2 && gap >= 1 && gap < outer;
    const isRoundAll = outer >= around.height / 2 - 1;
    const isCircle = inner >= box.height / 2 - 1;
    if (isInCorner && !isRoundAll && !isCircle && inner > 0 && Math.abs(inner - (outer - gap)) > 2)
      add(33, "nested corners do not fit", `outer ${outer}, gap ${Math.round(gap)}, inner ${inner}: ${nameOf(el)}`);
  };

  for (const el of html) {
    const s = styleOf(el);
    const box = boxOf(el);
    checkPaint(el, s, box);
    checkLetters(el, s, box);
    checkNesting(el, s, box);
  }
  if (pills >= 6) add(26, "badges on the page", `${pills} badges: are they exceptions?`);
  if (sizes.size > 7) add(35, "many sizes of letters", `${sizes.size}: ${[...sizes.keys()].sort((a, b) => a - b).join(", ")}`);
  for (const icon of document.querySelectorAll("svg, i")) {
    const names = `${icon.getAttribute("class")} ${icon.getAttribute("data-icon")} ${icon.querySelector("use")?.getAttribute("href")}`;
    if (/sparkle|wand|magic/i.test(names) && icon.parentElement) add(19, "sparkles icon", nameOf(icon.parentElement));
  }

  /* Brand choices: report and ask */
  const paints = [document.querySelector("main"), document.body, document.documentElement].filter(Boolean);
  const ground = paints.map((el) => rgba(styleOf(el).backgroundColor)).find((colour) => colour[3] > 0.5);
  if (ground) {
    const [r, g, b] = ground;
    if (r > 235 && r >= g && g > b && r - b >= 5 && r - b < 45) add(23, "beige ground (brand choice)", `rgb(${r}, ${g}, ${b})`);
  }
  const face = styleOf(document.body).fontFamily.split(",")[0].replace(/["']/g, "");
  if (/^(inter|geist|roboto|arial|helvetica|system-ui|ui-sans-serif|-apple-system|segoe ui)/i.test(face)) add(24, "default font (brand choice)", face);
  if (document.querySelector("svg[class*=lucide]")) add(24, "default icons (brand choice)", "Lucide");

  for (const link of html.filter((el) => el.matches("a[href]"))) {
    const href = link.getAttribute("href");
    const isDead = href === "#" || href.startsWith("javascript:") || (/^#./.test(href) && !document.getElementById(decodeURIComponent(href.slice(1))));
    if (isDead) add(0, "link that leads nowhere", `${textOf(link)} (${href})`);
  }

  /* Rows, tables, pictures, motion */
  for (const cell of html.filter((el) => el.matches("td"))) {
    const text = textOf(cell);
    if (!/^[-−+]?[€$£]?\s?\d[\d\s.,]*\s?(€|%|k|m)?$/i.test(text)) continue;
    const s = styleOf(cell);
    if (!["right", "end"].includes(s.textAlign)) add(13, "figures not aligned to the right", text);
    else if (!s.fontVariantNumeric.includes("tabular")) add(13, "digits of different widths", text);
  }
  const isRow = (el) => {
    if (el.matches("li, tr, [role=row]")) return true;
    const twins = [...(el.parentElement?.children ?? [])].filter((other) => other.className && other.className === el.className);
    return el.matches("div") && twins.length >= 3 && boxOf(el).width > boxOf(el).height * 4;
  };
  for (const row of html.filter((el) => isRow(el) && !el.closest("nav, footer, header"))) {
    const links = row.querySelectorAll("a[href]");
    if (links.length !== 1 || row.querySelector("button, p a")) continue;
    const after = getComputedStyle(links[0], "::after");
    const isStretched = after.position === "absolute" && after.content !== "none";
    const link = boxOf(links[0]);
    const whole = boxOf(row);
    if (!isStretched && whole.height > 32 && link.width * link.height < whole.width * whole.height * 0.5) add(37, "only a part of the row is a link", nameOf(row));
  }
  for (const img of document.querySelectorAll("img")) {
    const hasSize = (img.hasAttribute("width") && img.hasAttribute("height")) || styleOf(img).aspectRatio !== "auto";
    /* Where the browser can tell a height set in CSS from one taken from the file, only the second one counts. */
    const height = img.computedStyleMap?.().get("height")?.toString() ?? "auto";
    if (!hasSize && height === "auto" && isShown(img)) add(40, "picture without a size", img.alt || img.currentSrc.slice(-60));
  }
  for (const el of html) {
    const s = styleOf(el);
    const isHiddenOnPurpose = el.closest("[aria-hidden=true], dialog, [role=dialog], [role=menu]");
    if (Number(s.opacity) < 0.05 && textOf(el).length > 20 && !isHiddenOnPurpose) add(44, "invisible until it fades in", nameOf(el));
    else if (/fade|slide|reveal|rise/i.test(s.animationName) && textOf(el)) add(44, "fades in", nameOf(el));
  }
  if (document.querySelector("[data-sonner-toaster], .Toastify, .toaster, [id*=hot-toast]")) add(43, "toast library on the page", "does every message tell something one cannot see?");
  const tooWide = document.documentElement.scrollWidth - document.documentElement.clientWidth;
  if (tooWide > 1) add(42, "page wider than the screen", `${tooWide}px`);

  /* Left edges of the headings: compare them inside a page and between pages */
  const edges = new Map();
  for (const el of html.filter((node) => node.matches("h1, h2") && styleOf(node).textAlign !== "center")) {
    const edge = Math.round(boxOf(el).left);
    edges.set(edge, (edges.get(edge) ?? 0) + 1);
  }
  const sorted = [...edges.keys()].sort((a, b) => a - b);
  sorted.forEach((edge, i) => {
    if (i && edge - sorted[i - 1] <= 12) add(30, "headings almost on one line", `${sorted[i - 1]}px and ${edge}px`);
  });

  return {
    page: { title: document.title, headingEdges: Object.fromEntries(edges), fontSizes: [...sizes.keys()].sort((a, b) => a - b) },
    findings: [...found.values()].sort((a, b) => a.rule - b.rule),
  };
})();
