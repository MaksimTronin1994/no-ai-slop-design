# No AI slop, for interfaces

A skill for Claude Code that finds and removes the marks of a generated interface: coloured left borders, glowing buttons, labels
over titles, emoji as icons, invented numbers, grey text that repeats the title.

For each of them it knows what to put in the place instead. Then it composes the page again, because a clean page can still be a dull
one. The work is finished only when a stranger would pick the new version over the old.

## A page for a vet

| Before | After |
|---|---|
| ![A page with a purple gradient title, glowing buttons, invented statistics and cards with coloured left borders](images/vet-before.png) | ![The same page: a dachshund as wide as the screen, with the three free times written along its side](images/vet-after.png) |

The facts are the same on both sides. The invented numbers went out, and the free times, which were at the bottom, became the picture.
[The whole page](examples/vet-after.html) also has a rabbit, a night number and a tail that moves.

## A page for a shoe repairer

| Before | After |
|---|---|
| ![A page with an orange and pink gradient, glowing buttons, invented statistics and three cards with emoji](images/shoes-before.png) | ![The same page: a large shoe from the side, and three lines from its stitching, sole and heel to the price of each repair](images/shoes-after.png) |

Each price hangs on the part it repairs. The [ticket check](examples/shoes-after.html) further down is a yellow slip, as in the shop.

## A page for a notary

| Before | After |
|---|---|
| ![A page with a blue and purple gradient, glowing buttons, invented statistics and three cards with emoji](images/notary-before.png) | ![The same page: a desk with a passport, a proof of address and a sheet that says to bring the document unsigned, with an empty line for the signature](images/notary-after.png) |

No jokes here. The first screen shows the one thing a visitor can get wrong: signing the paper at home.

## 49 rules, each with its other half

![Four rules as pairs: coloured left borders become a list in order of time, a grid background becomes the next ferry, a drawn sunset becomes a floor plan, four equal cards become one large tide time](images/pairs.png)

See [all 49 pairs](PAIRS.md).

## A screen for work

| Before | After |
|---|---|
| ![A dashboard with a purple gradient, a greeting, four statistic cards and a badge in every row](images/rental-before.png) | ![The same screen: five free bikes drawn on yellow, returns in order of time with a line for now, and the minutes overdue](images/rental-after.png) |

A tool is open all day, so here nothing smiles: what is late comes first, and everything fits one screen.

The pages on the left were made bad on purpose. Claude redid them with the skill, without photographs, and corrected them by looking at the
pictures. The first try at the vet's page was clean and dull; what made the second one better is now a part of the skill, and the shoe
repairer's and the notary's pages were made with it afterwards. One bow was taken off the laces by hand. All eight pages are in
[examples](examples). GitHub shows their code, so clone the repository and open them in a browser.

## Install

```bash
git clone https://github.com/MaksimTronin1994/no-ai-slop-design.git
mkdir -p ~/.claude/skills
cp -R no-ai-slop-design/skills/no-ai-slop ~/.claude/skills/
```

For one project only, copy the folder to `.claude/skills/` inside that project.

## Use

Ask in your own words, or type `/no-ai-slop`:

- "This page looks AI-generated. Clean it up."
- "Check the dashboard for slop. Do not change anything yet."
- "Build a pricing page", and the rules apply from the start.

If your project has a design system, it wins over the skill. On an existing product, the skill asks before it touches the ground
colour, the font or the icons.

## What is inside

First, 49 rules in pairs: what goes out, what comes in, an example, and when it is fine as it is.

| Group | Rules | For example |
|---|---|---|
| Words | 1 to 10 | "Submit" becomes "Send application". |
| Figures | 11 to 14 | "50,000+ happy plants" becomes "Repotting from £15". |
| Decoration | 15 to 26 | Four colours become four jobs in order of time. |
| Layout | 27 to 36 | Four equal cards become one large figure on its curve. |
| Behaviour | 37 to 46 | A message "Success!" becomes "Cellar light removed. Undo". |
| Judgement | 47 to 49 | The third grey line goes, the names get its room. |

Read them all in [rules.md](skills/no-ai-slop/references/rules.md), or see them drawn in [PAIRS.md](PAIRS.md). The good sides are built from
a few small parts of HTML and CSS in [pairs.html](skills/no-ai-slop/references/pairs.html), free to copy.

Second, a guide to [composing the page again](skills/no-ai-slop/references/compose.md): find the idea in the subject, choose what leads
the first screen, lay it out, and put before and after side by side.

Both are useful without Claude too.

## The check

A script looks for what can be measured in a rendered page, at desktop and phone width, and saves a picture of each. Run it from
a project that has [Playwright](https://playwright.dev) installed:

```bash
node ~/.claude/skills/no-ai-slop/scripts/audit.mjs --out slop-audit https://example.com
```

Without Playwright, paste [probe.js](skills/no-ai-slop/scripts/probe.js) into the browser console.

A finding is a place to look, not a verdict. About a third of the rules cannot be measured and need eyes. The word checks know
English only.

## License

[MIT](LICENSE)
