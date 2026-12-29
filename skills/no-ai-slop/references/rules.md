# The 49 rules

Every rule has two halves. **Out** is what gives the slop away. **In** is what takes its place. Taking out without putting in leaves a
hole, and a page full of holes looks worse than the slop did. The second half is the work.

All 49 are drawn side by side in [pairs.html](pairs.html); each pair has the number of its rule as an id (`#r15`), and its code can be
taken as a starting point. They show the exchange, not a look to copy. How to put a whole page together is in [compose.md](compose.md).

**[probe]** means `scripts/probe.js` looks for it, **[by eye]** means only a person or a picture can tell.

- [Words](#words) 1–10
- [Figures](#figures) 11–14
- [Decoration](#decoration) 15–26
- [Layout](#layout) 27–36
- [Behaviour](#behaviour) 37–46
- [Judgement](#judgement) 47–49

## Words

**1. Delete extra text.** [by eye, repeats by probe]
- Out: a sentence that says the title, the label or the button again; help text under every field.
- In: the fact the reader would have to ask for: a limit, a price, an hour, a consequence. If there is none, space.
- Example: "Guests. Choose the number of guests that will be staying." → "Guests. The room sleeps 3."

**2. Write plain copy.** [by eye]
- Out: moods and slogans as titles: "A fresh start awaits", "Let's do this!".
- In: the thing as the title, its present state as the second line, the act on the button.
- Example: "Ready when you are" / "Let's do this!" → "Moving date" / "Saturday 14 March" / "Change date".

**3. Delete AI words.** [probe]
- Out: elevate, seamless, unlock, empower, revolutionize, cutting-edge, robust, effortless, supercharge, reimagined, "with precision";
  three adjectives in a row; "not just X, but Y".
- In: what it is, when, for whom, for how much: a noun and a detail that one can check. Cut the word and read the sentence again; if
  nothing is left, write the fact instead.
- Example: "Elevate your mornings with seamless breakfast experiences" → "Breakfast, 7:00 to 10:30. Eggs cooked to order, £9."

**4. Use words customers know.** [probe finds some]
- Out: the builder's vocabulary: node, entity, schema, payload, sync status, internal names of screens.
- In: the answer to the question the customer has: where, when, what do I do. Say it as one would at the counter.
- Example: "State: awaiting collection event" → "In locker 4, by the station door".

**5. No eyebrow labels.** [probe]
- Out: a small line over a heading, often in spaced capitals or a pill.
- In: a title that needs no introduction, and right under it the line that helps to decide: date, place, price.
- Example: "WORKSHOP SERIES / Learn to mend a chair" → "Learn to mend a chair / Four Saturdays from 7 February, £120".
- Fine: breadcrumbs, a category that is a link, the name of a figure over that figure ("Low water" over "6:42").

**6. Skip the greeting.** [probe]
- Out: "Good morning, Tom!", "Welcome back".
- In: the news as the title: what waits, how many, by when. Under it, the list itself.
- Example: "Good morning, Tom! Let's make today great." → "3 deliveries before noon".

**7. Buttons name the act.** [probe]
- Out: Submit, OK, Confirm, Continue, Click here, Learn more.
- In: a verb and its thing, in the words of the page. If money moves, the sum as well. In a dialog, the verb of the question: "Delete
  the file?" has "Delete file", not "Yes".
- Example: "Submit" → "Send application"; "OK" → "Keep my table"; "Pay" → "Pay £24"; "Learn more" → "See the menu".

**8. Avoid unusual characters.** [probe]
- Out: em dashes between thoughts, typed arrows, ticks and stars.
- In: a full stop and a second short sentence; a comma; a colon; words ("from 17 to 18"). Where a sign helps, an icon of the set.
- Example: "Free delivery — always ✓" → "Free delivery on every order."
- Fine: a dash in a range (9–17), a minus, real mathematics.

**9. No separator characters.** [probe]
- Out: dots, bars and slashes between facts.
- In: columns, so that the same fact stands in the same place in every row and can be compared. In a sentence, commas.
- Example: "Oak · 140 cm · 2 drawers" → three columns: wood, width, drawers.
- Fine: `·` as multiplication, a vertical line inside a proper brand name.

**10. Say what went wrong.** [by eye, the emptiest phrases by probe]
- Out: "Something went wrong", "Invalid input", "Error 422".
- In: three things at the place where it happened: what happened, what is still safe, what to do. The button is the way out.
- Example: "Invalid code" / "OK" → "This code ran out at 14:05. Your basket is kept." / "Send a new code".

## Figures

**11. Don't invent numbers.** [probe lists candidates]
- Out: "50,000+ happy customers", "99.9%", "10x", a round score.
- In: one fact that can be checked and helps to decide: price, opening hours, delivery time, year of opening, a named customer with
  their own words. Give it the size the invented one had. A figure has an owner, a date or a source. Never put a vaguer invented claim in
  the place of an invented figure.
- Example: "50,000+ happy plants" → "Repotting from £15, Saturdays 9 to 13".
- In a drawing of the product, sample figures are fine when a note says so once and they add up.

**12. Write dates and numbers one way.** [dates by probe]
- Out: "Jan 4, 2027", "05/01/27" and "Friday" in one column; "£1,250.00", "980 GBP" and "£1.4k" side by side.
- In: one function for dates and one for money, used everywhere. The short form of the reader's country: "4 Jan", the year only when it
  is not this one. The same decimals in one column.
- A weekday with no date stays a weekday: do not work out a date nobody gave, ask.
- Example: "05/01/27, 980 GBP" → "5 Jan, £980.00".

**13. Line up your numbers.** [probe]
- Out: amounts aligned left, digits of different widths.
- In: right edge, `font-variant-numeric: tabular-nums`, equal decimals, a stronger line and a bold total on the same edge.
- Example: the reader sees the largest amount without reading, because it is the longest.

**14. Number only real steps.** [probe finds 01, 02, 03]
- Out: "01 02 03" on reasons, features and cards.
- In: for a plain list, a strong name and one line of fact. Keep the numbers for "How it works", where the order matters, and there make
  them large enough to follow.
- Example: "01 Careful packing" → "Careful packing. Every glass wrapped by hand."
- Fine: numbers that point at marks on a drawing.

## Decoration

**15. No coloured left borders.** [probe]
- Out: a coloured strip down the side of a card, a quote or an alert.
- In: what the colour tried to say, said properly. If it was order: sort by time and put the time first. If it was a kind: a column with
  its name. If it was alarm: one badge on that one row (26). If it was nothing: nothing.
- Example: five jobs with five colours → five jobs in order of time, the hour in bold on the left.

**16. No glows or gradients.** [probe]
- Out: purple to blue, gradient text, blurred blobs, coloured light under a button, glass.
- In: one flat, saturated colour over a large area or on one button, and contrast of size: the price or title much larger.
- Example: a glowing price card → the same card in solid green with the price at 56 px.
- Fine: one small neutral shadow under a sheet that lies over another; a fade at the edge of a scrolling box.

**17. No grid backgrounds.** [probe]
- Out: a lattice of lines or dots behind the first screen.
- In: a plain ground and something real on it: the next departures, the product, a photograph, the calendar with free days.
- Example: "Ferries made simple" on a grid → "Next ferry 14:10" with the two after it.
- Fine: gridlines in a chart.

**18. Emoji are not icons.** [probe]
- Out: emoji before list items and in headings.
- In: one icon set, one size, one line weight, the colour of the text, and only where the icon helps to find the row. Often the better
  exchange is the present value on the right.
- Example: "🔔 Notifications" → a line bell, "Notifications", on the right "Only mentions".
- Fine: what users write.

**19. Never use the sparkles icon.** [probe]
- Out: sparkles or a wand on everything that touches AI; "AI assist".
- In: the act as a word, at the text it changes, with a way back.
- Example: "✨ AI magic" → "Shorten", "Translate to French"; after the click "Undo".

**20. No fake live dots.** [probe]
- Out: a pulsing dot and "Live" beside things that are not live.
- In: time in words, and the act on the one that is happening now.
- Example: a dot on every call → "Started 4 minutes ago" with "Join"; the others "Tomorrow at 9:00".
- Fine: a dot that follows a real connection and goes out when it drops.

**21. No arrows on buttons.** [probe]
- Out: "Get started →", an arrow icon after every link.
- In: the act in words. A chevron belongs to a row that opens a page, an outward arrow to a link that leaves the site, back and next to a
  pager.
- Example: "Explore trips →" → "Choose a trip".

**22. Don't draw your photos.** [by eye]
- Out: gradient sunsets, blobs and vector people where a photograph belongs.
- In: a real photograph, large and cropped to the subject. If there is none, show what the buyer would look for in it: the floor plan, the
  sizes, the material, the menu, the real screen of the software.
- Example: a painted hill for each flat → its floor plan with the rooms and the square metres.
- Fine: a flat drawing that is openly a drawing and holds the facts, such as a vet's free times along the side of a dachshund
  (`compose.md`, part 2).
- Never pass a generated photograph off as a real product, place or person.

**23. Beige is the new slop.** [probe] *brand choice: on an existing product report and ask*
- Out: cream ground, serif headline, terracotta accent, because everything has it.
- In: a colour the subject already has, used over a large area: the green of a court, the yellow of a moving van, the blue of a pool,
  black for a cinema. Or plain white, with the colour in one place.
- Example: a climbing hall on cream → black on orange, "Open until 23:00".

**24. Change the default font and icons.** [probe] *brand choice: on an existing product report and ask*
- Out: Inter, Roboto or Geist with Lucide, straight out of the box.
- In: a face by the character of the subject, at most two, loaded with the page so that everybody sees the same. Free ones to start from:
  signs and timetables Overpass, Barlow; tools and forms Public Sans, IBM Plex Sans, Atkinson Hyperlegible; shops and events
  Bricolage Grotesque, Familjen Grotesk; reading Newsreader, Literata. Icons whose lines are as thick as the letters: Phosphor, Tabler,
  Material Symbols in a fitting weight.
- Example: a bookbinder in Inter → the titles in a book face, with icons of thread and paper.

**25. Use colour only for meaning.** [by eye]
- Out: a different colour for every icon, category or card.
- In: ink for what matters, grey for the rest, and one colour for one state: late, wrong, good or chosen. Then a glance finds it.
- Example: six plants with six colours → six in ink, "Water today" in red.

**26. Badges are for exceptions.** [probe counts them]
- Out: a pill in every row: Delivered, Delivered, On time.
- In: the usual state as a plain fact with its date ("Arrives 24 Dec"). A badge on the one that needs somebody, with the reason beside it.
  If more than about a quarter of the rows have one, they say nothing.
- Example: "On time" five times → five dates, and one "Late" with "now 29 Dec, was 24 Dec".

## Layout

**27. One strong visual anchor.** [by eye]
- Out: title, text, buttons and picture all of middling weight; a flat coloured band with a medium title.
- In: one thing at least three times larger than the next, that shows the subject itself: a photograph, the content as a picture, the one
  figure people come for. Then let everything else be small and quiet.
- Example: a tide page with four equal cards → "Low water 6:42" across the screen, over the curve of the day.

**28. One primary button.** [probe]
- Out: two or three filled buttons side by side; the same call in header, hero and corner at once.
- In: a hierarchy of three: filled for the act the screen is for, grey for the helpful ones, a text link for the rare. The filled one
  stands last in the row and is the widest.
- Example: three black buttons → "Download" and "Copy" in grey, "Send invoice" filled.
- Fine: the same button once in each row of a short list.

**29. Keep every page the same width.** [compare `headingEdges` of the pages]
- Out: the content column jumps between pages or tabs.
- In: one container for the whole product, written once. Long text takes a narrower measure inside it, from the same left edge, and the
  free side carries facts, a contents list or a picture.

**30. Align everything exactly.** [headings by probe, the rest by eye]
- Out: heading, labels, fields and button begin at slightly different points.
- In: one left edge for all of it. If rows have icons, a second edge for all the texts. Labels and values share a baseline. The text of the
  header stands on the edges of the page.
- Check: draw a vertical line through the picture.

**31. Group related things.** [by eye]
- Out: every gap the same, a long form with no parts.
- In: 8 px inside a group, 32 px or more between groups, and a heading that names each. Things that are answered together stand together:
  street, postcode, town.

**32. Use fewer borders.** [probe finds frames in frames]
- Out: a line under everything, a card inside a card inside a panel.
- In: space and a bold heading separate groups. One thin line between rows of one list. One tinted block for the one part that differs,
  such as the total.

**33. Match nested corners.** [probe]
- Out: a 20 px picture in a 20 px card with 8 px between them.
- In: inner radius = outer radius less the gap: `--r: 20px; --gap: 8px; border-radius: calc(var(--r) - var(--gap))`. When the gap is
  larger than the outer radius, each has its own.

**34. Don't squeeze text.** [probe]
- Out: three narrow columns with four words in a line; a label broken over three lines beside an empty field.
- In: the name and its explanation on the full width, the control at the end of the same row and only as wide as its longest value. On a
  phone, one under the other. At least 25 characters in a line.

**35. Use fewer font sizes.** [probe]
- Out: seven sizes in one card, small print at 11 px.
- In: three or four on a screen, for example 32, 20, 16 and 14, and nothing smaller. A landing page may add one or two display sizes. Order comes from weight (bold against regular) and
  from ink against grey. Before enlarging small print, ask whether it is needed.

**36. Show logos, skip the names.** [by eye]
- Out: a famous logo with its name and "Integration" printed under it.
- In: the logos alone, larger, of equal optical weight, on equal tiles, with the name for screen readers. The freed space takes more of
  them.
- Fine: little-known brands, and lists people search by name.

## Behaviour

**37. Make the full row clickable.** [probe]
- Out: only the underlined name in the row is a link.
- In: the whole row is one real link, at least 48 px high, with a chevron at the end. If a row has two acts, the second is a button of its
  own on the right.

**38. Highlight rows on hover.** [by eye, hover it]
- Out: a clickable row that does not react, or text that jumps.
- In: a quiet plate behind the row, a little wider than its text, and the same for the keyboard:
  `.row { margin: 0 -12px; padding: 12px; border-radius: 8px } .row:hover, .row:focus-visible { background: #eef0f2 }`.
  Rows that lead nowhere stay still.

**39. Never nest modals.** [by eye]
- Out: a dialog that opens a dialog.
- In: the same window changes its content and gets a way back; or the small thing opens in place, inside the form; or the whole task is a
  page.
- Example: "New event" over "Add guests" over "Create group" → one window: "Back", "New group", "Add group".

**40. No layout shift.** [probe finds pictures without a size]
- Out: the button moves when the picture or a message arrives.
- In: the room is there from the start: `width` and `height` or `aspect-ratio` on every picture, a line kept for the message under a field,
  a price that is as wide while loading.

**41. Use one skeleton.** [by eye, slow the network]
- Out: a spinner, then grey boxes, then other grey boxes, then the page.
- In: one placeholder in the shape of the content: the same rows, the same heights, the real title already there. Show it only when loading
  takes longer than about 300 ms. Spinners are for a button at work.

**42. Fix your scrollbar.** [probe finds a page wider than the screen]
- Out: the page jumps sideways when a list grows; a thick bar inside a card; a hidden bar with hidden content.
- In: `scrollbar-gutter: stable; scrollbar-width: thin`, and a last row that is cut in half, so that one sees there is more.

**43. No toast for the obvious.** [probe finds the library]
- Out: "Success! Setting updated" after a switch the user has just seen move.
- In: the thing itself changes: the switch moves, the row gets its new value. Keep the message for what cannot be seen (it failed, it
  happens later, it can be undone), and give it an act: "Order deleted. Undo".

**44. Stop fading everything in.** [probe]
- Out: sections that appear as one scrolls; a page that is blank until it animates.
- In: everything is there at once. Spend the motion on cause and effect: a panel that grows out of its button in 150 to 200 ms, a row that
  moves to its new place. A drawing may play once. Respect reduced motion.

**45. Keep filters in the URL.** [by eye: filter, reload]
- Out: reload and the filter is gone; a shared link shows another list.
- In: filters, search, tab and page in the query string; chips that show what is on and take it off; the number of results; back undoes the
  last one.
- Example: `/walks` → `/walks?dogs=yes&max=8km`.

**46. Put controls next to what they change.** [by eye]
- Out: one "Edit" at the top of the page; the currency in the footer.
- In: each value with its own quiet button at the end of its row, named by the act: "Change", "Replace", "Add". The filter over its list,
  the unit at the figure.

## Judgement

**47. Critique it, then delete more.** [by eye]
- Out: filters over a dozen rows, the third line in every row, a second way to the same place.
- In: give the room to what is left: larger names, the one value people compare, more air between rows. Stop when removing the next thing
  would lose a fact or an act.

**48. Study real apps.** [by eye]
- Out: a layout made up from nothing for a task that has been solved many times.
- In: the structure people know, in the look of this product. Checkout: label over the field, total beside its sum, one wide button at the
  end. Settings: name and explanation on the left, control on the right. Table: names left, figures right, total last. Booking: date, then
  time, then price on the button. Inbox: who, what, when. Look at two good real ones before drawing.

**49. Make it feel like one app.** [by eye, pages side by side]
- Out: the title centred here and left there, rows of 40 and 56 px, three shapes of button.
- In: decide once and write down: the place and size of the title, the row height, one button in two weights, one radius, one way to write a
  date. Build the second screen from the parts of the first, then put them side by side.
