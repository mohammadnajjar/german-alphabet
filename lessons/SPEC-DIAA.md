# Spec: summaries of Diaa Abdullah's A1 videos (lessons/diaa-a1-*.js)

The site links to the YouTube playlist "دقائق ألمانية مع ضياء" (Diaa Abdullah, German for Arabic speakers).
For each A1 video we show: the embedded video, a link, an Arabic **summary of what Diaa teaches in that video**,
links to related pages on our site, and a few quick exercises.

Input: machine transcripts (faster-whisper, Arabic, Syrian dialect) in
`C:\Users\DELL\AppData\Local\Temp\claude\2141a4b0f6655ed7\b0dfe47d-b889-4d85-9a3b-55487b3db93e\scratchpad\transcripts\NNN.txt`
(first line: `# index | videoId | title`, then `[mm:ss] text`). The transcripts are noisy: German words are often
misheard or written in Arabic letters. Reconstruct the intended German carefully from context. NEVER invent topics
the video does not cover. If a passage is unintelligible, skip it. Do not quote long stretches of the transcript:
summarise in your own clear words.

## File shape (plain browser JS, must pass `node --check`)

```js
window.DIAA = window.DIAA || [];
window.DIAA.push({ ... }, { ... });
```

## Entry

```js
{
  id: 'diaa-06',            // 'diaa-' + 2-digit Diaa number
  n: 6,                     // Diaa's own lesson number from the title (e.g. "(13)" -> 13). NOT the playlist index.
  vid: 'V3TWCxk2sRo',       // video id from the transcript header
  dur: 842,                 // duration in seconds (given in your brief)
  de: 'Sich vorstellen',    // short German topic
  ar: 'التعريف بالنفس',      // clean Arabic title
  blocks: [ ... ],          // the summary (see below)
  related: ['lesson:personalpronomen', 'grammar:intro'],  // 1-4 links, ONLY ids from the allowed list
  ex: [ ... ]               // 4-6 quick exercises on what the video teaches (same format as lessons/SPEC.md)
}
```

Blocks and inline markup: exactly as in `lessons/SPEC.md` (h, p, note, warn, table, ex; [[German]], **bold**, {{x}}, \n; no HTML).
Recommended summary structure:
1. `{ p: 'في هذا الدرس يشرح ضياء ...' }` - 2-3 sentences: what the video covers.
2. `{ h: 'أهم النقاط' }` then one `{ p: '• ...\n• ...' }` with the key points in order (with timestamps like (03:20) for the main parts).
3. Tables for rules or word lists that Diaa presents (correct German, with Arabic).
4. `{ ex: [...] }` with the main example sentences/words from the video (corrected German + Arabic).
5. `{ note: ... }` tips Diaa gives, and/or `{ warn: ... }` common mistakes he mentions.

Allowed `related` ids:
- `lesson:<id>` from the list in `scratchpad\ids.txt` (lines starting with `lesson:`), `app:<id>` from the same file.
- `grammar:intro|fragen|wortarten|pronomen|konj|kasus|genus|plural|wb|adj|ws|basics`
  (Grammar tab sub-sections: introductions, 29 key questions, parts of speech, pronouns, conjugation, cases+possessives,
  gender rules, -el plurals, dictionary, adjective declension, vocabulary: numbers/days/months/colours/family/opposites, basics: states/IPA/letters).
- `letters:` (alphabet tab), `phonetics:` (pronunciation rules tab), `vocab:`, `dictionary:`.

Rules: German 100% correct. No em/en dashes. Arabic clear (MSA, a little Levantine flavour is fine).
Before finishing: `node --check` your file and re-read every German string.
