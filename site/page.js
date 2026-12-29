// The window: drag the squeegee, or use the arrow keys.
const win = document.querySelector('#window');
const range = win.querySelector('input');
const TOLD = {
  vet: ['The free times used to sit at the bottom of the page. Now the dog carries them. "25,000+ happy pets" is gone because it was made up.', 'After: a dachshund as wide as the page, with three free times written along its side', 'Before: a purple gradient title, glowing buttons and invented statistics'],
  shoes: ['Three cards with emoji became one shoe. Each price points at the part it mends.', 'After: a large brown shoe, with lines from its stitching, sole and heel to the prices', 'Before: an orange and pink gradient, glowing buttons and three cards with emoji'],
  notary: ['A notary has to watch you sign. So the page starts by asking you to bring the document unsigned, and makes no jokes.', 'After: a desk with a passport, a proof of address and a sheet with an empty line for the signature', 'Before: a blue and purple gradient, glowing buttons and invented statistics'],
  rental: ['A screen for the shop, open all day. The late bikes come first and nobody says good morning.', 'After: five free bikes drawn on yellow, then returns in order of time with the late ones in red', 'Before: a greeting with a waving hand, four statistic cards and a badge in every row'],
};

const wipe = (percent) => {
  const x = Math.min(100, Math.max(0, percent));
  win.style.setProperty('--x', `${x}%`);
  range.value = String(Math.round(x));
};
const wipeTo = (event) => {
  const box = win.getBoundingClientRect();
  const border = win.clientLeft;
  wipe(((event.clientX - box.left - border) / win.clientWidth) * 100);
};

win.addEventListener('pointerdown', (event) => {
  if (event.button) return;
  win.setPointerCapture(event.pointerId);
  wipeTo(event);
});
win.addEventListener('pointermove', (event) => {
  if (win.hasPointerCapture(event.pointerId)) wipeTo(event);
});
range.addEventListener('input', () => wipe(Number(range.value)));

// One wipe when the page opens, to show that the squeegee moves.
const START = 8;
const REST = 56;
const WIPE_MS = 1200;
const firstWipe = () => {
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  const from = performance.now();
  let touched = false;
  ['pointerdown', 'keydown'].forEach((type) => win.addEventListener(type, () => { touched = true; }, { once: true }));
  const step = (now) => {
    if (touched) return;
    const t = Math.min(1, (now - from) / WIPE_MS);
    wipe(START + (REST - START) * (1 - (1 - t) ** 3));
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
};
addEventListener('load', firstWipe, { once: true });

const pictures = (page, side) => [`site/img/${page}-${side}.webp`, `site/img/${page}-${side}-phone.webp`];
document.querySelector('.sill').addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (!button) return;
  const page = button.dataset.page;
  document.querySelectorAll('.sill button').forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
  ['after', 'before'].forEach((side, i) => {
    const img = win.querySelector(`.${side}`);
    const [wide, phone] = pictures(page, side);
    img.previousElementSibling.srcset = phone;
    img.src = wide;
    img.alt = TOLD[page][i + 1];
    document.querySelector(`#live-${side}`).href = `examples/${page}-${side}.html`;
  });
  document.querySelector('#told').textContent = TOLD[page][0];
});

// The rules: each pair is taken from pairs.html, so there is one copy of it.
const PAIRS = 'skills/no-ai-slop/references/pairs.html';
const FIRST_RULE = 15;
const shown = document.querySelector('#shown');
const list = document.querySelector('.list');
const oneColumn = matchMedia('(max-width:1279px)');
const FIT = `:host{display:block;font:16px/1.4 system-ui,"Segoe UI",Roboto,Arial,sans-serif;color:var(--ink)}
.pair{padding:0;gap:16px;grid-template-columns:minmax(0,1fr) minmax(0,1fr)}.pair>div:first-child{grid-column:1/-1}.pair h3{font-size:26px}.pair h3 span{display:none}.pair>div>p{font-size:18px;margin-top:4px}
.out,.in{padding:20px;min-height:340px}
@media(max-width:1279px){.pair h3{display:none}.pair>div>p{margin:0}}
@media(max-width:700px){.pair{grid-template-columns:minmax(0,1fr)}.out,.in{padding:16px;min-height:0}}`;

const startRules = async () => {
  const answer = await fetch(PAIRS);
  if (!answer.ok) throw new Error(`pairs.html: ${answer.status}`);
  const doc = new DOMParser().parseFromString(await answer.text(), 'text/html');
  const css = [...doc.head.querySelectorAll('style')].map((s) => s.textContent.replaceAll(':root', ':host')).join('\n');
  const loose = [...doc.body.querySelectorAll('style')].map((s) => s.textContent).join('\n');
  const root = shown.attachShadow({ mode: 'open' });

  const show = (link) => {
    list.querySelectorAll('[aria-current]').forEach((a) => a.removeAttribute('aria-current'));
    link.setAttribute('aria-current', 'true');
    const style = document.createElement('style');
    style.textContent = `${css}\n${loose}\n${FIT}`;
    root.replaceChildren(style, doc.querySelector(`#r${link.dataset.rule}`).cloneNode(true));
    // On a narrow screen the pair opens under its own line.
    if (oneColumn.matches) link.parentElement.append(shown);
    else list.after(shown);
  };
  const current = () => list.querySelector('[aria-current]');
  list.addEventListener('click', (event) => {
    const link = event.target.closest('a[data-rule]');
    if (!link || event.metaKey || event.ctrlKey) return;
    event.preventDefault();
    show(link);
  });
  list.querySelectorAll('details').forEach((group) => group.addEventListener('toggle', () => {
    if (group.open && !group.contains(current())) show(group.querySelector('a'));
  }));
  oneColumn.addEventListener('change', () => show(current()));
  show(list.querySelector(`[data-rule="${FIRST_RULE}"]`));
};
// Without the pairs the page still works: every rule stays a link to the full list.
startRules().catch((error) => console.warn(error));

const copy = document.querySelector('#copy');
copy.addEventListener('click', async () => {
  const code = document.querySelector('#commands');
  try {
    await navigator.clipboard.writeText(code.textContent);
    copy.textContent = 'Copied, paste it in the terminal';
  } catch {
    getSelection().selectAllChildren(code);
    copy.textContent = 'Selected, now press Copy';
  }
});
