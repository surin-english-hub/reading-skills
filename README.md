# English Reading Skills · 21-402-071-105

Course website for **English Reading Skills (ทักษะการอ่านภาษาอังกฤษ)**, English for Communication, RMUTI Surin · Semester 2/2569.
Static site for GitHub Pages: plain HTML, CSS and JavaScript, no build step.

## Structure

```
index.html              Home: this week, coming up, 16-week map, ER Log, presentations, assessment, AI rule
weeks/week-03.html      Week 3 · Unit 2 Read Fast, Find Fast
weeks/week-04.html      Week 4 · Unit 3 Read for Fun, Read to Learn (symbols and history of RMUTI Surin)
weeks/week-04-practice.html  Week 4 extra practice: word cards, clues, timeline, short writing
assets/css/lesson.css   Lesson-page styles (use for Week 4 and later)
assets/js/lesson.js     Word bank, flashcards, listening and self-check activities (use for Week 4 and later)
assets/js/week-04-words.js  Week 4 word list, used by both pages
assets/css/site.css     Shared styles (textbook palette and type)
assets/js/characters.js Ploy, Fon, Tew, Detective Ploy and the elephant (inline SVG)
assets/js/site.js       Thai on/off toggle, avatars, safe localStorage
```

## Weekly update

1. In `index.html`, change `const NOW = 4;` to the current week.
2. Update the **This week** and **Coming up** blocks.
3. Copy `weeks/week-04.html` to `weeks/week-NN.html`, edit it, and add the link to the week's row in the `W` list.

## Add narrated audio

Put the MP3 in `assets/audio/`, then fill in `data-audio` on that reading, for example
`<div class="listen" data-listen="artB" data-audio="../assets/audio/w4-reading-b.mp3" data-times="0,3.5,…">`.
`data-times` is optional: the start second of every h3, h4 and p, in order. It lights up each paragraph with the voice.
If the text or the recording changes, update the times too.
While it is empty, the page uses the phone's own English voice.

## Rules for this public site

- No answer keys, no student scores, no student names or IDs.
- Practice activities are self-check only. Nothing is recorded or sent.
- Graded quizzes stay in Microsoft Forms. Their links go in Teams, not here.
- Colours, fonts and characters follow the course textbook style guide.

## Publish

Settings → Pages → Deploy from a branch → `main` / root.
