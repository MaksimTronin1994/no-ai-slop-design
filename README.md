[![A window with a web page behind it. A red squeegee wipes purple slime off the glass, and under it a clean page with a dachshund appears](images/hero.webp)](https://maksimtronin1994.github.io/no-ai-slop-design/)

# No AI slop

A design skill for Claude Code. Ask it to clean up a page and it takes out what gives a generated page away: the glow, the sparkles,
the coloured left borders, the 25,000 happy pets nobody counted. Then it fills the gap with something that fits the business,
because a page that has only been emptied is boring too.

**[Open the live page](https://maksimtronin1994.github.io/no-ai-slop-design/)** and wipe four bad pages clean yourself.

## A shoe repairer

[![Before: a gradient, glowing buttons and invented statistics. After: a large brown shoe with lines from its stitching, sole and heel to the prices](images/shoes.webp)](https://maksimtronin1994.github.io/no-ai-slop-design/examples/shoes-after.html)

Three cards with emoji became one shoe, and each price points at the part it mends. Open the page
[after](https://maksimtronin1994.github.io/no-ai-slop-design/examples/shoes-after.html) or
[before](https://maksimtronin1994.github.io/no-ai-slop-design/examples/shoes-before.html).

## A notary

[![Before: a blue gradient, glowing buttons and invented statistics. After: a desk with a passport, a proof of address and a sheet with an empty line for the signature](images/notary.webp)](https://maksimtronin1994.github.io/no-ai-slop-design/examples/notary-after.html)

A notary has to watch you sign. So the page starts by asking you to bring the document unsigned, and makes no jokes. Open it
[after](https://maksimtronin1994.github.io/no-ai-slop-design/examples/notary-after.html) or
[before](https://maksimtronin1994.github.io/no-ai-slop-design/examples/notary-before.html).

## A bike hire desk

[![Before: a greeting, four statistic cards and a badge in every row. After: five free bikes drawn on yellow, then returns in order of time with the late ones in red](images/rental.webp)](https://maksimtronin1994.github.io/no-ai-slop-design/examples/rental-after.html)

The shop keeps this one open all day. The late bikes come first and nobody says good morning. Open it
[after](https://maksimtronin1994.github.io/no-ai-slop-design/examples/rental-after.html) or
[before](https://maksimtronin1994.github.io/no-ai-slop-design/examples/rental-before.html).

The fourth page is the vet at the top, [after](https://maksimtronin1994.github.io/no-ai-slop-design/examples/vet-after.html) and
[before](https://maksimtronin1994.github.io/no-ai-slop-design/examples/vet-before.html). All the "before" pages were made bad on
purpose, for businesses that do not exist. Claude redid them with the skill, looked at the pictures and corrected them. That took a few
rounds: the vet's first version was clean and dull, and on a phone the dachshund came out as a brick on legs. One bow was taken off the
shoelaces by hand.

## 49 rules

[![Four rules as pairs: coloured left borders become a list in order of time, a grid background becomes the next ferry, a drawn sunset becomes a floor plan, four equal cards become one large tide time](images/pairs.png)](https://maksimtronin1994.github.io/no-ai-slop-design/#rules)

Each rule says what to take out, what to put there and when to leave things alone. You can click through them on the
[live page](https://maksimtronin1994.github.io/no-ai-slop-design/#rules), see them all as [pictures](PAIRS.md) or read them as
[text](skills/no-ai-slop/references/rules.md).

## Install

```bash
git clone https://github.com/MaksimTronin1994/no-ai-slop-design.git
mkdir -p ~/.claude/skills
cp -R no-ai-slop-design/skills/no-ai-slop ~/.claude/skills/
```

Now it works in all your projects. If you want it in one project only, copy the folder to `.claude/skills/` inside that project.

## Use

Say it in your own words, or type `/no-ai-slop`:

- "This page looks AI-generated. Clean it up."
- "Check the dashboard for slop. Don't change anything yet."
- "Build a pricing page."

If your project has a design system, the skill follows that first. It asks before it changes a background colour, a font or the icons of
something you already have.

## What is inside

- [rules.md](skills/no-ai-slop/references/rules.md) has the 49 rules.
- [compose.md](skills/no-ai-slop/references/compose.md) is about putting a page together again once it is clean.
- [pairs.html](skills/no-ai-slop/references/pairs.html) draws every rule twice, in HTML and CSS you can copy.
- [audit.mjs](skills/no-ai-slop/scripts/audit.mjs) opens your page at desktop and phone width, saves pictures and lists what it can measure.

The first three are useful without Claude too. The script needs [Playwright](https://playwright.dev) in the project you run it from:

```bash
node ~/.claude/skills/no-ai-slop/scripts/audit.mjs --out slop-audit https://example.com
```

If you don't have Playwright, paste [probe.js](skills/no-ai-slop/scripts/probe.js) into the browser console. Either way, about a third of
the rules can't be measured and the word checks only know English, so somebody still has to look.

## License

[MIT](LICENSE)
