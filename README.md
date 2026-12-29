# No AI slop, for interfaces

A skill for Claude Code that finds and removes the marks of a generated interface: coloured left borders, glowing buttons, labels
over titles, emoji as icons, invented numbers, grey text that repeats the title.

It has 49 rules. Each one says how to spot the problem, what to do instead and when it is fine.

| Before | After |
|---|---|
| ![A page with a purple gradient title, glowing buttons, invented statistics and cards with coloured left borders](images/before.png) | ![The same page in one blue, with a plain title, one button, a list of lanes and a price table](images/after.png) |

The page on the left was made bad on purpose. Claude cleaned it with this skill in one go. It dropped one fact, the speed of the
closed lane, which was put back by hand; the skill now has a step against that. Both pages are in [examples](examples).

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

## What the rules cover

| Group | Rules | For example |
|---|---|---|
| Words | 1 to 10 | Delete extra text. Buttons name the act. Say what went wrong. |
| Figures | 11 to 14 | Don't invent numbers. Write dates one way. |
| Decoration | 15 to 26 | No coloured left borders. No glows. Badges are for exceptions. |
| Layout | 27 to 36 | One strong anchor. One primary button. Fewer borders. |
| Behaviour | 37 to 46 | The full row is clickable. Nothing fades in. Filters live in the URL. |
| Judgement | 47 to 49 | Critique it, then delete more. |

Read them all in [rules.md](skills/no-ai-slop/references/rules.md). They are useful without Claude too.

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
