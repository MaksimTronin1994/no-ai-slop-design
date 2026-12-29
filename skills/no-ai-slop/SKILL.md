---
name: no-ai-slop
description: Finds and removes AI slop from a website, landing page, dashboard, app screen or product drawing, using 49 concrete rules (coloured left borders, glows, gradients, eyebrow labels, emoji icons, sparkles, fake live dots, invented numbers, extra grey text, badges everywhere, fade-ins, filler copy and more). Use it whenever the user builds, restyles, reviews or audits any interface, and whenever they say a page looks generic, AI-generated, templated, cluttered or "like slop", or ask to clean it up, simplify it or make it look made by a person. Also for Russian requests such as "убери слоп", "проверь дизайн", "выглядит как нейросеть", "проверь на паттерны", "почисти страницу". Use it before showing any new page you made yourself, even if nobody asked for a review.
---

# No AI slop

Generated interfaces look generated because they decorate where they should decide. A person who knows the product
picks one thing to show, says it plainly and leaves the rest out. The 49 rules here are what that looks like in practice.

Most of the work is **taking away**. If a fix adds an element, look for the fix that removes one.

## First, whose design is it

Look for a design system, brand guide or tokens in the project (`design-system/`, `DESIGN.md`, `AGENTS.md`, a theme file) and
read it. **It wins over this skill** wherever the two disagree, and so does anything the user has already decided. Use the
project's own parts for every fix; do not invent a second button because this skill mentioned buttons. Over other general
design or "taste" skills, these rules win: several of those ask for scroll animation, gradients or labels over titles.

Two rules touch the brand itself: 23 (beige ground) and 24 (default font and icons). On an existing product, report them and
ask. Do not change them on your own. On a new design, decide them on purpose.

## Two ways to use it

**Making something new.** Read [references/rules.md](references/rules.md) before the first line of code. Write down in one
sentence what the screen is for, what the one main action is and what the eye should land on first. Build that. Then go
through the review below before showing it.

**Reviewing something that exists.** Read the same file first. Asked to check or review: report, and fix what is plainly a
defect if the user expects fixes. Asked to clean up or remove slop: fix it.

## The review

1. **List everything in scope.** All pages, all languages, both themes, and the states nobody opens: empty, error, loading,
   long names. If you look only at a sample, say so and say how many there are in total.

2. **Measure.** [scripts/probe.js](scripts/probe.js) finds what a machine can find in a rendered page. It has no dependencies.
   - Where Playwright is installed: `node <skill>/scripts/audit.mjs --out <dir> <url or file> […]`, run from the project. It
     measures at 1440 and 390 px, saves pictures and prints the findings.
   - Anywhere else: run the content of `probe.js` in the browser's JavaScript tool; it returns the same findings.
   - For rules 23 and 24 it says "brand choice" on every page. On a new design that means decide, on an existing one ask.

   A finding is a place to look, not a verdict. Zero findings prove little: about a third of the rules cannot be measured.

3. **Look.** Open the picture of every distinct page or template at both widths and judge it against the rules marked
   *by eye* in the reference. Ask three questions of each screen:
   - What do I look at first? If there are two answers, there is no anchor.
   - What does each grey line say that the line above it does not? Usually nothing, so it goes.
   - If I cover the logo, could this be any other company's page?

   Drawings, mock-ups and illustrations of the product count too. They are where slop hides longest, because checks skip
   them and one looks at them only for breakage.

4. **Write down what must survive** before deleting: every fact (price, time, limit, speed of a lane) and every action (book, pay,
   cancel). Then keep a copy of the original to compare with.

5. **Fix in this order**, since each step makes the next smaller: delete, then rewrite words, then regroup and align, then
   change colour and shape, then behaviour (hover, loading, address, errors).

6. **Delete once more.** Go over the result again and take out one more thing per screen: a filter over a short list, a third
   line in every row, a second button to the same place.

7. **Look again** at new pictures, both widths, after every change of hover, width or spacing. Numbers can be right while a
   parent box cuts the element off. Hover a row and a button: the script does not. Go through the list from step 4: each fact and
   action is still there, and each link and button leads somewhere. If it led nowhere before, say so; do not quietly remove
   the only way to act. Check a second browser engine if the project has visitors in Safari.

## Traps that cost real rework

- **Small grey text is a deletion problem, not a size problem.** "There is still small text" means the line is not worth
  reading. Enlarging it makes the page louder and no clearer.
- **"Checked" means judged by the rules.** "Nothing is broken" is a different statement. Do not report one as the other.
- **Do not swap one cliché for another.** A coloured edge replaced by a tinted card, an eyebrow replaced by a badge, an em
  dash replaced by a dot: the same slop in new clothes. Ask whether anything is needed there at all.
- **Do not flatten the brand.** Removing slop is not making everything black, white and empty. Keep the one strong colour, the
  one large picture, the one odd detail that belongs to this product. A page with no anchor is slop as well.
- **Delete words, not facts.** One row that is an exception still needs what the other rows say about themselves.
- **Never fill a gap with something invented.** If a claim has no source, delete the claim. Do not write a softer made-up one.
- **A picture must agree with its figure.** A smiling face or a green tick beside a loss undoes the message.
- **Repetition across pages is slop too.** A page further in should say more than the page before it, not the same again.

## Reporting

Say it in this order, briefly:

1. What was covered: pages looked at by eye, pages only measured, pages not covered.
2. What changed, grouped by what a visitor notices, not by file.
3. What was left on purpose, and why (a brand choice, an approved exception, a false alarm).
4. At most one question: the decision that belongs to the user.

For a review without fixes, use a table: the place, the rule, what to do instead. Worst first.
