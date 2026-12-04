# Lesson data spec (for lessons/*.js)

Each file is plain browser JavaScript (no modules, no imports). It must pass `node --check`.
The site is an Arabic (RTL) German-learning app for Arabic speakers (Syrian/Levantine learners).
Explanations are in clear Modern Standard Arabic; examples and exercises are in German.

**All content must be ORIGINAL**: your own explanations, your own example sentences, your own exercises.
Do not reproduce text, sentences, names, stories or exercise sets from any published textbook
(e.g. Cornelsen "Grammatik aktiv", Menschen, Schritte, Netzwerk). Grammar facts are fine; wording and examples must be yours.
Use varied, natural, everyday German. German must be 100% correct (spelling incl. ä ö ü ß, capitalisation, word order).
Do not use the em dash or en dash characters anywhere; use a normal hyphen "-", a colon or a comma.

## File shape

```js
window.LESSONS = window.LESSONS || [];
window.LESSONS.push(
  { /* lesson */ },
  { /* lesson */ }
);
```

Appendix files use `window.APPENDIX = window.APPENDIX || []; window.APPENDIX.push({...});` with the same fields except `n`, `level`, `group`, `ex` (ex optional).

## Lesson object

```js
{
  n: 5,                          // chapter number (integer, given in your brief), used for ordering
  id: 'modalverben-1',           // unique kebab-case id
  level: 'A1',                   // 'A1' | 'A2' | 'B1'
  group: 'Verben 1',             // exactly one of the group names given in your brief
  de: 'Modalverben: Konjugation und Satzposition',   // German title
  ar: 'الأفعال الناقصة: التصريف ومكانها في الجملة',      // Arabic title
  blocks: [ /* explanation blocks, see below */ ],
  ex: [ /* 8 to 12 exercises, see below */ ]
}
```

## Inline markup (allowed inside any text string of blocks, table cells, `why`, `ar`)

- `[[German text]]` → clickable German span (spoken by TTS, rendered LTR). Use it for EVERY German word/phrase/sentence that appears inside Arabic text or table cells.
- `**bold**`
- `{{-en}}` → highlighted ending/letters (red, LTR). Use for endings, changed vowels, key letters. Can be used inside [[ ]]? NO. Put it outside: `[[mach]]{{-st}}` or write the whole form as `[[du machst]]` and highlight separately in a table cell like `mach{{-st}}`.
- A line break: `\n`
- No raw HTML.

## Blocks (array, rendered in order). Each block is an object with exactly ONE of these keys:

- `{ h: 'عنوان فرعي' }` - subheading
- `{ p: 'نص الشرح ... [[ich gehe]] ...' }` - paragraph
- `{ note: 'معلومة مهمة' }` - teal info box
- `{ warn: 'انتبه: خطأ شائع ...' }` - yellow warning box (use for typical mistakes Arabic speakers make)
- `{ table: { head: ['', 'Singular', 'Plural'], rows: [['ich', 'mach{{-e}}', '...'], ...], search: false } }` - table; cells use inline markup; plain German in cells is fine without [[ ]] but prefer [[ ]] for whole words/sentences so they are clickable. `search: true` only for long reference lists (adds a filter box).
- `{ ex: [ ['Ich kann heute nicht kommen.', 'لا أستطيع المجيء اليوم.'], ... ] }` - example sentences: German + Arabic translation (German here is plain text, auto-clickable).

Aim per lesson: 1 short intro paragraph, the rule(s) with at least one table, 6-12 example sentences, 1-2 warn/note boxes with tips for Arabic speakers, a short summary note. Be thorough: a learner should be able to learn the topic from this alone.

## Exercises (`ex` array, 8-12 per lesson, mix the types)

```js
{ type: 'choice', q: 'Ich ___ heute lange arbeiten.', opts: ['muss', 'musst', 'müssen'], a: 'muss', why: 'مع [[ich]] لا نهاية للفعل الناقص.' }
{ type: 'input',  q: 'Du ___ sehr gut kochen. (können)', a: ['kannst'], why: '...' }
{ type: 'order',  words: ['heute', 'ich', 'Kino', 'gehe', 'ins'], a: ['Heute gehe ich ins Kino.', 'Ich gehe heute ins Kino.'], ar: 'اليوم أذهب إلى السينما.' }
```

- `q`: German sentence with `___` for the gap (exactly three underscores). Optional hint in parentheses at the end.
- `choice`: 2-4 options; `a` must equal one option exactly.
- `input`: `a` is an array of all accepted answers (case-insensitive compare; list ß and ss variants only if both are correct).
- `order`: words in scrambled order (punctuation not included in words); `a` array of all correct full sentences WITH capitalisation and final punctuation; `ar` gives the meaning.
- `why`: short Arabic explanation shown after answering (required for choice/input, optional for order).
- Answers must be unambiguous. Double-check every answer.

## Quality checklist before you finish
1. `node --check <yourfile>` passes.
2. Every lesson has n, id, level, group, de, ar, blocks (>=5), ex (8-12).
3. No em/en dashes. No copied textbook material.
4. Every `choice.a` is in `opts`; every gap `___` appears exactly once in `q`.
5. Read every German sentence once more for correctness.
