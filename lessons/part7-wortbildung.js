window.LESSONS = window.LESSONS || [];
window.LESSONS.push(

  /* ================= 47: Komposita ================= */
  {
    n: 47,
    id: 'komposita',
    level: 'A1',
    group: 'Wörter und Wortbildung',
    de: 'Komposita: zusammengesetzte Nomen',
    ar: 'الأسماء المركّبة: كيف نصنع كلمة من كلمتين',
    blocks: [
      { p: 'الألمانية تحب تركيب الكلمات. بدل أن نقول "باب البيت" بكلمتين، نلصق الكلمتين معًا فتصير كلمة واحدة: [[das Haus]] + [[die Tür]] = [[die Haustür]]. هذه الكلمات تسمى **Komposita** (مفردها [[das Kompositum]])، وهي موجودة في كل مكان: في البيت والشارع والعمل.' },
      { h: 'الجزءان: Bestimmungswort و Grundwort' },
      { p: 'الكلمة المركبة لها جزءان:\n**1. [[das Bestimmungswort]]** (الكلمة المحدِّدة): تأتي **أولًا** وتصف أو تحدد النوع.\n**2. [[das Grundwort]]** (الكلمة الأساسية): تأتي **آخرًا** وهي المعنى الأساسي للكلمة.\nالقاعدة الذهبية: **الكلمة الأخيرة تقرر المعنى وأداة التعريف.**' },
      { table: { head: ['Bestimmungswort', '+ Grundwort', '= Kompositum', 'المعنى'], rows: [
        ['[[das Haus]]', '[[die Tür]]', '[[die Haustür]]', 'باب البيت (هو باب)'],
        ['[[der Apfel]]', '[[der Saft]]', '[[der Apfelsaft]]', 'عصير التفاح (هو عصير)'],
        ['[[das Kind]]', '[[das Zimmer]]', '[[das Kinderzimmer]]', 'غرفة الأطفال (هي غرفة)'],
        ['[[der Bus]]', '[[die Haltestelle]]', '[[die Bushaltestelle]]', 'موقف الباص'],
        ['[[die Hand]]', '[[der Schuh]]', '[[der Handschuh]]', 'القفاز'],
        ['[[das Handy]]', '[[die Nummer]]', '[[die Handynummer]]', 'رقم الموبايل']
      ], search: false } },
      { note: 'انظر إلى [[das Haus]] و[[die Tür]]: الكلمة الجديدة [[die Haustür]] أداتها **die** لأن الكلمة الأخيرة [[Tür]] مؤنثة. الكلمة الأولى لا تؤثر أبدًا على الأداة.' },
      { h: 'ترتيب الكلمتين يغيّر المعنى' },
      { p: 'لأن الكلمة الأخيرة هي الأساس، فإن قلب الترتيب يعطي شيئًا مختلفًا تمامًا. فكرة [[der Kinderarzt]] (طبيب للأطفال) تختلف عن طفل والده طبيب. إليك أزواجًا أخرى:' },
      { table: { head: ['الكلمة', 'المعنى', 'بالعكس', 'المعنى'], rows: [
        ['[[der Blumentopf]]', 'أصيص (هو **وعاء** للزهور)', '[[die Topfblume]]', 'زهرة مزروعة في أصيص (هي **زهرة**)'],
        ['[[das Hausboot]]', 'قارب يُسكن فيه (هو **قارب**)', '[[das Bootshaus]]', 'بيت تُحفظ فيه القوارب (هو **بيت**)'],
        ['[[die Milchschokolade]]', 'شوكولاتة بالحليب (هي **شوكولاتة**)', '[[die Schokoladenmilch]]', 'حليب بالشوكولاتة (هو **حليب**)']
      ], search: false } },
      { warn: 'خطأ شائع عند العرب: في العربية نقول "طبيب **الأطفال**" فتأتي الكلمة الأساسية (طبيب) **أولًا**. في الألمانية العكس تمامًا: الكلمة الأساسية تأتي **آخرًا**: [[der Kinderarzt]]. فكّر هكذا: اقرأ الكلمة الألمانية من آخرها: [[Arzt]] (طبيب) ثم [[Kinder]] (أطفال) = طبيب أطفال.' },
      { h: 'حروف الربط (Fugenlaute)' },
      { p: 'أحيانًا نضع حرفًا أو حرفين بين الجزأين لتسهيل النطق. لا توجد قاعدة كاملة، لذلك احفظ الكلمة كما هي. لكن هناك أنماط تساعدك:' },
      { table: { head: ['حرف الربط', 'متى غالبًا؟', 'أمثلة'], rows: [
        ['{{-s-}}', 'بعد {{-ung}} و{{-heit}} و{{-keit}} و{{-ion}} و{{-tät}} وبعد كلمات كثيرة أخرى', '[[die Wohnungstür]]، [[der Arbeitsplatz]]، [[der Geburtstag]]، [[die Informationsstelle]]'],
        ['{{-n-}}', 'بعد كلمات مؤنثة تنتهي بـ {{-e}}', '[[die Straßenbahn]]، [[der Tomatensalat]]، [[die Sonnenbrille]]'],
        ['{{-en-}}', 'بعد بعض الكلمات (غالبًا بشكل الجمع)', '[[der Studentenausweis]]، [[die Frauenärztin]]'],
        ['{{-e-}}', 'بعد بعض الكلمات (أحيانًا مع Umlaut)', '[[die Hundeleine]]، [[die Gästeliste]]'],
        ['{{-er-}}', 'بشكل الجمع', '[[das Kinderzimmer]]، [[das Wörterbuch]]'],
        ['بدون', 'كثير جدًا', '[[der Apfelsaft]]، [[die Haustür]]، [[das Fußballspiel]]']
      ], search: false } },
      { h: 'أنواع أخرى من التركيب' },
      { p: '**جذر فعل + اسم:** نحذف {{-en}} من المصدر ونلصق الجذر بالاسم: [[schwimmen]] + [[das Bad]] = [[das Schwimmbad]].\n**صفة + اسم:** [[groß]] + [[die Stadt]] = [[die Großstadt]].\nوفي كل الحالات تبقى القاعدة نفسها: **الأداة من الكلمة الأخيرة**.' },
      { table: { head: ['النوع', 'الأصل', 'الكلمة المركبة', 'المعنى'], rows: [
        ['فعل + اسم', '[[schreiben]] + [[der Tisch]]', '[[der Schreibtisch]]', 'مكتب للكتابة'],
        ['فعل + اسم', '[[waschen]] + [[die Maschine]]', '[[die Waschmaschine]]', 'غسالة'],
        ['فعل + اسم', '[[wohnen]] + [[das Zimmer]]', '[[das Wohnzimmer]]', 'غرفة الجلوس'],
        ['فعل + اسم', '[[parken]] + [[der Platz]]', '[[der Parkplatz]]', 'موقف سيارات'],
        ['صفة + اسم', '[[hoch]] + [[das Haus]]', '[[das Hochhaus]]', 'برج سكني'],
        ['صفة + اسم', '[[rot]] + [[der Wein]]', '[[der Rotwein]]', 'نبيذ أحمر'],
        ['صفة + اسم', '[[klein]] + [[das Geld]]', '[[das Kleingeld]]', 'فراطة، نقود معدنية']
      ], search: false } },
      { h: 'أكثر من كلمتين، والجمع' },
      { p: 'يمكن تركيب ثلاث كلمات أو أكثر: [[das Haus]] + [[die Tür]] + [[der Schlüssel]] = [[der Haustürschlüssel]] (مفتاح باب البيت). الأداة **der** من [[Schlüssel]].\nوفي الجمع يتغير **الجزء الأخير فقط**: [[die Haustür]] ← [[die Haustüren]]، [[das Kinderzimmer]] ← [[die Kinderzimmer]].' },
      { note: 'النبرة: في الكلمة المركبة نضغط عادةً على **الجزء الأول**: [[Kinderzimmer]] (KIN-der-zimmer)، [[Haustür]] (HAUS-tür). وتكتب الكلمة المركبة دائمًا **كلمة واحدة** وبحرف كبير في أولها.' },
      { warn: 'لا تكتب الكلمة المركبة منفصلة: [[Haus Tür]] خطأ، الصحيح [[Haustür]]. ولا تأخذ الأداة من الكلمة الأولى: [[das Haustür]] خطأ، الصحيح [[die Haustür]].' },
      { ex: [
        ['Der Apfelsaft steht im Kühlschrank.', 'عصير التفاح موجود في البراد.'],
        ['Unser Kinderzimmer ist hell und gemütlich.', 'غرفة أطفالنا مضيئة ومريحة.'],
        ['Wo ist die nächste Bushaltestelle?', 'أين أقرب موقف باص؟'],
        ['Ich habe meinen Haustürschlüssel vergessen.', 'نسيت مفتاح باب البيت.'],
        ['Hast du Kleingeld für den Parkplatz?', 'هل معك فراطة لموقف السيارات؟'],
        ['Im Sommer gehen wir oft ins Schwimmbad.', 'في الصيف نذهب كثيرًا إلى المسبح.'],
        ['Meine Schwester wohnt in einem Hochhaus.', 'أختي تسكن في برج سكني.'],
        ['Die Waschmaschine ist leider kaputt.', 'الغسالة معطلة للأسف.'],
        ['Kannst du mir deine Handynummer geben?', 'هل يمكنك أن تعطيني رقم موبايلك؟']
      ] },
      { note: 'الخلاصة: الكلمة الأخيرة = المعنى الأساسي + الأداة + الجمع. الكلمة الأولى = الوصف. أحيانًا بينهما حرف ربط مثل {{-s-}} أو {{-n-}}. اكتبها كلمة واحدة.' }
    ],
    ex: [
      { type: 'choice', q: '___ Haustür ist offen.', opts: ['Der', 'Die', 'Das'], a: 'Die', why: 'الكلمة الأخيرة [[die Tür]] مؤنثة، فتصير [[die Haustür]].' },
      { type: 'choice', q: '___ Schreibtisch ist neu.', opts: ['Der', 'Die', 'Das'], a: 'Der', why: 'الكلمة الأخيرة [[der Tisch]] مذكرة.' },
      { type: 'choice', q: '___ Kinderzimmer ist klein.', opts: ['Der', 'Die', 'Das'], a: 'Das', why: 'الكلمة الأخيرة [[das Zimmer]] محايدة.' },
      { type: 'choice', q: '___ Hochhaus hat zwanzig Etagen.', opts: ['Der', 'Die', 'Das'], a: 'Das', why: 'الأداة من [[das Haus]]، والصفة [[hoch]] لا تؤثر.' },
      { type: 'choice', q: 'Ein Blumentopf ist ein ___.', opts: ['Topf', 'Blume'], a: 'Topf', why: 'الكلمة الأخيرة هي المعنى الأساسي: [[der Blumentopf]] هو وعاء (Topf) للزهور.' },
      { type: 'input', q: 'Arbeit + Platz = der ___ (mit Fugen-s)', a: ['Arbeitsplatz'], why: 'نضع {{-s-}} بين الكلمتين: [[der Arbeitsplatz]]، والأداة من [[der Platz]].' },
      { type: 'input', q: 'Straße + Bahn = die ___', a: ['Straßenbahn'], why: '[[Straße]] كلمة مؤنثة تنتهي بـ {{-e}}، فنضيف {{-n-}}: [[die Straßenbahn]].' },
      { type: 'input', q: 'schwimmen + Bad = das ___', a: ['Schwimmbad'], why: 'نحذف {{-en}} من المصدر ونأخذ الجذر [[schwimm]]: [[das Schwimmbad]].' },
      { type: 'input', q: 'Ein Haustürschlüssel, zwei ___', a: ['Haustürschlüssel'], why: 'الجمع من الكلمة الأخيرة: [[der Schlüssel]] ← [[die Schlüssel]] (بدون تغيير).' },
      { type: 'order', words: ['Wohnzimmer', 'unser', 'groß', 'ist', 'sehr'], a: ['Unser Wohnzimmer ist sehr groß.', 'Sehr groß ist unser Wohnzimmer.'], ar: 'غرفة جلوسنا كبيرة جدًا.' },
      { type: 'order', words: ['Apfelsaft', 'der', 'kalt', 'ist'], a: ['Der Apfelsaft ist kalt.'], ar: 'عصير التفاح بارد.' }
    ]
  },

  /* ================= 48: Verben mit weg, los, mit, her, hin, zurück ================= */
  {
    n: 48,
    id: 'verben-weg-los-mit',
    level: 'A1',
    group: 'Wörter und Wortbildung',
    de: 'Verben mit weg, los, mit, her, hin, zurück',
    ar: 'الأفعال المركبة مع weg و los و mit و her و hin و zurück',
    blocks: [
      { p: 'نستطيع أن نصنع أفعالًا جديدة كثيرة بإضافة كلمة صغيرة قبل فعل نعرفه. مثلًا: [[kommen]] (يأتي) + [[mit]] = [[mitkommen]] (يأتي معنا). هذه الكلمات الصغيرة [[weg]]، [[los]]، [[mit]]، [[her]]، [[hin]]، [[zurück]] تتصرف مثل **البادئات المنفصلة** تمامًا: تنفصل عن الفعل وتذهب إلى **آخر الجملة**.' },
      { h: 'معنى كل بادئة' },
      { table: { head: ['البادئة', 'الفكرة', 'أفعال شائعة'], rows: [
        ['[[weg]]', 'بعيدًا، مغادرة المكان، الاختفاء', '[[weggehen]] يذهب/يغادر، [[wegfahren]] يسافر/يغادر بالسيارة، [[wegwerfen]] يرمي (في القمامة)، [[weglaufen]] يهرب'],
        ['[[los]]', 'البدء بالحركة، الانطلاق', '[[losfahren]] ينطلق (بمركبة)، [[losgehen]] ينطلق مشيًا/يبدأ، [[loslaufen]] يبدأ بالركض'],
        ['[[mit]]', 'مع الآخرين، معنا', '[[mitkommen]] يأتي معنا، [[mitnehmen]] يأخذ معه، [[mitbringen]] يجلب معه، [[mitmachen]] يشارك'],
        ['[[her]]', 'نحو المتكلم، إلى هنا', '[[herkommen]] يأتي إلى هنا، [[herbringen]] يحضر إلى هنا'],
        ['[[hin]]', 'بعيدًا عن المتكلم نحو مكان، إلى هناك', '[[hingehen]] يذهب إلى هناك، [[hinfahren]] يسافر إلى هناك'],
        ['[[zurück]]', 'رجوعًا، إعادة', '[[zurückkommen]] يرجع، [[zurückgeben]] يعيد (شيئًا)، [[zurückrufen]] يعاود الاتصال، [[zurückfahren]] يرجع بمركبة']
      ], search: false } },
      { h: 'مكان البادئة في الجملة' },
      { p: 'في الجملة الخبرية والسؤال: الفعل المصرّف في مكانه المعتاد، والبادئة في **آخر الجملة**.\nمع فعل ناقص (Modalverb): الفعل يبقى كاملًا في الآخر: [[Ich will mitkommen.]]\nفي Perfekt: نضع {{ge}} **بين** البادئة والفعل: [[mitgekommen]] (mit{{ge}}kommen).\nفي الأمر: البادئة في الآخر: [[Komm mit!]]' },
      { table: { head: ['الفعل', 'Präsens', 'مع Modalverb', 'Perfekt'], rows: [
        ['[[mitkommen]]', '[[Ich komme heute mit.]]', '[[Ich will heute mitkommen.]]', '[[Ich bin mitgekommen.]] (mit{{ge}}kommen)'],
        ['[[weggehen]]', '[[Er geht um zehn weg.]]', '[[Er muss um zehn weggehen.]]', '[[Er ist weggegangen.]] (weg{{ge}}gangen)'],
        ['[[losfahren]]', '[[Wir fahren gleich los.]]', '[[Wir können gleich losfahren.]]', '[[Wir sind losgefahren.]] (los{{ge}}fahren)'],
        ['[[zurückkommen]]', '[[Sie kommt morgen zurück.]]', '[[Sie möchte morgen zurückkommen.]]', '[[Sie ist zurückgekommen.]] (zurück{{ge}}kommen)'],
        ['[[mitnehmen]]', '[[Ich nehme einen Schirm mit.]]', '[[Ich soll einen Schirm mitnehmen.]]', '[[Ich habe einen Schirm mitgenommen.]] (mit{{ge}}nommen)'],
        ['[[zurückgeben]]', '[[Du gibst mir das Buch zurück.]]', '[[Du musst mir das Buch zurückgeben.]]', '[[Du hast mir das Buch zurückgegeben.]] (zurück{{ge}}geben)']
      ], search: false } },
      { note: 'أفعال الحركة ([[weggehen]]، [[losfahren]]، [[mitkommen]]، [[zurückkommen]]، [[hingehen]]...) تأخذ في Perfekt الفعل المساعد **sein**. أما [[mitnehmen]] و[[zurückgeben]] و[[wegwerfen]] فتأخذ **haben**.' },
      { h: 'hin أو her؟' },
      { p: '**[[her]]** = نحو المتكلم (إلى هنا). **[[hin]]** = بعيدًا عن المتكلم (إلى هناك).\nنفس الفكرة في أدوات السؤال: [[Woher kommst du?]] (من أين؟) و[[Wohin gehst du?]] (إلى أين؟). وفي الكلام اليومي يقسم الألمان هذه الكلمات: [[Wo kommst du her?]] و[[Wo gehst du hin?]]' },
      { table: { head: ['', 'المعنى', 'مثال'], rows: [
        ['[[Komm her!]]', 'تعال إلى هنا (عندي)', '[[Komm bitte her, ich zeige dir etwas.]]'],
        ['[[Geh hin!]]', 'اذهب إلى هناك', '[[Das Fest ist toll, geh doch hin!]]'],
        ['[[Wo kommst du her?]]', 'من أين أتيت؟', '[[Ich komme gerade vom Sport.]]'],
        ['[[Wo gehst du hin?]]', 'إلى أين تذهب؟', '[[Ich gehe zum Bäcker.]]']
      ], search: false } },
      { warn: 'خطأ شائع: إبقاء البادئة ملتصقة بالفعل: [[Ich mitkomme.]] خطأ. الصحيح: [[Ich komme mit.]] وكذلك [[Wann zurückkommst du?]] خطأ، الصحيح: [[Wann kommst du zurück?]] البادئة تلتصق بالفعل فقط في المصدر (مع Modalverb)، وفي آخر الجملة الفرعية، وفي Perfekt.' },
      { warn: 'لا تخلط بين [[mitkommen]] وحرف الجر [[mit]]: في [[Kommst du mit?]] لا نحتاج اسمًا بعد [[mit]]، فمعناه "هل تأتي معنا؟". أما [[Ich gehe mit dir.]] فهنا [[mit]] حرف جر وبعده [[dir]].' },
      { note: 'النبرة دائمًا على البادئة: [[mitkommen]] (MIT-kommen)، [[weggehen]] (WEG-gehen)، [[zurückkommen]] (zu-RÜCK-kommen). وانتبه: [[Was ist los?]] تعني "ماذا حدث؟"، وهنا [[los]] ليست بادئة فعل.' },
      { ex: [
        ['Wir gehen heute ins Kino. Kommst du mit?', 'سنذهب اليوم إلى السينما. هل تأتي معنا؟'],
        ['Der Zug fährt in fünf Minuten los.', 'القطار ينطلق بعد خمس دقائق.'],
        ['Wirf die alten Zeitungen bitte weg!', 'ارمِ الجرائد القديمة من فضلك!'],
        ['Ich rufe dich später zurück.', 'سأعاود الاتصال بك لاحقًا.'],
        ['Kannst du bitte Brot mitbringen?', 'هل يمكنك أن تجلب خبزًا معك؟'],
        ['Mein Bruder ist gestern zurückgekommen.', 'أخي رجع البارحة.'],
        ['Die Party ist bei Lena. Gehst du auch hin?', 'الحفلة عند لينا. هل تذهب أنت أيضًا إلى هناك؟'],
        ['Komm schnell her, das musst du sehen!', 'تعال إلى هنا بسرعة، يجب أن ترى هذا!'],
        ['Unser Hund ist heute Morgen weggelaufen.', 'هرب كلبنا هذا الصباح.']
      ] },
      { note: 'الخلاصة: [[weg]] بعيدًا، [[los]] انطلاق، [[mit]] معنا، [[her]] إلى هنا، [[hin]] إلى هناك، [[zurück]] رجوع. كلها تنفصل وتذهب إلى آخر الجملة، وفي Perfekt يأتي {{ge}} في الوسط.' }
    ],
    ex: [
      { type: 'choice', q: 'Wir gehen ins Kino. Kommst du ___?', opts: ['mit', 'weg', 'los'], a: 'mit', why: '[[mitkommen]] = يأتي معنا، والبادئة في آخر السؤال.' },
      { type: 'choice', q: 'Der Bus fährt um acht Uhr ___.', opts: ['los', 'her', 'mit'], a: 'los', why: '[[losfahren]] = ينطلق، أي يبدأ الحركة.' },
      { type: 'choice', q: 'Komm bitte ___! Ich will dir etwas zeigen.', opts: ['her', 'hin', 'weg'], a: 'her', why: 'الحركة نحو المتكلم = [[her]].' },
      { type: 'choice', q: 'Das Konzert ist super. Gehst du auch ___?', opts: ['hin', 'her', 'zurück'], a: 'hin', why: 'الذهاب بعيدًا عن المتكلم إلى مكان الحفل = [[hin]].' },
      { type: 'choice', q: 'Ich gebe dir dein Buch morgen ___.', opts: ['zurück', 'los', 'hin'], a: 'zurück', why: '[[zurückgeben]] = يعيد شيئًا لصاحبه.' },
      { type: 'input', q: 'Wann ___ du zurück? (kommen)', a: ['kommst'], why: 'الفعل المصرّف مع [[du]] هو [[kommst]]، والبادئة [[zurück]] في الآخر.' },
      { type: 'input', q: 'Er ist gestern früh ___. (weggehen, Perfekt)', a: ['weggegangen'], why: 'في Perfekt يأتي {{ge}} بين البادئة والفعل: [[weggegangen]] (weg{{ge}}gangen)، مع [[sein]] لأنه فعل حركة.' },
      { type: 'input', q: 'Wir sind um sieben Uhr ___. (losfahren, Perfekt)', a: ['losgefahren'], why: '[[los]] + {{ge}} + [[fahren]] = [[losgefahren]].' },
      { type: 'input', q: 'Wirf den alten Zettel bitte ___!', a: ['weg'], why: '[[wegwerfen]] = يرمي، وفي الأمر تذهب البادئة إلى الآخر.' },
      { type: 'order', words: ['nimmst', 'mit', 'du', 'Regenschirm', 'einen'], a: ['Nimmst du einen Regenschirm mit?'], ar: 'هل تأخذ معك مظلة؟' },
      { type: 'order', words: ['will', 'ich', 'mitkommen', 'morgen'], a: ['Ich will morgen mitkommen.', 'Morgen will ich mitkommen.'], ar: 'أريد أن آتي معكم غدًا.' }
    ]
  },

  /* ================= 49: Genusregeln ================= */
  {
    n: 49,
    id: 'genusregeln',
    level: 'A1',
    group: 'Wörter und Wortbildung',
    de: 'Genusregeln: der, die oder das?',
    ar: 'قواعد الجنس: der أم die أم das؟',
    blocks: [
      { p: 'كل اسم ألماني له جنس: مذكر **der** أو مؤنث **die** أو محايد **das**. الجنس في الألمانية لا يتطابق مع العربية، ولا يوجد نظام كامل يغطي كل الكلمات. لكن هناك **قواعد مفيدة جدًا** حسب **المعنى** وحسب **نهاية الكلمة**، تساعدك على معرفة الأداة لنسبة كبيرة من الكلمات.' },
      { h: 'der: حسب المعنى' },
      { table: { head: ['المجموعة', 'أمثلة', 'استثناءات مهمة'], rows: [
        ['أيام الأسبوع', '[[der Montag]]، [[der Freitag]]', ''],
        ['الأشهر', '[[der Januar]]، [[der August]]', ''],
        ['الفصول', '[[der Frühling]]، [[der Sommer]]، [[der Herbst]]، [[der Winter]]', ''],
        ['أوقات اليوم', '[[der Morgen]]، [[der Mittag]]، [[der Abend]]', '[[die Nacht]]'],
        ['الطقس', '[[der Regen]]، [[der Schnee]]، [[der Wind]]، [[der Nebel]]', '[[das Gewitter]]'],
        ['الاتجاهات', '[[der Norden]]، [[der Süden]]، [[der Osten]]، [[der Westen]]', ''],
        ['الأشخاص الذكور', '[[der Mann]]، [[der Vater]]، [[der Bruder]]، [[der Onkel]]', '']
      ], search: false } },
      { h: 'der: حسب النهاية' },
      { table: { head: ['النهاية', 'أمثلة', 'ملاحظة'], rows: [
        ['{{-er}} (شخص أو جهاز يقوم بفعل)', '[[der Lehrer]]، [[der Fahrer]]، [[der Bäcker]]، [[der Wecker]]', 'فقط إذا جاءت من فعل: [[lehren]] ← [[der Lehrer]]'],
        ['{{-ling}}', '[[der Frühling]]، [[der Schmetterling]]، [[der Lehrling]]', ''],
        ['{{-ismus}}', '[[der Tourismus]]، [[der Optimismus]]', ''],
        ['{{-or}}', '[[der Motor]]، [[der Doktor]]، [[der Monitor]]', ''],
        ['{{-ist}}', '[[der Polizist]]، [[der Tourist]]، [[der Journalist]]', '']
      ], search: false } },
      { h: 'die: حسب النهاية والمعنى' },
      { table: { head: ['النهاية', 'أمثلة', 'استثناءات مهمة'], rows: [
        ['{{-ung}}', '[[die Zeitung]]، [[die Wohnung]]، [[die Übung]]', ''],
        ['{{-heit}}', '[[die Freiheit]]، [[die Gesundheit]]، [[die Krankheit]]', ''],
        ['{{-keit}}', '[[die Möglichkeit]]، [[die Freundlichkeit]]', ''],
        ['{{-schaft}}', '[[die Freundschaft]]، [[die Mannschaft]]', ''],
        ['{{-ion}}', '[[die Information]]، [[die Region]]، [[die Lektion]]', ''],
        ['{{-tät}}', '[[die Universität]]، [[die Qualität]]، [[die Realität]]', ''],
        ['{{-ik}}', '[[die Musik]]، [[die Politik]]، [[die Grammatik]]', ''],
        ['{{-ei}}', '[[die Bäckerei]]، [[die Polizei]]، [[die Türkei]]', '[[das Ei]]'],
        ['{{-ie}}', '[[die Familie]]، [[die Biologie]]، [[die Fotografie]]', ''],
        ['{{-in}} (أنثى)', '[[die Lehrerin]]، [[die Ärztin]]، [[die Freundin]]', ''],
        ['{{-e}} (أغلب الكلمات)', '[[die Lampe]]، [[die Tasche]]، [[die Straße]]، [[die Blume]]', '[[der Name]]، [[der Junge]]، [[der Käse]]، [[das Ende]]، [[das Auge]]'],
        ['الأشخاص الإناث', '[[die Frau]]، [[die Mutter]]، [[die Tante]]', '[[das Mädchen]]']
      ], search: false } },
      { h: 'das: حسب النهاية والمعنى' },
      { table: { head: ['النهاية أو المجموعة', 'أمثلة', 'استثناءات مهمة'], rows: [
        ['{{-chen}} (تصغير)', '[[das Mädchen]]، [[das Brötchen]]، [[das Häuschen]]', ''],
        ['{{-lein}} (تصغير)', '[[das Büchlein]]، [[das Tischlein]]', ''],
        ['{{-ment}}', '[[das Dokument]]، [[das Instrument]]، [[das Medikament]]', '[[der Moment]]'],
        ['{{-um}}', '[[das Museum]]، [[das Zentrum]]، [[das Studium]]', ''],
        ['{{-o}}', '[[das Auto]]، [[das Kino]]، [[das Radio]]، [[das Büro]]', '[[der Euro]]'],
        ['{{Ge-}} في البداية', '[[das Gemüse]]، [[das Getränk]]، [[das Gebäude]]، [[das Geschenk]]', '[[die Geschichte]]، [[der Geburtstag]]'],
        ['مصدر الفعل كاسم', '[[das Essen]]، [[das Lesen]]، [[das Schwimmen]]', ''],
        ['الألوان كأسماء', '[[das Rot]]، [[das Blau]]، [[das Grün]]', ''],
        ['الحروف', '[[das A]]، [[das B]]، [[das Ü]]', '']
      ], search: false } },
      { h: 'الكلمات المركبة' },
      { p: 'في الكلمة المركبة تأخذ الأداة دائمًا من **الكلمة الأخيرة**: [[das Haus]] + [[die Tür]] = [[die Haustür]]، [[die Hand]] + [[das Tuch]] = [[das Handtuch]]، [[das Obst]] + [[der Salat]] = [[der Obstsalat]].' },
      { warn: 'لا تعتمد على العربية لتعرف الجنس! "الباب" مذكر في العربية لكن [[die Tür]] مؤنثة. "الشمس" مؤنثة ولكن "القمر" مذكر، وفي الألمانية [[die Sonne]] و[[der Mond]] (تطابق بالصدفة فقط). و"البنت" مؤنثة لكن [[das Mädchen]] محايدة بسبب النهاية {{-chen}}. **النهاية أقوى من المعنى**.' },
      { warn: 'ليست كل كلمة تنتهي بـ {{-er}} مذكرة! القاعدة تعمل فقط للأشخاص والأجهزة المشتقة من فعل. انتبه: [[die Mutter]]، [[die Butter]]، [[das Fenster]]، [[das Zimmer]]، [[das Wasser]]، [[das Messer]].' },
      { note: 'نصيحة للحفظ: احفظ كل اسم جديد **مع أداته** دائمًا، ولا تحفظ [[Tisch]] وحدها بل [[der Tisch]]. ويمكنك استخدام الألوان في دفترك: الأزرق لـ der، الأحمر لـ die، الأخضر لـ das.' },
      { ex: [
        ['Der Winter in Deutschland ist oft grau.', 'الشتاء في ألمانيا رمادي غالبًا.'],
        ['Die Zeitung liegt auf dem Küchentisch.', 'الجريدة على طاولة المطبخ.'],
        ['Das Mädchen liest ein Buch.', 'البنت تقرأ كتابًا.'],
        ['Die Universität ist nicht weit von hier.', 'الجامعة ليست بعيدة من هنا.'],
        ['Der Polizist zeigt uns den Weg.', 'الشرطي يدلنا على الطريق.'],
        ['Das Museum ist am Montag geschlossen.', 'المتحف مغلق يوم الإثنين.'],
        ['Die Freundschaft ist mir sehr wichtig.', 'الصداقة مهمة جدًا بالنسبة لي.'],
        ['Das Schwimmen macht mir großen Spaß.', 'السباحة تمتعني كثيرًا.'],
        ['Der Regen hört endlich auf.', 'المطر يتوقف أخيرًا.'],
        ['Das Gemüse vom Markt ist sehr frisch.', 'الخضار من السوق طازجة جدًا.']
      ] },
      { note: 'الخلاصة: **der**: أيام، أشهر، فصول، طقس، اتجاهات، ذكور، {{-ling}}، {{-ismus}}، {{-or}}، {{-ist}}. **die**: {{-ung}}، {{-heit}}، {{-keit}}، {{-schaft}}، {{-ion}}، {{-tät}}، {{-ik}}، {{-ei}}، {{-ie}}، {{-in}} وأغلب {{-e}}. **das**: {{-chen}}، {{-lein}}، {{-ment}}، {{-um}}، {{-o}}، {{Ge-}}، المصادر، الألوان، الحروف.' }
    ],
    ex: [
      { type: 'choice', q: '___ Zeitung liegt auf dem Tisch.', opts: ['Der', 'Die', 'Das'], a: 'Die', why: 'الكلمات التي تنتهي بـ {{-ung}} مؤنثة دائمًا.' },
      { type: 'choice', q: '___ Frühling ist meine Lieblingsjahreszeit.', opts: ['Der', 'Die', 'Das'], a: 'Der', why: 'الفصول مذكرة، وكذلك النهاية {{-ling}}.' },
      { type: 'choice', q: '___ Mädchen spielt im Garten.', opts: ['Der', 'Die', 'Das'], a: 'Das', why: 'النهاية {{-chen}} تعطي دائمًا [[das]]، حتى لو كان المعنى أنثى.' },
      { type: 'choice', q: '___ Universität ist sehr groß.', opts: ['Der', 'Die', 'Das'], a: 'Die', why: 'الكلمات التي تنتهي بـ {{-tät}} مؤنثة.' },
      { type: 'choice', q: '___ Polizist hilft der alten Frau.', opts: ['Der', 'Die', 'Das'], a: 'Der', why: 'النهاية {{-ist}} مذكرة، وهو شخص ذكر.' },
      { type: 'choice', q: '___ Museum ist heute geschlossen.', opts: ['Der', 'Die', 'Das'], a: 'Das', why: 'الكلمات التي تنتهي بـ {{-um}} محايدة غالبًا.' },
      { type: 'choice', q: '___ Dezember ist kalt und dunkel.', opts: ['Der', 'Die', 'Das'], a: 'Der', why: 'كل الأشهر مذكرة.' },
      { type: 'choice', q: '___ Gemüse ist ganz frisch.', opts: ['Der', 'Die', 'Das'], a: 'Das', why: 'الكلمات التي تبدأ بـ {{Ge-}} محايدة غالبًا.' },
      { type: 'choice', q: '___ Musik ist zu laut.', opts: ['Der', 'Die', 'Das'], a: 'Die', why: 'الكلمات التي تنتهي بـ {{-ik}} مؤنثة.' },
      { type: 'input', q: '___ Freundschaft ist sehr wichtig.', a: ['Die'], why: 'الكلمات التي تنتهي بـ {{-schaft}} مؤنثة دائمًا.' },
      { type: 'input', q: '___ Schwimmen macht Spaß.', a: ['Das'], why: 'المصدر الذي يصبح اسمًا يأخذ دائمًا [[das]].' },
      { type: 'order', words: ['Lehrerin', 'die', 'nett', 'ist', 'neue'], a: ['Die neue Lehrerin ist nett.'], ar: 'المعلمة الجديدة لطيفة.' }
    ]
  },

  /* ================= 50: Modalpartikeln ================= */
  {
    n: 50,
    id: 'modalpartikeln',
    level: 'A2',
    group: 'Wörter und Wortbildung',
    de: 'Modalpartikeln: denn, doch, mal, ja, eigentlich, aber, halt',
    ar: 'الكلمات الصغيرة التي تعطي الكلام نغمة: denn و doch و mal و ja و eigentlich و aber و halt',
    blocks: [
      { p: 'في الكلام اليومي يضع الألمان كلمات صغيرة في وسط الجملة لا تغيّر المعنى الأساسي، لكنها تغيّر **النغمة والإحساس**: تجعل الطلب ألطف، أو تُظهر الدهشة، أو الاهتمام، أو الاستسلام للأمر الواقع. تسمى هذه الكلمات **Modalpartikeln**. بدونها يبدو كلامك صحيحًا لكنه أحيانًا جاف أو آمِر.' },
      { p: 'قارن: [[Komm mit!]] (تعال معنا! أمر مباشر) و[[Komm doch mit!]] (تعال معنا، شو رأيك؟ دعوة ودّية). الجملتان صحيحتان، لكن الثانية أدفأ بكثير.' },
      { h: 'كل كلمة ونغمتها' },
      { table: { head: ['الكلمة', 'نوع الجملة', 'ماذا تضيف؟', 'مثال', 'ما يشبهها في العامية'], rows: [
        ['[[denn]]', 'سؤال', 'اهتمام، فضول، أو دهشة. تجعل السؤال أقل جفافًا', '[[Was ist denn los?]]', 'شو صاير؟ / شو القصة؟'],
        ['[[doch]]', 'أمر', 'تشجيع ودعوة لطيفة، أو أحيانًا نفاد صبر', '[[Komm doch mit!]]', 'تعال يا رجل! / يلا تعال'],
        ['[[doch]]', 'خبر', 'تذكير بشيء يعرفه الطرفان', '[[Das weißt du doch!]]', 'إنت بتعرف هالشي!'],
        ['[[mal]]', 'طلب أو أمر', 'تخفيف الطلب وجعله عابرًا وبسيطًا', '[[Hilf mir mal!]]', 'ساعدني شوي'],
        ['[[ja]]', 'خبر/تعجب', 'دهشة، أو شيء معروف وواضح للجميع', '[[Das ist ja toll!]]', 'واو، هاد رائع!'],
        ['[[eigentlich]]', 'سؤال', 'سؤال جانبي أو تغيير الموضوع: "بالمناسبة"', '[[Wie heißt du eigentlich?]]', 'إلا شو اسمك؟'],
        ['[[eigentlich]]', 'خبر', 'في الأصل / في الحقيقة', '[[Ich habe eigentlich keine Zeit.]]', 'بالأصل ما عندي وقت'],
        ['[[aber]]', 'تعجب', 'دهشة أو إعجاب قوي', '[[Das ist aber schön!]]', 'ما أحلاه!'],
        ['[[halt]]', 'خبر', 'قبول بالأمر الواقع: لا يمكن تغييره', '[[Das ist halt so.]]', 'هيك الوضع، شو بدنا نعمل']
      ], search: false } },
      { h: 'مكان الكلمة في الجملة' },
      { p: 'الـ Modalpartikeln تأتي في **وسط الجملة**، بعد الفعل المصرّف وعادةً بعد الضمائر. **لا تأتي أبدًا في أول الجملة**، و**لا نضغط عليها** في النطق.\n[[Was ist denn los?]] (بعد الفعل [[ist]])\n[[Kannst du mir mal helfen?]] (بعد الضمائر [[du mir]])\nويمكن الجمع بين كلمتين: [[Komm doch mal vorbei!]] (مرّ علينا بأي وقت).' },
      { warn: 'خطأ شائع: الترجمة الحرفية! [[ja]] هنا ليست "نعم"، و[[denn]] ليست "لأن"، و[[aber]] ليست "لكن"، و[[mal]] ليست "مرة". في [[Das ist aber teuer!]] لا يوجد أي معنى للاستدراك، بل معناها "يا له من غالٍ!". انظر إلى مكان الكلمة: في وسط الجملة وبدون ضغط = Modalpartikel.' },
      { warn: 'لا تضع [[denn]] في أول السؤال: [[Denn was ist los?]] خطأ. في أول الجملة الثانية (Position 0) [[denn]] تعني "لأن": [[Ich bleibe zu Hause, denn ich bin krank.]] أما في السؤال فمكانها بعد الفعل: [[Was ist denn los?]]' },
      { note: 'الكلمة [[doch]] لها أيضًا استعمال آخر كجواب: نقول [[Doch!]] للرد بالإيجاب على سؤال منفي: [[Kommst du nicht mit?]] ([[Doch!]] بلى، آتي). هذا ليس Modalpartikel بل كلمة جواب، وهنا نضغط عليها.' },
      { ex: [
        ['Was ist denn los? Du siehst müde aus.', 'شو صاير؟ تبدو متعبًا.'],
        ['Komm doch heute Abend mit!', 'تعال معنا الليلة!'],
        ['Kannst du mal das Fenster aufmachen?', 'ممكن تفتح الشباك شوي؟'],
        ['Du bist ja schon da!', 'أنت هنا بالفعل! (دهشة)'],
        ['Woher kommst du eigentlich?', 'إلا من وين أنت بالأصل؟'],
        ['Das Essen schmeckt aber gut!', 'ما أطيب هذا الأكل!'],
        ['Der Bus ist weg. Dann gehen wir halt zu Fuß.', 'راح الباص. طيب، نمشي على أقدامنا.'],
        ['Ruf mich doch mal an!', 'اتصل بي بأي وقت!'],
        ['Ich habe eigentlich keine Lust, aber ich komme.', 'بالأصل ما عندي رغبة، لكني سآتي.'],
        ['Das weißt du doch!', 'إنت بتعرف هالشي!']
      ] },
      { note: 'هذه الكلمات أساسية في **الكلام اليومي**، لكن في الرسائل الرسمية (للدوائر الحكومية مثلًا) استعملها قليلًا جدًا أو لا تستعملها. الخلاصة: [[denn]] في السؤال للاهتمام، [[doch]] للتشجيع أو التذكير، [[mal]] لتخفيف الطلب، [[ja]] للدهشة أو المعروف، [[eigentlich]] للسؤال الجانبي، [[aber]] للإعجاب، [[halt]] للأمر الواقع.' }
    ],
    ex: [
      { type: 'choice', q: 'Was ist ___ los? Du siehst traurig aus.', opts: ['denn', 'mal', 'halt'], a: 'denn', why: 'في السؤال نستعمل [[denn]] لإظهار الاهتمام والقلق.' },
      { type: 'choice', q: 'Hilf mir ___! Die Tasche ist so schwer.', opts: ['mal', 'denn', 'eigentlich'], a: 'mal', why: '[[mal]] تخفف الطلب في جملة الأمر. [[denn]] للأسئلة فقط.' },
      { type: 'choice', q: 'Du hast die Prüfung bestanden? Das ist ___ toll!', opts: ['ja', 'denn', 'mal'], a: 'ja', why: '[[ja]] في جملة التعجب تعبّر عن الدهشة والفرح.' },
      { type: 'choice', q: 'Wir kennen uns schon lange. Wie heißt du ___ mit Nachnamen?', opts: ['eigentlich', 'mal', 'halt'], a: 'eigentlich', why: '[[eigentlich]] في السؤال تعني "بالمناسبة": سؤال عن شيء لم نسأله من قبل.' },
      { type: 'choice', q: 'Der Bus ist weg. Dann gehen wir ___ zu Fuß.', opts: ['halt', 'denn', 'eigentlich'], a: 'halt', why: '[[halt]] = نقبل الأمر الواقع لأنه لا يوجد حل آخر.' },
      { type: 'choice', q: 'Du bist ___ groß geworden!', opts: ['aber', 'denn', 'mal'], a: 'aber', why: '[[aber]] في التعجب تعني الدهشة: "كم كبرت!"، وليست "لكن".' },
      { type: 'choice', q: 'Komm ___ mit! Es wird bestimmt lustig.', opts: ['doch', 'denn', 'eigentlich'], a: 'doch', why: '[[doch]] في الأمر = دعوة وتشجيع لطيف.' },
      { type: 'input', q: 'Setz dich ___! Hier ist noch Platz. (doch oder denn?)', a: ['doch'], why: 'هذه جملة أمر ودعوة ودّية، فنستعمل [[doch]]. [[denn]] للأسئلة.' },
      { type: 'input', q: 'Wo wohnst du ___? Das habe ich dich nie gefragt. (eigentlich oder halt?)', a: ['eigentlich'], why: 'سؤال جانبي عن شيء جديد = [[eigentlich]].' },
      { type: 'order', words: ['mal', 'kurz', 'du', 'kannst', 'kommen'], a: ['Kannst du mal kurz kommen?', 'Kannst du kurz mal kommen?'], ar: 'ممكن تجي لحظة؟' },
      { type: 'order', words: ['ist', 'das', 'so', 'halt'], a: ['Das ist halt so.', 'So ist das halt.'], ar: 'هيك الوضع، ما في شي نعمله.' }
    ]
  },

  /* ================= 51: Wortbildung ================= */
  {
    n: 51,
    id: 'wortbildung',
    level: 'A2',
    group: 'Wörter und Wortbildung',
    de: 'Wortbildung: neue Wörter aus Wörtern',
    ar: 'اشتقاق الكلمات: كلمات جديدة من كلمات تعرفها',
    blocks: [
      { p: 'إذا عرفت كلمة واحدة، فيمكنك غالبًا أن تفهم أو تصنع كلمات أخرى منها بإضافة **لاحقة** في آخرها أو **سابقة** في أولها. هذا مثل الاشتقاق في العربية: كتب، كاتب، مكتوب. في هذا الدرس نتعلم أهم اللواحق والسوابق، والجميل أن **اللاحقة غالبًا تحدد الأداة أيضًا**.' },
      { h: '1. التصغير: -chen و -lein' },
      { p: 'نضيف {{-chen}} (الأكثر استعمالًا) أو {{-lein}} لنصغّر الشيء أو لنعبّر عن المحبة. أربع قواعد:\n- الأداة دائمًا **das**، مهما كانت أداة الأصل.\n- الحروف [[a]]، [[o]]، [[u]]، [[au]] تأخذ غالبًا **Umlaut**.\n- إذا انتهت الكلمة بـ {{-e}} نحذفها.\n- الجمع مثل المفرد: [[die Brötchen]].' },
      { table: { head: ['الأصل', 'التصغير', 'المعنى'], rows: [
        ['[[das Haus]]', '[[das Häuschen]] (H{{äu}}schen)', 'بيت صغير'],
        ['[[das Brot]]', '[[das Brötchen]] (Br{{ö}}tchen)', 'خبزة صغيرة (صمّونة)'],
        ['[[die Katze]]', '[[das Kätzchen]] (K{{ä}}tzchen)', 'قطة صغيرة'],
        ['[[die Blume]]', '[[das Blümchen]] (Bl{{ü}}mchen)', 'زهرة صغيرة'],
        ['[[der Hund]]', '[[das Hündchen]] (H{{ü}}ndchen)', 'كلب صغير'],
        ['[[das Buch]]', '[[das Büchlein]] (B{{ü}}chlein)', 'كتيّب']
      ], search: false } },
      { h: '2. أشخاص من أفعال: -er و -erin' },
      { p: 'نأخذ جذر الفعل ونضيف {{-er}} للرجل (der) و{{-erin}} للمرأة (die). أحيانًا يأتي Umlaut. ونفس النهاية {{-er}} تعطي أيضًا أسماء **أجهزة**: [[wecken]] ← [[der Wecker]] (المنبه)، [[drucken]] ← [[der Drucker]] (الطابعة).' },
      { table: { head: ['الفعل', 'رجل (der)', 'امرأة (die)', 'المعنى'], rows: [
        ['[[lehren]]', '[[der Lehrer]]', '[[die Lehrerin]]', 'معلم/معلمة'],
        ['[[fahren]]', '[[der Fahrer]]', '[[die Fahrerin]]', 'سائق/سائقة'],
        ['[[spielen]]', '[[der Spieler]]', '[[die Spielerin]]', 'لاعب/لاعبة'],
        ['[[malen]]', '[[der Maler]]', '[[die Malerin]]', 'رسام/رسامة'],
        ['[[backen]]', '[[der Bäcker]] (B{{ä}}cker)', '[[die Bäckerin]] (B{{ä}}ckerin)', 'خباز/خبازة'],
        ['[[verkaufen]]', '[[der Verkäufer]] (Verk{{ä}}ufer)', '[[die Verkäuferin]] (Verk{{ä}}uferin)', 'بائع/بائعة']
      ], search: false } },
      { h: '3. المؤنث: -in' },
      { p: 'لأي اسم يدل على رجل نضيف {{-in}} لنحصل على المؤنث، والأداة **die**. أحيانًا يأتي Umlaut. والجمع {{-innen}}: [[die Lehrerinnen]].\n[[der Arzt]] ← [[die Ärztin]]، [[der Koch]] ← [[die Köchin]]، [[der Freund]] ← [[die Freundin]]، [[der Nachbar]] ← [[die Nachbarin]]، [[der Student]] ← [[die Studentin]].' },
      { h: '4. أسماء من أفعال: -ung' },
      { p: 'نضيف {{-ung}} إلى جذر الفعل فنحصل على اسم، والأداة دائمًا **die**. والجمع {{-ungen}}.' },
      { table: { head: ['الفعل', 'الاسم', 'المعنى'], rows: [
        ['[[wohnen]]', '[[die Wohnung]]', 'شقة'],
        ['[[erklären]]', '[[die Erklärung]]', 'شرح، توضيح'],
        ['[[bestellen]]', '[[die Bestellung]]', 'طلبية'],
        ['[[einladen]]', '[[die Einladung]]', 'دعوة'],
        ['[[übersetzen]]', '[[die Übersetzung]]', 'ترجمة'],
        ['[[üben]]', '[[die Übung]]', 'تمرين']
      ], search: false } },
      { h: '5. أسماء من صفات: -heit و -keit' },
      { p: 'نضيف {{-heit}} أو {{-keit}} إلى الصفة فنحصل على اسم معنوي، والأداة دائمًا **die**.\n{{-keit}} تأتي بعد الصفات المنتهية بـ {{-ig}} و{{-lich}} و{{-bar}} و{{-sam}} وبعض صفات {{-er}}. و{{-heit}} لأغلب الصفات الأخرى.' },
      { table: { head: ['الصفة', 'الاسم', 'المعنى'], rows: [
        ['[[frei]]', '[[die Freiheit]] (frei{{-heit}})', 'الحرية'],
        ['[[krank]]', '[[die Krankheit]] (krank{{-heit}})', 'المرض'],
        ['[[gesund]]', '[[die Gesundheit]] (gesund{{-heit}})', 'الصحة'],
        ['[[freundlich]]', '[[die Freundlichkeit]] (freundlich{{-keit}})', 'اللطف'],
        ['[[möglich]]', '[[die Möglichkeit]] (möglich{{-keit}})', 'الإمكانية'],
        ['[[pünktlich]]', '[[die Pünktlichkeit]] (pünktlich{{-keit}})', 'الالتزام بالمواعيد'],
        ['[[sauber]]', '[[die Sauberkeit]] (sauber{{-keit}})', 'النظافة']
      ], search: false } },
      { h: '6. صفات جديدة: -bar و -ig و -lich' },
      { table: { head: ['اللاحقة', 'المعنى', 'أمثلة'], rows: [
        ['{{-bar}} (من فعل)', '"يمكن أن يُفعل"', '[[essen]] ← [[essbar]] (صالح للأكل)، [[waschen]] ← [[waschbar]] (قابل للغسل)، [[bezahlen]] ← [[bezahlbar]] (بسعر معقول)'],
        ['{{-ig}} (من اسم)', '"فيه كثير من..."', '[[die Sonne]] ← [[sonnig]] (مشمس)، [[der Wind]] ← [[windig]]، [[das Salz]] ← [[salzig]] (مالح)، [[der Durst]] ← [[durstig]] (عطشان)'],
        ['{{-lich}} (من اسم)', '"له صفة..." أو "كل..."', '[[der Freund]] ← [[freundlich]] (لطيف)، [[die Gefahr]] ← [[gefährlich]] (خطير)، [[der Tag]] ← [[täglich]] (يومي)، [[das Glück]] ← [[glücklich]] (سعيد)']
      ], search: false } },
      { h: '7. النفي: un-' },
      { p: 'نضيف {{un-}} في أول الصفة فيصير معناها عكسيًا: [[glücklich]] ← [[unglücklich]]، [[freundlich]] ← [[unfreundlich]]، [[möglich]] ← [[unmöglich]]، [[pünktlich]] ← [[unpünktlich]]، [[bequem]] ← [[unbequem]]، [[wichtig]] ← [[unwichtig]].' },
      { warn: 'لا تضع {{un-}} على كل صفة! الصفات الأساسية لها كلمة عكسية خاصة: عكس [[groß]] هو [[klein]] وليس "ungroß"، وعكس [[teuer]] هو [[billig]]، وعكس [[alt]] هو [[neu]] أو [[jung]]. {{un-}} تأتي غالبًا مع الصفات الطويلة المشتقة مثل [[freundlich]] و[[möglich]].' },
      { warn: 'اللاحقة تقرر الأداة وليس الأصل: [[die Katze]] لكن [[das Kätzchen]]، [[der Lehrer]] لكن [[die Lehrerin]]، [[wohnen]] فعل لكن [[die Wohnung]]. ولا تنسَ Umlaut: [[Ärztin]] وليس "Arztin"، [[Brötchen]] وليس "Brotchen".' },
      { ex: [
        ['Zum Frühstück esse ich zwei Brötchen.', 'على الفطور آكل صمّونتين.'],
        ['Meine Nachbarin ist Ärztin.', 'جارتي طبيبة.'],
        ['Danke für die Einladung!', 'شكرًا على الدعوة!'],
        ['Gesundheit ist wichtiger als Geld.', 'الصحة أهم من المال.'],
        ['Heute ist es sonnig, aber windig.', 'اليوم مشمس لكن فيه رياح.'],
        ['Die Verkäuferin war sehr freundlich.', 'البائعة كانت لطيفة جدًا.'],
        ['Ist dieser Pilz essbar?', 'هل هذا الفطر صالح للأكل؟'],
        ['Das ist leider unmöglich.', 'هذا مستحيل للأسف.'],
        ['Die Wohnung ist schön, aber nicht bezahlbar.', 'الشقة جميلة لكن سعرها غير معقول.']
      ] },
      { note: 'الخلاصة: {{-chen}}/{{-lein}} = das + غالبًا Umlaut. {{-er}} = der (شخص أو جهاز)، {{-in}}/{{-erin}} = die. {{-ung}}، {{-heit}}، {{-keit}} = die. {{-bar}}، {{-ig}}، {{-lich}} تصنع صفات. {{un-}} تعكس معنى الصفة.' }
    ],
    ex: [
      { type: 'input', q: 'Die Katze ist noch sehr klein. Sie ist ein ___.', a: ['Kätzchen'], why: '[[Katze]] + {{-chen}}: نحذف {{-e}} ونضع Umlaut: [[das Kätzchen]].' },
      { type: 'choice', q: '___ Häuschen steht direkt am See.', opts: ['Der', 'Die', 'Das'], a: 'Das', why: 'كل كلمة بـ {{-chen}} أداتها [[das]].' },
      { type: 'input', q: 'Er verkauft Schuhe. Er ist ___ von Beruf.', a: ['Verkäufer', 'Schuhverkäufer'], why: '[[verkaufen]] + {{-er}} مع Umlaut = [[der Verkäufer]].' },
      { type: 'input', q: 'Mein Vater ist Arzt, und meine Mutter ist auch ___.', a: ['Ärztin'], why: '[[Arzt]] + {{-in}} مع Umlaut = [[die Ärztin]].' },
      { type: 'choice', q: 'Unsere neue ___ hat drei Zimmer. (wohnen)', opts: ['Wohnung', 'Wohnheit', 'Wohnkeit'], a: 'Wohnung', why: 'من الفعل نصنع اسمًا بـ {{-ung}}. {{-heit}} و{{-keit}} للصفات.' },
      { type: 'choice', q: 'Vielen Dank für Ihre ___! (freundlich)', opts: ['Freundlichkeit', 'Freundlichheit', 'Freundlichung'], a: 'Freundlichkeit', why: 'بعد الصفات المنتهية بـ {{-lich}} نستعمل {{-keit}}.' },
      { type: 'input', q: '___ ist wichtiger als Geld. (gesund)', a: ['Gesundheit'], why: '[[gesund]] + {{-heit}} = [[die Gesundheit]].' },
      { type: 'choice', q: 'Diese Pilze sind nicht ___. Iss sie bitte nicht!', opts: ['essbar', 'essig', 'esslich'], a: 'essbar', why: '{{-bar}} = يمكن أن يُفعل: [[essbar]] = صالح للأكل.' },
      { type: 'input', q: 'Heute scheint die Sonne. Es ist ___.', a: ['sonnig'], why: '[[die Sonne]] + {{-ig}} = [[sonnig]]، نحذف {{-e}} ونضيف {{-ig}}.' },
      { type: 'choice', q: 'Er kommt immer zu spät. Er ist sehr ___.', opts: ['unpünktlich', 'pünktlich', 'unspät'], a: 'unpünktlich', why: '{{un-}} تعكس المعنى: [[pünktlich]] ← [[unpünktlich]]. لا توجد كلمة "unspät".' },
      { type: 'input', q: 'Danke für deine ___! Ich komme gern zur Party. (einladen)', a: ['Einladung'], why: '[[einladen]] + {{-ung}} = [[die Einladung]].' },
      { type: 'order', words: ['ist', 'unmöglich', 'das', 'leider'], a: ['Das ist leider unmöglich.', 'Leider ist das unmöglich.'], ar: 'هذا مستحيل للأسف.' }
    ]
  }

);
