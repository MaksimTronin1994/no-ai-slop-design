# The 49 rules

Each rule: what gives it away, what to do instead, and what is fine. **[probe]** means `scripts/probe.js` looks for it,
**[by eye]** means only a person or a picture can tell.

- [Words](#words) 1–10
- [Figures](#figures) 11–14
- [Decoration](#decoration) 15–26
- [Layout](#layout) 27–36
- [Behaviour](#behaviour) 37–46
- [Judgement](#judgement) 47–49

## Words

**1. Delete extra text.** [by eye, repeats by probe]
Tell: a sentence under a title that says the title again, help text under every field, "Clicking this button will start your
export". Do: keep a second line only for a fact the reader needs: a unit, a limit, a consequence, a date.
Example: "Dates / Only transactions inside this range will be included" becomes "Dates".

**2. Write plain copy.** [by eye]
Tell: "Room to breathe" over a storage meter, "Goodbye, clutter!" over the trash, a button that says "Let's go!".
Do: a title names the thing ("Storage", "Trash"), a button says what it does ("Add storage").

**3. Delete AI words.** [probe]
Tell: elevate, seamless, unlock, empower, revolutionize, cutting-edge, robust, effortless, supercharge, game-changing,
"reimagined", "with precision"; three adjectives in a row; "not just X, but Y". Do: cut the word and read the sentence again.
If nothing is left, the sentence said nothing. "Elevate your payroll" becomes "Payroll".

**4. Use words customers know.** [probe finds some]
Tell: the builder's vocabulary on the screen: module, layer, schema, entity, sync status, "Obstruction detected", internal
names of screens. Do: say it as the customer would to a colleague: "Blocked by a chair", "Battery: 5 minutes left".

**5. No eyebrow labels.** [probe]
Tell: a small line, often in spaced capitals or a pill, over a heading. Do: the title stands alone. If the small line holds a
fact, move the fact into the sentence under the title. Fine: breadcrumbs, a category that is a link.

**6. Skip the greeting.** [probe]
Tell: "Welcome back, Anna 👋", "Good morning". Do: begin with the matter: today's jobs, the balance, the list.

**7. Buttons name the act.** [probe]
Tell: Submit, OK, Confirm, Continue, Click here, Learn more. Do: verb and thing: "Send invite", "Save dates", "Archive class".
In a dialog the button repeats the verb of the question: "Delete the file?" has "Delete file", not "Yes".

**8. Avoid unusual characters.** [probe]
Tell: em dashes between thoughts, typed arrows (→), ticks (✓), stars (★). Do: a full stop, a comma, a colon. "From 17 to 18",
not "17 → 18". Where a sign is needed, use an icon of the set. Fine: a dash in a range (9–17), a minus, real mathematics.

**9. No separator characters.** [probe]
Tell: "2 beds · 64 m² · Floor 3", "Terms | Privacy", bullets between facts. Do: columns or space; in a sentence, commas.
Fine: `·` as multiplication, a vertical line inside a proper brand name.

**10. Say what went wrong.** [by eye, the emptiest phrases by probe]
Tell: "Something went wrong", "Invalid input", "Error 422". Do: what happened, what is still safe, what to do now, at the place
where it happened, and let the button be the way out. "Your card expired in November. Pay with another card." / "Change card".

## Figures

**11. Don't invent numbers.** [probe lists candidates]
Tell: "10,000+ happy customers", "99.9% uptime", "10x faster", a round testimonial score. Do: a figure has an owner, a date or a
source, or it goes. In a product drawing, sample figures are fine when a note says once that they are sample data, and when
they add up. Never replace an invented figure with a vaguer invented claim.

**12. Write dates and numbers one way.** [dates by probe]
Tell: "Jan 4, 2027", "01/05/27" and "Friday" in one column; "$1,250.00", "980 USD" and "$1.4k" side by side. Do: one format for
each kind, everywhere, from one function. Follow the reader's country.

**13. Line up your numbers.** [probe]
Tell: amounts aligned left, digits of different widths. Do: right-aligned, `font-variant-numeric: tabular-nums`, the same
number of decimals, the total under them on the same edge.

**14. Number only real steps.** [probe finds 01, 02, 03]
Tell: "01 02 03" on features, reasons or cards. Do: numbers only where the order matters ("How it works"), or where they point
at marks on a drawing. Everything else is a plain list.

## Decoration

**15. No coloured left borders.** [probe]
Tell: a coloured strip down the left of a card, quote or alert. Do: nothing, usually. A list needs its text; a quote needs its
quotation marks; one exceptional row gets a badge (rule 26).

**16. No glows or gradients.** [probe]
Tell: purple to blue buttons, gradient text, blurred blobs, coloured light under a button, glass panels. Do: one flat colour.
A sheet that lies over another may have one small neutral shadow. Fine: a fade at the edge of a scrolling box.

**17. No grid backgrounds.** [probe]
Tell: a lattice of lines or dots behind the hero, often fading out. Do: a plain ground. Fine: gridlines in a chart.

**18. Emoji are not icons.** [probe]
Tell: 💰 🚀 🔥 as list icons or in headings. Do: one icon set in the colour of the text, or no icon. Fine: what users write.

**19. Never use the sparkles icon.** [probe]
Tell: ✨ or a wand on everything that touches AI. Do: name the act: "Summarize", "Shorten". No icon needed.

**20. No fake live dots.** [probe]
Tell: a pulsing green dot beside things that are not live, "Live" on static data. Do: say it in words: "Started 4 minutes ago",
"Updated at 14:20". Fine: a dot that follows a real connection and goes out when it drops.

**21. No arrows on buttons.** [probe]
Tell: "Get started →", an arrow icon after every link. Do: the words alone. Fine: a chevron on a row that opens, an outward
arrow icon on a link that leaves the site, back and next in a pager.

**22. Don't draw your photos.** [by eye]
Tell: gradient sunsets, blobs and grey landscapes where a photograph of the real thing belongs; vector people. Do: a real
photograph, or no picture and a layout that does not need one. Do not generate a photograph of a real product, place or person
and pass it off as real. A software product is drawn from its actual screens.

**23. Beige is the new slop.** [probe] *brand choice: report and ask*
Tell: cream ground, serif headline, terracotta accent, chosen because everything has it. Do: a colour that comes from the
subject: a pool is blue, a hardware shop may be red. White is a fair choice too.

**24. Change the default font and icons.** [probe] *brand choice: report and ask*
Tell: Inter and Lucide straight out of the box. Do: a face and an icon set that suit the subject, and at most two faces.

**25. Use colour only for meaning.** [by eye]
Tell: a different colour for every icon, category or card. Do: ink and grey for the usual; colour for the one that is late, wrong,
good or chosen. Then one glance finds it.

**26. Badges are for exceptions.** [probe counts them]
Tell: a pill in every row: Delivered, Delivered, On time. Do: usual states in plain words ("Arrives Dec 24"), a badge for the one
row that needs somebody ("Delayed"). If more than about a quarter of the rows have one, they say nothing.

## Layout

**27. One strong visual anchor.** [by eye]
Tell: title, text, buttons, badges and picture all of middling weight. Do: one large picture or one large title leads the first
screen and nothing else on it comes near. It shows the subject itself, not a decoration.

**28. One primary button.** [probe]
Tell: two filled buttons side by side; the same call to action in header, hero and corner at once. Do: one filled button for the
act the screen is for, the rest quiet: grey, outline or a link.

**29. Keep every page the same width.** [compare `headingEdges` of the pages]
Tell: the content column jumps between pages or tabs. Do: one container width for the whole product. Narrow text sits inside it,
from the same left edge.

**30. Align everything exactly.** [headings by probe, the rest by eye]
Tell: heading, labels, fields and button begin at slightly different points; an icon or a bordered box pushes its text out by a
few pixels. Do: one left edge. Measure it. Text in a header lines up with text in the body.

**31. Group related things.** [by eye]
Tell: every gap the same, a long form with no parts. Do: small space inside a group, clearly larger between groups, a short
heading over each group of a long form.

**32. Use fewer borders.** [probe finds frames in frames]
Tell: a line under everything, a card inside a card inside a panel. Do: space and headings separate groups. Keep thin lines
between rows of one list. No frame inside a frame.

**33. Match nested corners.** [probe]
Tell: a 16 px picture in a 16 px card with 8 px of padding. Do: inner radius = outer radius less the gap between them. When the
gap is larger than the outer radius, each has its own.

**34. Don't squeeze text.** [probe]
Tell: three narrow columns with four words in a line, a label broken over three lines beside an empty field. Do: at least about
25 characters in a line; put the text under its neighbour or cut it.

**35. Use fewer font sizes.** [probe]
Tell: seven sizes in one card, small print at 11 px. Do: three or four on a screen; weight, colour and space do the rest. Nothing
to be read under 14 px on the web, and see the trap about small text: first ask whether the line should exist.

**36. Show logos, skip the names.** [by eye]
Tell: a famous logo with its name printed under it. Do: the logo alone, with the name for screen readers. Fine: little-known
brands, and lists people search by name.

## Behaviour

**37. Make the full row clickable.** [probe]
Tell: only the name in the row is a link. Do: the whole row is the target, with a chevron if it opens a page. Real links, so that
opening in a new tab works. If a row has several actions, they are separate buttons.

**38. Highlight rows on hover.** [by eye, hover it]
Tell: a clickable row that does not react, or text that jumps. Do: a quiet plate behind the whole row, slightly wider than its
text; nothing moves. Rows that lead nowhere do not light up. Keyboard focus is as visible.

**39. Never nest modals.** [by eye]
Tell: a dialog that opens a dialog. Do: the next step replaces the content of the first one, or it is a page.

**40. No layout shift.** [probe finds pictures without a size]
Tell: the button moves when the picture or a message arrives. Do: width and height on every picture, room kept for messages and
results.

**41. Use one skeleton.** [by eye, slow the network]
Tell: a spinner, then grey boxes, then other grey boxes, then the page. Do: one placeholder in the shape of the content, from
first moment to last. Spinners are for a button at work.

**42. Fix your scrollbar.** [probe finds a page wider than the screen]
Tell: the page jumps sideways when a list grows, a thick bar inside a card, a hidden bar with hidden content. Do:
`scrollbar-gutter: stable`, a thin quiet bar, and a visible sign that there is more to the side.

**43. No toast for the obvious.** [probe finds the library]
Tell: "Success! Setting updated" after a switch the user has just seen move. Do: the thing itself shows the change. A message is
for what cannot be seen: it failed, it happens later, it can be undone.

**44. Stop fading everything in.** [probe]
Tell: sections that appear as one scrolls, a page that is blank until it animates. Do: everything is there at once. Motion only
explains a change the user caused. A drawing may play once. Respect reduced motion.

**45. Keep filters in the URL.** [by eye: filter, reload]
Tell: reload and the filter is gone, a shared link shows another list. Do: filters, search, tab and page in the query string; back
undoes them.

**46. Put controls next to what they change.** [by eye]
Tell: an "Edit" at the top of the page for a field at the bottom, currency in the footer. Do: "Change" beside the plan, the filter
over its list, the switch at the price.

## Judgement

**47. Critique it, then delete more.** [by eye]
When it looks finished, take away once more: filters over a dozen rows, the third line in every row, a second way to the same
place. Stop when removing the next thing would lose a fact or an action.

**48. Study real apps.** [by eye]
Before drawing a checkout, a table or a settings page, look at two good real ones. Take the structure, not the look: label over the
field, total beside its amount, one wide button at the end.

**49. Make it feel like one app.** [by eye, pages side by side]
Tell: the title centred here and left there, rows of 40 and 56 px, three shapes of button. Do: put screens side by side: title in the
same place, one row height, one button, one way to write a date.
