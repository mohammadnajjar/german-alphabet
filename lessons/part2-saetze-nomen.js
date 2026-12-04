window.LESSONS = window.LESSONS || [];
window.LESSONS.push(

  /* ===================== 10: W-Fragen ===================== */
  {
    n: 10,
    id: 'w-fragen',
    level: 'A1',
    group: 'Sätze und Fragen',
    de: 'W-Fragen: wer, was, wo, wann ...',
    ar: 'أسئلة الاستفهام: مَن، ماذا، أين، متى ...',
    blocks: [
      { p: 'نسمّي في الألمانية الأسئلة التي تبدأ بأداة استفهام **W-Fragen** لأن معظم أدوات الاستفهام تبدأ بحرف **W**: [[wer]]، [[was]]، [[wo]]، [[wann]]... هذا السؤال لا يُجاب عنه بـ [[ja]] أو [[nein]]، بل بمعلومة: مكان، زمن، شخص، سبب، عدد.' },
      { h: 'أدوات الاستفهام الأساسية' },
      { table: { head: ['W-Wort', 'المعنى', 'مثال'], rows: [
        ['[[wer]]', 'مَن (شخص)', '[[Wer ist das?]]'],
        ['[[was]]', 'ماذا / ما (شيء)', '[[Was machst du am Abend?]]'],
        ['[[wie]]', 'كيف / ما (الاسم)', '[[Wie heißt du?]]'],
        ['[[wo]]', 'أين (مكان ثابت)', '[[Wo wohnst du?]]'],
        ['[[woher]]', 'من أين (المصدر)', '[[Woher kommst du?]]'],
        ['[[wohin]]', 'إلى أين (الاتجاه)', '[[Wohin fährst du im Sommer?]]'],
        ['[[wann]]', 'متى', '[[Wann beginnt der Kurs?]]'],
        ['[[warum]]', 'لماذا', '[[Warum lernst du Deutsch?]]'],
        ['[[wie viel]]', 'كم (لشيء لا يُعدّ أو للسعر)', '[[Wie viel kostet das Brot?]]'],
        ['[[wie viele]]', 'كم (لأشياء تُعدّ، بعدها جمع)', '[[Wie viele Geschwister hast du?]]'],
        ['[[wie lange]]', 'كم من الوقت / إلى متى', '[[Wie lange dauert der Film?]]'],
        ['[[welcher]] / [[welche]] / [[welches]]', 'أيّ (اختيار من مجموعة)', '[[Welche Farbe magst du?]]']
      ], search: false } },
      { h: 'ترتيب الكلمات: الفعل في الموقع الثاني' },
      { p: 'القاعدة ثابتة: أداة الاستفهام في **الموقع 1**، ثم **الفعل المصرَّف في الموقع 2**، ثم **الفاعل**، ثم باقي الجملة. وفي النهاية علامة استفهام.' },
      { table: { head: ['الموقع 1: W-Wort', 'الموقع 2: الفعل', 'الفاعل', 'الباقي'], rows: [
        ['[[Wo]]', '[[arbeitet]]', '[[dein Vater]]', '?'],
        ['[[Was]]', '[[kocht]]', '[[ihr]]', '[[heute]]?'],
        ['[[Wann]]', '[[kommt]]', '[[der Bus]]', '?'],
        ['[[Wie lange]]', '[[wohnst]]', '[[du]]', '[[schon hier]]?'],
        ['[[Welchen Film]]', '[[sehen]]', '[[wir]]', '[[heute Abend]]?']
      ], search: false } },
      { ex: [
        ['Wer hat meinen Kuli?', 'مع مَن قلمي؟'],
        ['Was trinkst du zum Frühstück?', 'ماذا تشرب على الفطور؟'],
        ['Wie geht es deiner Mutter?', 'كيف حال أمك؟'],
        ['Wo ist die Apotheke?', 'أين الصيدلية؟'],
        ['Woher kommt deine Nachbarin?', 'من أين جارتك؟'],
        ['Wohin gehst du nach dem Unterricht?', 'إلى أين تذهب بعد الدرس؟'],
        ['Wann hast du Geburtstag?', 'متى عيد ميلادك؟'],
        ['Warum kommst du so spät?', 'لماذا تأتي متأخرًا هكذا؟'],
        ['Wie viele Zimmer hat die Wohnung?', 'كم غرفة في الشقة؟'],
        ['Welcher Zug fährt nach Köln?', 'أيّ قطار يذهب إلى كولونيا؟']
      ] },
      { warn: 'خطأ شائع عند العرب: وضع الفاعل قبل الفعل كما في العامية ("وين إنت ساكن؟"). في الألمانية هذا خطأ: ✗ [[Wo du wohnst?]] ✓ [[Wo wohnst du?]]. بعد أداة الاستفهام يأتي الفعل مباشرة.' },
      { warn: 'لا تخلط بين [[wo]] و[[woher]] و[[wohin]]: [[wo]] للمكان الذي أنت فيه ([[Wo bist du?]] - في البيت)، [[woher]] لمكان القدوم ([[Woher kommst du?]] - من سوريا)، [[wohin]] لمكان الذهاب ([[Wohin gehst du?]] - إلى السوق). العربية تستعمل "وين" للثلاثة، أما الألمانية فتفرّق بينها.' },
      { note: '[[wie viel]] + مفرد لا يُعدّ: [[Wie viel Zeit hast du?]] [[Wie viel Geld brauchst du?]]\n[[wie viele]] + جمع: [[Wie viele Kinder hast du?]]\nانتبه: في العربية نقول "كم ولدًا" بالمفرد، أما في الألمانية فبعد [[wie viele]] يأتي الاسم دائمًا **جمعًا**.' },
      { note: '[[welch-]] يأخذ نهاية تشبه أداة التعريف: [[der Bus]] ← [[welcher Bus]]، [[die Straße]] ← [[welche Straße]]، [[das Buch]] ← [[welches Buch]]، [[die Bücher]] ← [[welche Bücher]].' },
      { note: '**الخلاصة:** W-Wort (موقع 1) + فعل مصرَّف (موقع 2) + فاعل + باقي الجملة + ؟ - والجواب معلومة، لا [[ja]] ولا [[nein]].' }
    ],
    ex: [
      { type: 'choice', q: '___ kommst du? - Aus Syrien.', opts: ['Wo', 'Woher', 'Wohin'], a: 'Woher', why: 'الجواب [[aus Syrien]] يدل على مكان القدوم، لذلك نسأل بـ [[woher]].' },
      { type: 'choice', q: '___ fährst du am Wochenende? - Nach Hamburg.', opts: ['Wo', 'Woher', 'Wohin'], a: 'Wohin', why: 'الجواب [[nach Hamburg]] اتجاه وحركة، فنستعمل [[wohin]].' },
      { type: 'choice', q: '___ Kinder hast du? - Zwei.', opts: ['Wie viel', 'Wie viele', 'Wie lange'], a: 'Wie viele', why: 'الأولاد يُعدّون والاسم بعدها جمع [[Kinder]]، لذلك [[wie viele]].' },
      { type: 'input', q: '___ heißt deine Lehrerin? - Frau Becker.', a: ['Wie'], why: 'نسأل عن الاسم بـ [[Wie heißt ...?]]، وليس [[Was heißt]].' },
      { type: 'input', q: '___ beginnt das Spiel? - Um acht Uhr.', a: ['Wann'], why: 'الجواب وقت، فنسأل بـ [[wann]].' },
      { type: 'choice', q: 'Warum ___ du so müde?', opts: ['bist', 'ist', 'sind'], a: 'bist', why: 'الفعل في الموقع الثاني ويتصرف مع الفاعل [[du]]: [[du bist]].' },
      { type: 'choice', q: '___ Bus fährt zum Bahnhof?', opts: ['Welcher', 'Welche', 'Welches'], a: 'Welcher', why: '[[der Bus]] مذكر، فنقول [[welcher Bus]].' },
      { type: 'input', q: '___ ist das? - Das ist mein Bruder Sami.', a: ['Wer'], why: 'الجواب شخص، فنسأل بـ [[wer]].' },
      { type: 'choice', q: '___ kostet die Jacke? - 49 Euro.', opts: ['Wie viel', 'Wie viele', 'Wann'], a: 'Wie viel', why: 'للسؤال عن السعر نقول [[Wie viel kostet ...?]] بلا اسم جمع بعدها.' },
      { type: 'order', words: ['du', 'wohnst', 'wo'], a: ['Wo wohnst du?'], ar: 'أين تسكن؟' },
      { type: 'order', words: ['lernst', 'warum', 'Deutsch', 'du'], a: ['Warum lernst du Deutsch?'], ar: 'لماذا تتعلم الألمانية؟' },
      { type: 'order', words: ['wohnt', 'schon', 'ihr', 'in Berlin', 'wie lange'], a: ['Wie lange wohnt ihr schon in Berlin?'], ar: 'منذ متى تسكنون في برلين؟' }
    ]
  },

  /* ===================== 11: Ja/Nein-Fragen ===================== */
  {
    n: 11,
    id: 'ja-nein-fragen',
    level: 'A1',
    group: 'Sätze und Fragen',
    de: 'Ja/Nein-Fragen und Antworten: ja, nein, doch',
    ar: 'أسئلة نعم/لا والإجابة عنها: ja و nein و doch',
    blocks: [
      { p: 'السؤال الذي جوابه [[ja]] أو [[nein]] لا يحتاج أداة استفهام. نصنعه بطريقة بسيطة: نضع **الفعل المصرَّف في الموقع الأول**، ثم الفاعل. ويرتفع الصوت في آخر السؤال.' },
      { h: 'تكوين السؤال' },
      { table: { head: ['جملة خبرية', 'سؤال نعم/لا'], rows: [
        ['[[Du sprichst Arabisch.]]', '[[Sprichst du Arabisch?]]'],
        ['[[Ihr habt morgen Zeit.]]', '[[Habt ihr morgen Zeit?]]'],
        ['[[Der Laden ist offen.]]', '[[Ist der Laden offen?]]'],
        ['[[Sie können mir helfen.]]', '[[Können Sie mir helfen?]]'],
        ['[[Du rufst mich an.]]', '[[Rufst du mich an?]]']
      ], search: false } },
      { table: { head: ['الموقع 1: الفعل', 'الفاعل', 'الباقي'], rows: [
        ['[[Trinkst]]', '[[du]]', '[[Tee]]?'],
        ['[[Arbeitet]]', '[[deine Frau]]', '[[auch hier]]?'],
        ['[[Seid]]', '[[ihr]]', '[[fertig]]?'],
        ['[[Möchten]]', '[[Sie]]', '[[etwas trinken]]?']
      ], search: false } },
      { note: 'في العربية يكفي تغيير نبرة الصوت أو إضافة "هل": "بتحكي عربي؟" / "هل تتكلم العربية؟". في الألمانية يجب **تقديم الفعل**: ✗ [[Du sprichst Arabisch?]] (مقبولة فقط في الكلام للتعجب) ✓ [[Sprichst du Arabisch?]].' },
      { h: 'الإجابة: ja، nein، doch' },
      { table: { head: ['نوع السؤال', 'الجواب بالإيجاب', 'الجواب بالنفي'], rows: [
        ['سؤال مثبت:\n[[Hast du Hunger?]]', '[[Ja, ich habe Hunger.]]', '[[Nein, ich habe keinen Hunger.]]'],
        ['سؤال منفي:\n[[Hast du keinen Hunger?]]', '**[[Doch]]**[[, ich habe Hunger.]]', '[[Nein, ich habe keinen Hunger.]]'],
        ['سؤال منفي:\n[[Kommst du nicht mit?]]', '**[[Doch]]**[[, ich komme mit.]]', '[[Nein, ich komme nicht mit.]]']
      ], search: false } },
      { p: '[[doch]] تعني: "بل نعم" وتستعمل فقط للإجابة **بالإيجاب على سؤال فيه نفي** ([[nicht]] أو [[kein]]). وهي تشبه تمامًا كلمة **"بلى"** في الفصحى: "ألستَ جائعًا؟ - بلى (أنا جائع)".' },
      { ex: [
        ['Wohnst du in Leipzig? - Ja, seit zwei Jahren.', 'هل تسكن في لايبزغ؟ - نعم، منذ سنتين.'],
        ['Ist das dein Fahrrad? - Nein, das ist das Fahrrad von Omar.', 'هل هذه دراجتك؟ - لا، هذه دراجة عمر.'],
        ['Kannst du schwimmen? - Ja, sehr gut.', 'هل تستطيع السباحة؟ - نعم، جيدًا جدًا.'],
        ['Verstehst du das nicht? - Doch, ich verstehe alles.', 'ألا تفهم هذا؟ - بلى، أفهم كل شيء.'],
        ['Hast du kein Handy? - Doch, aber es ist kaputt.', 'أليس عندك هاتف؟ - بلى، لكنه معطّل.'],
        ['Bist du nicht müde? - Nein, gar nicht.', 'ألست متعبًا؟ - لا، أبدًا.'],
        ['Möchten Sie einen Tee? - Ja, gern.', 'هل تريد/ين شايًا؟ - نعم، بكل سرور.'],
        ['Trinkst du Kaffee oder Tee? - Tee, bitte.', 'هل تشرب قهوة أم شايًا؟ - شاي من فضلك.']
      ] },
      { warn: 'أكبر خطأ عند العرب: الإجابة بـ [[ja]] على سؤال منفي. في العامية نقول "ما رح تيجي؟ - إي، جاي". لكن الألماني إذا سمع [[Ja]] بعد [[Kommst du nicht?]] سيرتبك ولا يفهم: هل تأتي أم لا؟ القاعدة: سؤال منفي + جوابك إيجابي = **[[Doch]]** دائمًا.' },
      { warn: 'إذا كان السؤال منفيًا وجوابك منفي أيضًا، قل [[Nein]]: [[Hast du keine Zeit?]] - [[Nein, ich habe keine Zeit.]] (لا، ليس عندي وقت). لا تقل [[Ja]] هنا لتعني "صحيح، ليس عندي".' },
      { note: 'السؤال بـ [[oder]] (أو) يُبنى بالطريقة نفسها، لكن الجواب ليس [[ja]]/[[nein]] بل أحد الخيارين: [[Fährst du mit dem Bus oder mit dem Auto?]] - [[Mit dem Bus.]]' },
      { note: '**الخلاصة:** الفعل في الموقع 1 + الفاعل + الباقي + ؟. الجواب: [[ja]] للإيجاب، [[nein]] للنفي، و[[doch]] للإيجاب بعد سؤال منفي.' }
    ],
    ex: [
      { type: 'choice', q: 'Kommst du heute nicht? - ___, ich komme um sechs.', opts: ['Ja', 'Nein', 'Doch'], a: 'Doch', why: 'السؤال منفي بـ [[nicht]] والجواب إيجابي (سآتي)، فنستعمل [[doch]].' },
      { type: 'choice', q: 'Hast du Hunger? - ___, ich habe gerade gegessen.', opts: ['Ja', 'Nein', 'Doch'], a: 'Nein', why: 'أكلت للتو، إذن لست جائعًا: جواب منفي على سؤال مثبت = [[nein]].' },
      { type: 'choice', q: 'Bist du nicht müde? - ___, ich bin nicht müde.', opts: ['Ja', 'Nein', 'Doch'], a: 'Nein', why: 'الجواب منفي ([[nicht müde]])، فنقول [[nein]] حتى لو كان السؤال منفيًا.' },
      { type: 'choice', q: 'Hast du keine Zeit? - ___, ich habe Zeit.', opts: ['Ja', 'Nein', 'Doch'], a: 'Doch', why: 'سؤال فيه [[keine]] والجواب إيجابي، فالكلمة الصحيحة [[doch]] (بلى).' },
      { type: 'input', q: '___ du Arabisch? (sprechen)', a: ['Sprichst'], why: 'الفعل في الموقع الأول، ومع [[du]] يتغير حرف العلة: [[du sprichst]].' },
      { type: 'input', q: '___ ihr morgen Zeit? (haben)', a: ['Habt'], why: 'مع [[ihr]] نقول [[habt]]، والفعل يأتي أولًا في سؤال نعم/لا.' },
      { type: 'choice', q: 'Wohnst du in Köln? - Ja, ich ___ in Köln.', opts: ['wohne', 'wohnst', 'wohnt'], a: 'wohne', why: 'في الجواب الفاعل [[ich]]، فنقول [[ich wohne]].' },
      { type: 'choice', q: 'Ist das nicht dein Handy? - ___, das ist mein Handy. Danke!', opts: ['Ja', 'Nein', 'Doch'], a: 'Doch', why: 'السؤال منفي والجواب "نعم هو هاتفي"، فنقول [[doch]].' },
      { type: 'order', words: ['du', 'Kaffee', 'trinkst'], a: ['Trinkst du Kaffee?'], ar: 'هل تشرب القهوة؟' },
      { type: 'order', words: ['Sie', 'können', 'helfen', 'mir'], a: ['Können Sie mir helfen?'], ar: 'هل يمكنك مساعدتي؟ (بصيغة الاحترام)' },
      { type: 'order', words: ['ist', 'der', 'geöffnet', 'Supermarkt', 'heute'], a: ['Ist der Supermarkt heute geöffnet?', 'Ist heute der Supermarkt geöffnet?'], ar: 'هل السوبرماركت مفتوح اليوم؟' }
    ]
  },

  /* ===================== 12: Verb auf Position 2 ===================== */
  {
    n: 12,
    id: 'verb-position-2',
    level: 'A1',
    group: 'Sätze und Fragen',
    de: 'Das Verb auf Position 2',
    ar: 'الفعل في الموقع الثاني',
    blocks: [
      { p: 'أهم قاعدة في الجملة الألمانية الخبرية: **الفعل المصرَّف يقف دائمًا في الموقع الثاني**. الموقع الأول يمكن أن يكون الفاعل، أو الزمن، أو المكان، أو المفعول... لكن الفعل لا يتحرك من الموقع 2.' },
      { h: 'ما هو "الموقع"؟ (Satzglied)' },
      { p: 'الموقع ليس كلمة واحدة بل **وحدة معنى** (Satzglied). فـ [[meine kleine Schwester]] وحدة واحدة، و[[am nächsten Montag]] وحدة واحدة، و[[mit dem Zug]] وحدة واحدة. لذلك قد يكون في الموقع الأول ثلاث أو أربع كلمات، والفعل بعدها مباشرة.' },
      { h: 'القلب (Inversion): إذا لم يكن الفاعل أولًا' },
      { p: 'إذا وضعنا الزمن أو المكان أو غيرهما في البداية، ينتقل **الفاعل إلى ما بعد الفعل**. هذا ما يسمى Inversion.' },
      { table: { head: ['الموقع 1', 'الموقع 2: الفعل', 'الفاعل / الباقي'], rows: [
        ['[[Ich]]', '[[fahre]]', '[[morgen mit dem Zug nach München.]]'],
        ['[[Morgen]]', '[[fahre]]', '[[ich mit dem Zug nach München.]]'],
        ['[[Mit dem Zug]]', '[[fahre]]', '[[ich morgen nach München.]]'],
        ['[[Nach München]]', '[[fahre]]', '[[ich morgen mit dem Zug.]]'],
        ['[[Am nächsten Montag]]', '[[beginnt]]', '[[mein neuer Job.]]'],
        ['[[Den Salat]]', '[[mache]]', '[[ich.]]']
      ], search: false } },
      { ex: [
        ['Heute regnet es den ganzen Tag.', 'اليوم تمطر طوال النهار.'],
        ['Im Sommer besuchen wir unsere Verwandten.', 'في الصيف نزور أقاربنا.'],
        ['Meine kleine Schwester spielt gern Fußball.', 'أختي الصغيرة تحب لعب كرة القدم.'],
        ['In der Küche steht ein großer Tisch.', 'في المطبخ طاولة كبيرة.'],
        ['Um sieben Uhr frühstückt die ganze Familie.', 'في السابعة تفطر العائلة كلها.'],
        ['Leider habe ich keinen Führerschein.', 'للأسف ليست عندي رخصة قيادة.'],
        ['Nach dem Essen trinken wir immer Tee.', 'بعد الأكل نشرب الشاي دائمًا.'],
        ['Diesen Film kenne ich schon.', 'هذا الفيلم أعرفه من قبل.']
      ] },
      { warn: 'خطأ شائع جدًا (بتأثير العربية والإنجليزية): ✗ [[Morgen ich fahre nach München.]] ✓ [[Morgen fahre ich nach München.]] إذا بدأت بالزمن أو المكان فلا تضع الفاعل قبل الفعل. الفعل يبقى ثانيًا والفاعل يأتي بعده.' },
      { warn: 'لا تضع شيئين قبل الفعل: ✗ [[Heute ich abends koche.]] ✗ [[Heute abends ich koche.]] ✓ [[Heute Abend koche ich.]] موقع واحد فقط قبل الفعل.' },
      { h: 'كلمات لا تأخذ موقعًا (الموقع 0)' },
      { p: 'أدوات الربط [[und]] و[[aber]] و[[oder]] و[[denn]] و[[sondern]] تقف **خارج العدّ** (الموقع 0). بعدها يبدأ العدّ من جديد.' },
      { table: { head: ['الموقع 0', 'الموقع 1', 'الموقع 2', 'الباقي'], rows: [
        ['[[und]]', '[[ich]]', '[[bleibe]]', '[[zu Hause.]]'],
        ['[[aber]]', '[[morgen]]', '[[habe]]', '[[ich Zeit.]]'],
        ['[[denn]]', '[[er]]', '[[ist]]', '[[krank.]]']
      ], search: false } },
      { ex: [
        ['Sie arbeitet viel, aber sie ist nie müde.', 'هي تعمل كثيرًا لكنها لا تتعب أبدًا.'],
        ['Ich bleibe heute zu Hause, denn ich habe Fieber.', 'سأبقى اليوم في البيت لأن عندي حرارة.']
      ] },
      { note: 'نصيحة: عُدّ المواقع بإصبعك. ما قبل الفعل = وحدة واحدة فقط. إذا بدأت بالفاعل فالترتيب عادي، وإذا بدأت بغيره فاقلب: فعل ثم فاعل.' },
      { note: '**الخلاصة:** الجملة الخبرية = [موقع 1] + **فعل مصرَّف** + الباقي. الموقع 1 يمكن أن يكون أي Satzglied، والفاعل يأتي بعد الفعل إذا لم يكن في البداية.' }
    ],
    ex: [
      { type: 'choice', q: 'Morgen ___ nach Damaskus.', opts: ['ich fliege', 'fliege ich', 'ich fliegen'], a: 'fliege ich', why: '[[Morgen]] في الموقع 1، فالفعل يأتي ثانيًا ثم الفاعل: [[fliege ich]].' },
      { type: 'choice', q: 'Nach dem Kurs ___ in die Bibliothek.', opts: ['gehen wir', 'wir gehen', 'gehen'], a: 'gehen wir', why: '[[Nach dem Kurs]] وحدة واحدة في الموقع 1، ثم الفعل، ثم الفاعل [[wir]].' },
      { type: 'choice', q: 'Ich bin müde, aber ___ noch arbeiten.', opts: ['ich muss', 'muss ich'], a: 'ich muss', why: '[[aber]] في الموقع 0 لا يُحسب، فـ [[ich]] هو الموقع 1 و[[muss]] الموقع 2.' },
      { type: 'input', q: 'Jeden Morgen ___ meine Schwester Tee. (trinken)', a: ['trinkt'], why: 'الفعل في الموقع 2 ويتصرف مع [[meine Schwester]] (هي): [[trinkt]].' },
      { type: 'choice', q: 'In Deutschland ___ viele Menschen Fahrrad.', opts: ['fahren', 'fährt', 'fahre'], a: 'fahren', why: 'الفاعل [[viele Menschen]] جمع، فنقول [[fahren]]، والفعل في الموقع 2 بعد [[In Deutschland]].' },
      { type: 'input', q: 'Leider ___ ich heute keine Zeit. (haben)', a: ['habe'], why: '[[Leider]] في الموقع 1، ثم الفعل [[habe]]، ثم [[ich]].' },
      { type: 'choice', q: '___ spiele ich Fußball.', opts: ['Am Wochenende', 'Und', 'Aber'], a: 'Am Wochenende', why: '[[und]] و[[aber]] في الموقع 0 ولا تملأ الموقع 1، فلا يمكن أن يأتي الفعل بعدهما مباشرة. أما [[Am Wochenende]] فتملأ الموقع 1.' },
      { type: 'choice', q: 'Diese Jacke ___ sehr schön.', opts: ['finde ich', 'ich finde', 'finden ich'], a: 'finde ich', why: 'المفعول [[Diese Jacke]] في الموقع 1، فيأتي الفعل ثم الفاعل: [[finde ich]].' },
      { type: 'order', words: ['koche', 'Reis', 'heute Abend', 'ich'], a: ['Heute Abend koche ich Reis.', 'Ich koche heute Abend Reis.', 'Reis koche ich heute Abend.'], ar: 'الليلة أطبخ أرزًا.' },
      { type: 'order', words: ['beginnt', 'um neun Uhr', 'der Unterricht'], a: ['Der Unterricht beginnt um neun Uhr.', 'Um neun Uhr beginnt der Unterricht.'], ar: 'يبدأ الدرس في الساعة التاسعة.' },
      { type: 'order', words: ['Hause', 'ich', 'nach', 'gehe', 'jetzt'], a: ['Jetzt gehe ich nach Hause.', 'Ich gehe jetzt nach Hause.', 'Nach Hause gehe ich jetzt.'], ar: 'الآن أذهب إلى البيت.' }
    ]
  },

  /* ===================== 13: Satzklammer ===================== */
  {
    n: 13,
    id: 'satzklammer',
    level: 'A2',
    group: 'Sätze und Fragen',
    de: 'Satzklammer: zwei feste Positionen im Satz',
    ar: 'القوس في الجملة: موقعان ثابتان',
    blocks: [
      { p: 'كثير من الجمل الألمانية فيها فعل من **جزأين**. الجزء الأول (المصرَّف) يقف في **الموقع 2**، والجزء الثاني يذهب إلى **آخر الجملة**. بينهما تقع باقي المعلومات. هذا الشكل يشبه القوس أو الملقط، ولذلك يسمى **Satzklammer**.' },
      { table: { head: ['الموقع 1', 'الموقع 2 (الجزء 1)', 'الوسط (Mittelfeld)', 'النهاية (الجزء 2)'], rows: [
        ['[[Ich]]', '[[muss]]', '[[heute noch]]', '[[einkaufen.]]'],
        ['[[Wir]]', '[[haben]]', '[[gestern lange]]', '[[gearbeitet.]]'],
        ['[[Der Film]]', '[[fängt]]', '[[um acht Uhr]]', '[[an.]]'],
        ['[[Am Samstag]]', '[[gehen]]', '[[wir]]', '[[schwimmen.]]']
      ], search: false } },
      { h: 'أنواع القوس' },
      { table: { head: ['النوع', 'الجزء 1 (الموقع 2)', 'الجزء 2 (النهاية)', 'مثال'], rows: [
        ['فعل ناقص (Modalverb)', 'الفعل الناقص مصرّفًا', 'المصدر (Infinitiv)', '[[Ich kann dich morgen abholen.]]'],
        ['الماضي التام (Perfekt)', '[[haben]] / [[sein]]', 'اسم المفعول (Partizip II)', '[[Sie ist gestern nach Bonn gefahren.]]'],
        ['فعل منفصل (trennbar)', 'أصل الفعل', 'البادئة', '[[Ich rufe meine Oma jeden Tag an.]]'],
        ['[[gehen]] + مصدر', '[[gehen]] مصرّفًا', 'المصدر', '[[Wir gehen heute Abend essen.]]']
      ], search: false } },
      { h: 'gehen + Infinitiv' },
      { p: 'لنعبّر عن الذهاب لنشاط ما نستعمل [[gehen]] + مصدر في النهاية، بدون [[zu]] وبدون [[um]]: [[einkaufen gehen]]، [[spazieren gehen]]، [[essen gehen]]، [[schwimmen gehen]]، [[tanzen gehen]]. وإذا كان معها فعل ناقص يصبح المصدران في النهاية: [[Ich möchte heute schwimmen gehen.]]. وفي الماضي التام: [[Ich bin schwimmen gegangen.]]' },
      { ex: [
        ['Ich möchte im Sommer Arabisch unterrichten.', 'أريد أن أدرّس العربية في الصيف.'],
        ['Du darfst hier nicht rauchen.', 'لا يُسمح لك بالتدخين هنا.'],
        ['Hast du schon deine Hausaufgaben gemacht?', 'هل أنهيت واجباتك؟'],
        ['Mein Sohn ist letzte Woche zehn Jahre alt geworden.', 'ابني أتمّ عشر سنوات الأسبوع الماضي.'],
        ['Der Zug kommt heute pünktlich an.', 'القطار يصل اليوم في موعده.'],
        ['Kaufst du nach der Arbeit noch ein?', 'هل ستتسوق بعد العمل؟'],
        ['Am Freitag gehen wir mit den Kindern spazieren.', 'يوم الجمعة نتنزه مع الأولاد.'],
        ['Wann bist du heute aufgestanden?', 'متى استيقظت اليوم؟'],
        ['Ich kann leider nicht mitkommen.', 'للأسف لا أستطيع المجيء معكم.']
      ] },
      { warn: 'العرب (والإنجليز) يضعون الجزأين جنبًا إلى جنب: ✗ [[Ich muss einkaufen heute.]] ✗ [[Ich habe gegessen eine Pizza.]] ✓ [[Ich muss heute einkaufen.]] ✓ [[Ich habe eine Pizza gegessen.]] تذكّر: المصدر واسم المفعول والبادئة تذهب **إلى آخر الجملة**، مهما طالت الجملة.' },
      { warn: 'في الفعل المنفصل لا تنسَ البادئة في النهاية: ✗ [[Ich stehe um sechs Uhr.]] (المعنى: أقف!) ✓ [[Ich stehe um sechs Uhr auf.]] (أستيقظ). نسيان البادئة يغيّر المعنى كليًا.' },
      { note: 'في السؤال يبقى القوس كما هو: سؤال W: [[Was hast du gestern gekocht?]] - سؤال نعم/لا (الجزء 1 في الموقع 1): [[Kannst du mir morgen helfen?]]. والنفي [[nicht]] يأتي عادة قبل الجزء الثاني: [[Ich habe ihn nicht gesehen.]]' },
      { note: '**الخلاصة:** الجزء المصرّف في الموقع 2 والجزء الثاني (مصدر، Partizip II، بادئة) في النهاية. كل المعلومات الأخرى بينهما.' }
    ],
    ex: [
      { type: 'choice', q: 'Der Zug ___ um 7 Uhr ab.', opts: ['fährt', 'fahren', 'abfährt'], a: 'fährt', why: '[[abfahren]] فعل منفصل: الجزء المصرّف [[fährt]] في الموقع 2 والبادئة [[ab]] في النهاية.' },
      { type: 'choice', q: 'Wir gehen heute Abend ___.', opts: ['essen', 'gegessen', 'isst'], a: 'essen', why: 'بعد [[gehen]] يأتي المصدر في آخر الجملة: [[essen gehen]].' },
      { type: 'input', q: 'Wann ___ du heute aufgestanden? (sein)', a: ['bist'], why: '[[aufstehen]] يكوّن Perfekt مع [[sein]]، والجزء المصرّف [[bist]] في الموقع 2.' },
      { type: 'input', q: 'Mein Bruder ___ am Wochenende immer lange aus. (schlafen)', a: ['schläft'], why: '[[ausschlafen]] منفصل: [[schläft]] في الموقع 2 و[[aus]] في النهاية، ومع [[er]] يصبح a ← ä.' },
      { type: 'choice', q: 'Ich habe gestern meinen Schlüssel ___.', opts: ['verloren', 'verliere', 'verlieren'], a: 'verloren', why: 'مع [[habe]] في الموقع 2 يأتي اسم المفعول [[verloren]] في النهاية.' },
      { type: 'choice', q: 'Möchtest du am Sonntag mit uns ___ gehen?', opts: ['spazieren', 'spazierst', 'spaziert'], a: 'spazieren', why: 'مع [[gehen]] يأتي مصدر غير مصرّف: [[spazieren gehen]].' },
      { type: 'choice', q: 'Sie ___ heute nicht kommen, sie ist krank.', opts: ['kann', 'können', 'kommt'], a: 'kann', why: 'الفعل الناقص [[kann]] في الموقع 2 مع [[sie]] (هي)، والمصدر [[kommen]] في النهاية.' },
      { type: 'order', words: ['ich', 'muss', 'meine Mutter', 'heute', 'anrufen'], a: ['Ich muss heute meine Mutter anrufen.', 'Ich muss meine Mutter heute anrufen.', 'Heute muss ich meine Mutter anrufen.', 'Meine Mutter muss ich heute anrufen.'], ar: 'يجب أن أتصل بأمي اليوم.' },
      { type: 'order', words: ['hat', 'gestern', 'Lina', 'einen Kuchen', 'gebacken'], a: ['Lina hat gestern einen Kuchen gebacken.', 'Gestern hat Lina einen Kuchen gebacken.', 'Einen Kuchen hat Lina gestern gebacken.'], ar: 'خبزت لينا أمس كعكة.' },
      { type: 'order', words: ['kaufst', 'du', 'ein', 'wann'], a: ['Wann kaufst du ein?'], ar: 'متى تتسوق؟' },
      { type: 'order', words: ['seid', 'ihr', 'gegangen', 'tanzen', 'gestern'], a: ['Seid ihr gestern tanzen gegangen?'], ar: 'هل ذهبتم أمس للرقص؟' }
    ]
  },

  /* ===================== 14: Nomen Plural ===================== */
  {
    n: 14,
    id: 'nomen-plural',
    level: 'A1',
    group: 'Nomen, Artikel und Pronomen',
    de: 'Nomen: Plural',
    ar: 'الأسماء: الجمع',
    blocks: [
      { p: 'في الألمانية لا توجد طريقة واحدة للجمع، بل عدة أنواع: إضافة نهاية، أو تغيير حرف العلة إلى Umlaut (ä ö ü)، أو الاثنان معًا، أو لا شيء أبدًا. هذا يشبه قليلًا جمع التكسير في العربية: يجب أن تحفظ جمع كل كلمة. لكن هناك قواعد تقريبية تساعدك كثيرًا.' },
      { note: 'الخبر الجيد: أداة التعريف في الجمع هي دائمًا **[[die]]** لكل الأجناس: [[der Tisch]] ← [[die Tische]]، [[das Kind]] ← [[die Kinder]]، [[die Frau]] ← [[die Frauen]].' },
      { h: 'أنواع الجمع' },
      { table: { head: ['النوع', 'المفرد', 'الجمع', 'غالبًا عند'], rows: [
        ['{{-e}}', '[[der Tag]]، [[der Hund]]، [[das Jahr]]', '[[die Tage]]، [[die Hunde]]، [[die Jahre]]', 'كثير من المذكر وبعض المحايد'],
        ['{{¨e}}', '[[der Stuhl]]، [[der Baum]]، [[die Stadt]]', 'St{{ü}}hl{{e}}، B{{ä}}um{{e}}، St{{ä}}dt{{e}}', 'مذكر قصير (مقطع واحد) وقليل من المؤنث'],
        ['{{-er}}', '[[das Kind]]، [[das Bild]]، [[das Ei]]', '[[die Kinder]]، [[die Bilder]]، [[die Eier]]', 'محايد قصير'],
        ['{{¨er}}', '[[das Buch]]، [[das Haus]]، [[der Mann]]', 'B{{ü}}ch{{er}}، H{{ä}}us{{er}}، M{{ä}}nn{{er}}', 'محايد قصير وبعض المذكر'],
        ['{{-(e)n}}', '[[die Frau]]، [[die Lampe]]، [[die Zeitung]]', '[[die Frauen]]، [[die Lampen]]، [[die Zeitungen]]', 'معظم المؤنث، والمذكر المنتهي بـ e'],
        ['{{-s}}', '[[das Auto]]، [[das Handy]]، [[das Café]]', '[[die Autos]]، [[die Handys]]، [[die Cafés]]', 'كلمات أجنبية، ونهايات a / o / i / u / y'],
        ['بلا نهاية', '[[der Lehrer]]، [[das Zimmer]]، [[das Mädchen]]', '[[die Lehrer]]، [[die Zimmer]]، [[die Mädchen]]', 'مذكر ومحايد ينتهي بـ er / el / en / chen / lein'],
        ['{{¨}} فقط', '[[der Vater]]، [[die Mutter]]، [[der Apfel]]', 'V{{ä}}ter، M{{ü}}tter، {{Ä}}pfel', 'بعض الكلمات المنتهية بـ er / el / en']
      ], search: false } },
      { h: 'قواعد تقريبية مفيدة' },
      { table: { head: ['إذا كان الاسم ...', 'فالجمع غالبًا', 'أمثلة'], rows: [
        ['مؤنثًا', '{{-(e)n}}', '[[die Tür]] ← [[die Türen]]، [[die Tasche]] ← [[die Taschen]]'],
        ['ينتهي بـ ung / heit / keit / schaft / ion', '{{-en}}', '[[die Wohnung]] ← [[die Wohnungen]]، [[die Lektion]] ← [[die Lektionen]]'],
        ['مؤنثًا ينتهي بـ in', '{{-nen}}', '[[die Ärztin]] ← [[die Ärztinnen]]، [[die Freundin]] ← [[die Freundinnen]]'],
        ['مذكرًا ينتهي بـ e', '{{-n}}', '[[der Junge]] ← [[die Jungen]]، [[der Kollege]] ← [[die Kollegen]]'],
        ['ينتهي بـ chen / lein', 'بلا تغيير', '[[das Brötchen]] ← [[die Brötchen]]، [[das Kätzchen]] ← [[die Kätzchen]]'],
        ['مذكرًا أو محايدًا ينتهي بـ er / el / en', 'بلا نهاية (أحيانًا ¨)', '[[der Koffer]] ← [[die Koffer]]، [[der Garten]] ← [[die Gärten]]'],
        ['كلمة أجنبية تنتهي بحرف علة', '{{-s}}', '[[das Kino]] ← [[die Kinos]]، [[der Opa]] ← [[die Opas]]']
      ], search: false } },
      { note: 'في القاموس يُكتب الجمع بشكل مختصر: [[der Tisch, -e]] = [[Tische]]. [[der Stuhl, ¨-e]] = [[Stühle]]. [[das Kind, -er]] = [[Kinder]]. [[die Lampe, -n]] = [[Lampen]]. [[der Lehrer, -]] = [[Lehrer]] (بلا تغيير). [[der Vater, ¨-]] = [[Väter]]. احفظ كل اسم جديد بثلاثة أشياء: الأداة + المفرد + الجمع.' },
      { ex: [
        ['Die Kinder spielen im Garten.', 'الأولاد يلعبون في الحديقة.'],
        ['In unserer Straße gibt es drei Bäckereien.', 'في شارعنا ثلاثة مخابز.'],
        ['Meine Brüder wohnen in Schweden.', 'إخوتي يسكنون في السويد.'],
        ['Die Äpfel sind heute sehr billig.', 'التفاح رخيص جدًا اليوم.'],
        ['Wir brauchen noch vier Stühle.', 'نحتاج أربعة كراسي أخرى.'],
        ['Die Fotos von der Hochzeit sind schön.', 'صور العرس جميلة.'],
        ['Alle Zimmer haben ein Fenster.', 'كل الغرف فيها نافذة.'],
        ['Die Lehrerinnen machen eine Pause.', 'المعلمات يأخذن استراحة.']
      ] },
      { warn: 'في العربية يأتي المعدود بعد الأعداد من 11 فما فوق مفردًا ("عشرون كتابًا"). في الألمانية بعد أي عدد أكبر من واحد يأتي الاسم **جمعًا** دائمًا: [[zwei Bücher]]، [[zwanzig Bücher]]، [[hundert Bücher]]. ✗ [[zwanzig Buch]].' },
      { warn: 'لا تنسَ تغيير الأداة إلى [[die]] في الجمع: ✗ [[der Männer]] ✗ [[das Häuser]] ✓ [[die Männer]] ✓ [[die Häuser]]. وانتبه: [[die Lehrer]] قد تكون جمع [[der Lehrer]]، فالأداة هنا هي التي تخبرك أن الكلمة جمع.' },
      { note: 'بعض الأسماء تأتي في الجمع فقط: [[die Eltern]] (الوالدان)، [[die Leute]] (الناس)، [[die Geschwister]] (الإخوة والأخوات)، [[die Ferien]] (العطلة). وبعضها يستعمل غالبًا مفردًا فقط: [[die Milch]]، [[das Obst]]، [[der Zucker]].' },
      { note: '**الخلاصة:** ثمانية أنواع للجمع، الأداة دائمًا [[die]]، المؤنث غالبًا بـ {{-(e)n}}، والكلمات الأجنبية بـ {{-s}}. احفظ الجمع مع كل كلمة جديدة.' }
    ],
    ex: [
      { type: 'input', q: 'der Tisch → die ___', a: ['Tische'], why: 'كثير من المذكر القصير يُجمع بـ [[-e]]: [[die Tische]].' },
      { type: 'input', q: 'das Buch → die ___', a: ['Bücher'], why: 'محايد قصير: {{¨er}}، فيصير u ← ü: [[die Bücher]].' },
      { type: 'choice', q: 'die Zeitung → die ___', opts: ['Zeitunge', 'Zeitungs', 'Zeitungen'], a: 'Zeitungen', why: 'الأسماء المنتهية بـ [[-ung]] تُجمع دائمًا بـ [[-en]].' },
      { type: 'choice', q: 'das Handy → die ___', opts: ['Handys', 'Handyen', 'Handye'], a: 'Handys', why: 'كلمة أجنبية تنتهي بـ y، فجمعها بـ [[-s]].' },
      { type: 'choice', q: 'der Lehrer → die ___', opts: ['Lehrer', 'Lehrern', 'Lehrers'], a: 'Lehrer', why: 'المذكر المنتهي بـ [[-er]] لا يتغير في الجمع، فقط الأداة تصبح [[die]].' },
      { type: 'input', q: 'die Lehrerin → die ___', a: ['Lehrerinnen'], why: 'المؤنث المنتهي بـ [[-in]] يُجمع بـ [[-nen]]، فتتضاعف n: [[Lehrerinnen]].' },
      { type: 'choice', q: 'In meiner Klasse sind zwölf ___.', opts: ['Student', 'Studenten', 'Studentin'], a: 'Studenten', why: 'بعد العدد [[zwölf]] يأتي الاسم جمعًا دائمًا في الألمانية.' },
      { type: 'choice', q: 'Ich habe zwei ___.', opts: ['Bruder', 'Brüder', 'Bruders'], a: 'Brüder', why: '[[der Bruder]] يُجمع بتغيير u ← ü فقط: [[die Brüder]].' },
      { type: 'choice', q: '___ Kinder spielen im Park.', opts: ['Der', 'Die', 'Das'], a: 'Die', why: 'أداة التعريف في الجمع دائمًا [[die]]، حتى لو كان المفرد [[das Kind]].' },
      { type: 'input', q: 'das Mädchen → die ___', a: ['Mädchen'], why: 'الكلمات المنتهية بـ [[-chen]] لا تتغير في الجمع.' },
      { type: 'choice', q: 'der Stuhl → die ___', opts: ['Stuhle', 'Stühle', 'Stühlen'], a: 'Stühle', why: 'مذكر قصير يُجمع بـ {{¨e}}: [[die Stühle]].' },
      { type: 'order', words: ['drei', 'kaufe', 'Äpfel', 'ich'], a: ['Ich kaufe drei Äpfel.', 'Drei Äpfel kaufe ich.'], ar: 'أشتري ثلاث تفاحات.' }
    ]
  },

  /* ===================== 15: Artikel ===================== */
  {
    n: 15,
    id: 'artikel-definit-indefinit',
    level: 'A1',
    group: 'Nomen, Artikel und Pronomen',
    de: 'Artikel: definit, indefinit, kein Artikel',
    ar: 'أدوات الاسم: المعرفة والنكرة وبدون أداة',
    blocks: [
      { p: 'قبل الاسم الألماني نضع عادة **أداة** (Artikel). أداة التعريف [[der]] / [[die]] / [[das]] تشبه "الـ" في العربية. وأداة النكرة [[ein]] / [[eine]] تشبه التنوين: [[ein Buch]] = كتابٌ. وأحيانًا لا نضع أي أداة.' },
      { h: 'الأشكال في حالة الرفع (Nominativ)' },
      { table: { head: ['', 'مذكر', 'مؤنث', 'محايد', 'جمع'], rows: [
        ['معرفة (definit)', '[[der Tisch]]', '[[die Lampe]]', '[[das Bett]]', '[[die Tische]]'],
        ['نكرة (indefinit)', '[[ein Tisch]]', '[[eine Lampe]]', '[[ein Bett]]', '[[Tische]] (بلا أداة)']
      ], search: false } },
      { h: 'متى نستعمل der/die/das ومتى ein/eine؟' },
      { table: { head: ['ein / eine (نكرة)', 'der / die / das (معرفة)'], rows: [
        ['الشيء جديد، نذكره لأول مرة', 'الشيء معروف أو ذُكر من قبل'],
        ['واحد من كثير، غير محدد', 'شيء محدد أو وحيد من نوعه: [[die Sonne]]، [[der Mond]]'],
        ['[[Da ist ein Hund.]]', '[[Der Hund ist sehr groß.]]'],
        ['[[Ich suche eine Wohnung.]]', '[[Die Wohnung hat drei Zimmer.]]']
      ], search: false } },
      { ex: [
        ['Im Park sitzt ein Mann. Der Mann liest Zeitung.', 'في الحديقة يجلس رجل. الرجل يقرأ الجريدة.'],
        ['Ich habe eine Idee!', 'عندي فكرة!'],
        ['Die Tür ist offen.', 'الباب مفتوح.'],
        ['Das Wetter ist heute schön.', 'الطقس جميل اليوم.']
      ] },
      { h: 'متى لا نستعمل أي أداة؟' },
      { table: { head: ['الحالة', 'مثال', 'المعنى'], rows: [
        ['جمع نكرة', '[[Wir brauchen Eier und Tomaten.]]', 'نحتاج بيضًا وطماطم.'],
        ['المهنة (بدون صفة)', '[[Mein Onkel ist Arzt.]]', 'عمي طبيب.'],
        ['الجنسية', '[[Ich bin Syrer.]] / [[Sie ist Syrerin.]]', 'أنا سوري / هي سورية.'],
        ['المواد والأشياء التي لا تُعدّ', '[[Ich trinke gern Wasser.]] / [[Der Tisch ist aus Holz.]]', 'أحب شرب الماء / الطاولة من خشب.'],
        ['بعد الكميات والمقادير', '[[ein Kilo Reis]] / [[eine Flasche Saft]]', 'كيلو رز / زجاجة عصير'],
        ['أسماء الأشخاص ومعظم المدن والدول', '[[Das ist Lina.]] / [[Ich wohne in Wien.]]', 'هذه لينا / أسكن في فيينا.'],
        ['اللغات وبعض التعابير', '[[Ich lerne Deutsch.]] / [[Ich habe Hunger.]]', 'أتعلم الألمانية / أنا جائع.']
      ], search: false } },
      { note: 'بعض الدول تأخذ أداة: [[der Irak]]، [[der Libanon]]، [[der Iran]]، [[die Türkei]]، [[die Schweiz]]، [[die USA]]. لذلك نقول: [[Ich komme aus dem Irak.]] [[Er wohnt in der Türkei.]] [[Sie kommt aus dem Libanon.]] لكن: [[Ich komme aus Syrien.]] (بلا أداة).' },
      { warn: 'في العربية نستعمل "الـ" للكلام العام: "أحب القهوة"، "الحياة جميلة". في الألمانية الكلام العام عن مادة غالبًا **بلا أداة**: ✗ [[Ich trinke gern den Kaffee.]] ✓ [[Ich trinke gern Kaffee.]] ✗ [[Ich mag die Musik.]] (إلا إذا قصدت موسيقى معيّنة) ✓ [[Ich mag Musik.]]' },
      { warn: 'المهنة والجنسية بلا أداة: ✗ [[Ich bin ein Lehrer.]] ✓ [[Ich bin Lehrer.]] لكن إذا جاءت صفة نضع [[ein]]: ✓ [[Er ist ein guter Lehrer.]]' },
      { note: '**الخلاصة:** [[der/die/das]] للمعروف والمحدد، [[ein/eine]] للجديد وغير المحدد (في المفرد فقط)، ولا أداة مع الجمع النكرة والمهن والجنسيات والمواد واللغات ومعظم الأسماء الجغرافية.' }
    ],
    ex: [
      { type: 'choice', q: 'Mein Vater ist ___.', opts: ['Ingenieur', 'ein Ingenieur', 'der Ingenieur'], a: 'Ingenieur', why: 'المهنة بدون صفة تأتي بلا أداة: [[Er ist Ingenieur.]]' },
      { type: 'choice', q: 'Ich trinke gern ___.', opts: ['Kaffee', 'der Kaffee', 'ein Kaffee'], a: 'Kaffee', why: 'كلام عام عن مادة (القهوة عمومًا): بلا أداة.' },
      { type: 'choice', q: 'Ich habe ein Fahrrad. ___ Fahrrad ist neu.', opts: ['Das', 'Ein', 'Der'], a: 'Das', why: 'الدراجة ذُكرت قبل قليل فصارت معروفة، فنستعمل أداة التعريف [[das]].' },
      { type: 'choice', q: 'Das ist ___ Lampe.', opts: ['ein', 'eine'], a: 'eine', why: '[[die Lampe]] مؤنثة، فالنكرة [[eine Lampe]].' },
      { type: 'choice', q: '___ Sonne scheint heute.', opts: ['Die', 'Eine', 'Ein'], a: 'Die', why: 'الشمس وحيدة ومعروفة للجميع، فنستعمل أداة التعريف.' },
      { type: 'choice', q: 'Ich kaufe ___. (Plural, unbestimmt)', opts: ['Tomaten', 'eine Tomaten', 'die Tomaten'], a: 'Tomaten', why: 'الجمع النكرة بلا أداة، و[[eine]] لا تأتي مع الجمع أبدًا.' },
      { type: 'input', q: 'Ich komme aus ___ Libanon.', a: ['dem'], why: '[[der Libanon]] من الدول التي تأخذ أداة، وبعد [[aus]] تصبح [[dem]].' },
      { type: 'input', q: 'Sara ist ___. Sie kommt aus Deutschland. (Nationalität)', a: ['Deutsche'], why: 'الجنسية بلا أداة، والمؤنث هنا [[Deutsche]].' },
      { type: 'choice', q: 'Er ist ___ sehr guter Koch.', opts: ['ein', 'einen', 'eine'], a: 'ein', why: 'المهنة مع صفة ([[guter]]) تحتاج أداة نكرة، و[[der Koch]] مذكر في حالة الرفع: [[ein]].' },
      { type: 'choice', q: 'Der Ring ist aus ___.', opts: ['Gold', 'dem Gold', 'einem Gold'], a: 'Gold', why: 'المادة التي صُنع منها الشيء تأتي بلا أداة: [[aus Gold]].' },
      { type: 'input', q: '___ Mann dort ist mein Nachbar. (bestimmt)', a: ['Der'], why: 'رجل محدد نشير إليه ([[dort]])، و[[Mann]] مذكر: [[der]].' },
      { type: 'order', words: ['Hunger', 'ich', 'habe'], a: ['Ich habe Hunger.', 'Hunger habe ich.'], ar: 'أنا جائع.' }
    ]
  },

  /* ===================== 16: Negation ===================== */
  {
    n: 16,
    id: 'negation-nicht-kein',
    level: 'A1',
    group: 'Nomen, Artikel und Pronomen',
    de: 'Negation mit nicht und kein',
    ar: 'النفي بـ nicht و kein',
    blocks: [
      { p: 'في العربية عندنا "لا" و"ليس" و"ما" و"لم". في الألمانية للنفي كلمتان أساسيتان: **[[kein]]** لنفي الاسم، و**[[nicht]]** لنفي كل شيء آخر. الاختيار بينهما يعتمد على **ما الذي تنفيه**.' },
      { h: 'kein: لنفي الاسم' },
      { p: 'نستعمل [[kein]] مع الاسم الذي يكون في الجملة المثبتة **مع [[ein]]/[[eine]]** أو **بلا أداة**. [[kein]] يأخذ نهايات [[ein]] نفسها، وله جمع أيضًا: [[keine]].' },
      { table: { head: ['', 'مذكر', 'مؤنث', 'محايد', 'جمع'], rows: [
        ['رفع (Nominativ)', 'kein', 'kein{{e}}', 'kein', 'kein{{e}}'],
        ['نصب (Akkusativ)', 'kein{{en}}', 'kein{{e}}', 'kein', 'kein{{e}}']
      ], search: false } },
      { table: { head: ['مثبت', 'منفي', 'المعنى'], rows: [
        ['[[Ich habe ein Auto.]]', '[[Ich habe kein Auto.]]', 'ليست عندي سيارة.'],
        ['[[Das ist eine gute Idee.]]', '[[Das ist keine gute Idee.]]', 'هذه ليست فكرة جيدة.'],
        ['[[Er trinkt Kaffee.]]', '[[Er trinkt keinen Kaffee.]]', 'هو لا يشرب القهوة.'],
        ['[[Wir haben Kinder.]]', '[[Wir haben keine Kinder.]]', 'ليس عندنا أولاد.'],
        ['[[Ich habe Zeit.]]', '[[Ich habe keine Zeit.]]', 'ليس عندي وقت.']
      ], search: false } },
      { h: 'nicht: لنفي كل شيء آخر' },
      { table: { head: ['ما ننفيه', 'مثال', 'المعنى'], rows: [
        ['الفعل / الجملة كلها', '[[Ich schlafe nicht.]]', 'لا أنام.'],
        ['الصفة', '[[Die Wohnung ist nicht teuer.]]', 'الشقة ليست غالية.'],
        ['اسم مع أداة تعريف', '[[Ich finde den Schlüssel nicht.]]', 'لا أجد المفتاح.'],
        ['اسم مع ضمير ملكية', '[[Das ist nicht mein Koffer.]]', 'هذه ليست حقيبتي.'],
        ['اسم علم', '[[Das ist nicht Karim.]]', 'هذا ليس كريمًا.'],
        ['ظرف', '[[Er kommt nicht oft.]]', 'هو لا يأتي كثيرًا.'],
        ['مكان أو جار ومجرور', '[[Ich wohne nicht in Berlin.]]', 'لا أسكن في برلين.']
      ], search: false } },
      { h: 'أين نضع nicht؟' },
      { table: { head: ['القاعدة', 'مثال'], rows: [
        ['في آخر الجملة إذا نفينا الجملة كلها', '[[Ich verstehe dich nicht.]]'],
        ['بعد الزمن عادة', '[[Ich arbeite heute nicht.]]'],
        ['قبل الجزء الثاني من الفعل (قوس الجملة)', '[[Ich kann heute nicht kommen.]] / [[Er ruft mich nicht an.]] / [[Ich habe ihn nicht gesehen.]]'],
        ['قبل الصفة بعد sein', '[[Das Essen ist nicht warm.]]'],
        ['قبل المكان أو الجار والمجرور', '[[Sie geht nicht ins Kino.]]'],
        ['قبل الجزء المنفي مع sondern', '[[Ich komme nicht heute, sondern morgen.]]']
      ], search: false } },
      { ex: [
        ['Hier gibt es keinen Parkplatz.', 'لا يوجد هنا موقف سيارات.'],
        ['Ich habe leider kein Geld dabei.', 'للأسف ليس معي نقود.'],
        ['Meine Schwester isst kein Fleisch.', 'أختي لا تأكل اللحم.'],
        ['Das Wasser ist nicht kalt.', 'الماء ليس باردًا.'],
        ['Wir fahren am Wochenende nicht weg.', 'لن نسافر في عطلة نهاية الأسبوع.'],
        ['Ich kenne den Mann nicht.', 'لا أعرف الرجل.'],
        ['Er hat keine Geschwister.', 'ليس له إخوة.'],
        ['Warum hast du mir nicht geschrieben?', 'لماذا لم تكتب لي؟'],
        ['Das ist kein Problem.', 'هذه ليست مشكلة.']
      ] },
      { warn: 'العربي يترجم "لا" حرفيًا بـ [[nicht]] لكل شيء: ✗ [[Ich habe nicht Auto.]] ✗ [[Ich habe nicht ein Auto.]] ✓ [[Ich habe kein Auto.]] إذا كان أمام الاسم [[ein]] أو لا شيء، فالنفي بـ [[kein]].' },
      { warn: 'لا تضع [[nicht]] مباشرة بعد الفاعل كما في "أنا لا أفهم": ✗ [[Ich nicht verstehe.]] ✓ [[Ich verstehe nicht.]] الفعل يبقى في الموقع 2، و[[nicht]] يأتي بعده.' },
      { note: 'مع أداة التعريف نستعمل [[nicht]] وليس [[kein]]: [[Ich kaufe das Auto nicht.]] (السيارة المحددة). لكن: [[Ich kaufe kein Auto.]] (أيّ سيارة). وتذكر: إذا كان السؤال منفيًا بـ [[nicht]] أو [[kein]] وجوابك إيجابي، فقل [[Doch]].' },
      { note: '**الخلاصة:** [[ein]] أو بدون أداة ← [[kein]]. أداة تعريف، ضمير ملكية، فعل، صفة، ظرف، مكان ← [[nicht]]. و[[nicht]] يقف في آخر الجملة أو قبل الجزء الذي ننفيه أو قبل الجزء الثاني من الفعل.' }
    ],
    ex: [
      { type: 'choice', q: 'Ich habe heute ___ Zeit.', opts: ['nicht', 'kein', 'keine'], a: 'keine', why: '[[Zeit]] اسم بلا أداة ومؤنث ([[die Zeit]])، فننفيه بـ [[keine]].' },
      { type: 'choice', q: 'Das Wetter ist ___ gut.', opts: ['nicht', 'kein', 'keine'], a: 'nicht', why: 'ننفي الصفة [[gut]]، والصفة تُنفى بـ [[nicht]].' },
      { type: 'choice', q: 'Wir haben ___ Auto.', opts: ['nicht', 'kein', 'keinen'], a: 'kein', why: '[[das Auto]] محايد، وفي النصب يبقى [[kein]] بلا نهاية.' },
      { type: 'choice', q: 'Ich finde den Schlüssel ___.', opts: ['nicht', 'kein', 'keinen'], a: 'nicht', why: 'الاسم مع أداة تعريف [[den]]، فننفي بـ [[nicht]] في آخر الجملة.' },
      { type: 'input', q: 'Er trinkt ___ Kaffee. (kein)', a: ['keinen'], why: '[[der Kaffee]] مذكر ومفعول به (Akkusativ)، فنقول [[keinen]].' },
      { type: 'input', q: 'Sie hat ___ Geschwister. (kein)', a: ['keine'], why: '[[Geschwister]] جمع، والنفي في الجمع [[keine]].' },
      { type: 'choice', q: 'Das ist ___ Problem.', opts: ['nicht', 'kein', 'keine'], a: 'kein', why: '[[ein Problem]] ← [[kein Problem]]: محايد في حالة الرفع.' },
      { type: 'choice', q: 'Ich wohne ___ in Berlin, ich wohne in Hamburg.', opts: ['nicht', 'kein', 'keine'], a: 'nicht', why: 'ننفي المكان [[in Berlin]]، فنستعمل [[nicht]] قبله.' },
      { type: 'choice', q: 'Das ist ___ mein Handy.', opts: ['nicht', 'kein', 'keine'], a: 'nicht', why: 'الاسم مع ضمير ملكية [[mein]]، فالنفي بـ [[nicht]].' },
      { type: 'order', words: ['nicht', 'ich', 'dich', 'verstehe'], a: ['Ich verstehe dich nicht.', 'Dich verstehe ich nicht.'], ar: 'لا أفهمك.' },
      { type: 'order', words: ['kann', 'heute', 'kommen', 'ich', 'nicht'], a: ['Ich kann heute nicht kommen.', 'Heute kann ich nicht kommen.'], ar: 'لا أستطيع المجيء اليوم.' },
      { type: 'order', words: ['ruft', 'nicht', 'an', 'mich', 'er'], a: ['Er ruft mich nicht an.', 'Mich ruft er nicht an.'], ar: 'هو لا يتصل بي.' }
    ]
  }

);
