window.LESSONS = window.LESSONS || [];
window.LESSONS.push(

  /* ================= 17: Akkusativ ================= */
  {
    n: 17,
    id: 'akkusativ',
    level: 'A1',
    group: 'Nomen, Artikel und Pronomen',
    de: 'Der Akkusativ: das direkte Objekt',
    ar: 'حالة النصب (Akkusativ): المفعول به المباشر',
    blocks: [
      { p: 'في الجملة الألمانية يتغيّر شكل أداة التعريف أو النكرة حسب **وظيفة الاسم** في الجملة. الفاعل يكون في حالة [[Nominativ]]، أما **المفعول به المباشر** (الشيء أو الشخص الذي يقع عليه الفعل) فيكون غالبًا في حالة [[Akkusativ]]. مثال: [[Ich kaufe einen Apfel.]] الفاعل [[ich]]، والشيء الذي أشتريه [[einen Apfel]] هو المفعول به.' },
      { h: 'الخبر السار: المذكّر فقط يتغيّر' },
      { p: 'عند الانتقال من [[Nominativ]] إلى [[Akkusativ]] لا يتغيّر إلا **المذكّر المفرد**. المؤنث والمحايد والجمع تبقى كما هي تمامًا.' },
      { table: {
        head: ['', 'Nominativ', 'Akkusativ'],
        rows: [
          ['مذكّر (maskulin)', '[[der Tisch]] / [[ein Tisch]] / [[kein Tisch]]', 'de{{-n}} Tisch / ein{{-en}} Tisch / kein{{-en}} Tisch'],
          ['مؤنث (feminin)', '[[die Lampe]] / [[eine Lampe]] / [[keine Lampe]]', '[[die Lampe]] / [[eine Lampe]] / [[keine Lampe]]'],
          ['محايد (neutral)', '[[das Sofa]] / [[ein Sofa]] / [[kein Sofa]]', '[[das Sofa]] / [[ein Sofa]] / [[kein Sofa]]'],
          ['جمع (Plural)', '[[die Stühle]] / [[Stühle]] / [[keine Stühle]]', '[[die Stühle]] / [[Stühle]] / [[keine Stühle]]']
        ],
        search: false
      } },
      { note: 'قاعدة سريعة للحفظ: **der ← den، ein ← einen، kein ← keinen**. كل شيء آخر يبقى كما هو.' },
      { h: 'أفعال شائعة تأخذ Akkusativ' },
      { p: 'معظم الأفعال التي لها مفعول به مباشر تأخذ [[Akkusativ]]. هذه أهمها في المستوى A1:' },
      { table: {
        head: ['الفعل', 'المعنى', 'مثال'],
        rows: [
          ['[[haben]]', 'يملك / عنده', '[[Ich habe einen Bruder.]]'],
          ['[[brauchen]]', 'يحتاج', '[[Wir brauchen einen Drucker.]]'],
          ['[[kaufen]]', 'يشتري', '[[Sie kauft den Mantel.]]'],
          ['[[essen]]', 'يأكل', '[[Er isst einen Salat.]]'],
          ['[[trinken]]', 'يشرب', '[[Ich trinke keinen Kaffee.]]'],
          ['[[sehen]]', 'يرى', '[[Siehst du den Bus?]]'],
          ['[[suchen]]', 'يبحث عن', '[[Ich suche den Schlüssel.]]'],
          ['[[nehmen]]', 'يأخذ', '[[Ich nehme den Fisch.]]'],
          ['[[möchten]]', 'يرغب في', '[[Möchtest du einen Tee?]]'],
          ['[[es gibt]]', 'يوجد', '[[Hier gibt es einen Park.]]']
        ],
        search: false
      } },
      { ex: [
        ['Ich habe einen Hund und eine Katze.', 'عندي كلب وقطة.'],
        ['Wir brauchen keinen Fernseher.', 'لا نحتاج تلفازًا.'],
        ['Kaufst du den Rucksack?', 'هل ستشتري حقيبة الظهر؟'],
        ['Mein Vater trinkt jeden Morgen einen Kaffee.', 'يشرب أبي كل صباح فنجان قهوة.'],
        ['Im Dorf gibt es keinen Bahnhof.', 'لا توجد محطة قطار في القرية.'],
        ['Ich sehe den Mann, aber nicht die Frau.', 'أرى الرجل، لكن ليس المرأة.'],
        ['Sie sucht ein Zimmer in der Stadt.', 'هي تبحث عن غرفة في المدينة.'],
        ['Den Film finde ich langweilig.', 'أجد هذا الفيلم مملًا.']
      ] },
      { h: 'السؤال عن Akkusativ: wen? و was?' },
      { p: 'نسأل عن **الشخص** في [[Akkusativ]] بـ [[wen?]] (مَن؟)، وعن **الشيء** بـ [[was?]] (ماذا؟). مثال: [[Wen besuchst du?]] ← [[Ich besuche meinen Onkel.]] و [[Was kaufst du?]] ← [[Ich kaufe einen Pullover.]]' },
      { warn: 'خطأ شائع جدًا: [[Ich habe ein Bruder.]] ✗ الصحيح: [[Ich habe einen Bruder.]] ✓. كلمة [[Bruder]] مذكّرة، وبعد [[haben]] تصبح [[ein]] ← [[einen]]. وكذلك [[Es gibt ein Supermarkt.]] ✗ ← [[Es gibt einen Supermarkt.]] ✓' },
      { warn: 'بعد الفعل [[sein]] لا يوجد [[Akkusativ]]! نقول: [[Das ist ein Tisch.]] و [[Er ist der Lehrer.]] وليس [[einen Tisch]]. الفعل [[sein]] يربط الفاعل بخبره، وكلاهما في [[Nominativ]].' },
      { note: 'في العربية يُنصب المفعول به بتغيير الحركة في آخر الاسم (رأيتُ الرجلَ). في الألمانية تتغيّر **الأداة** وليس الاسم: [[der Mann]] ← [[den Mann]]. لذلك تعلّم دائمًا جنس الاسم مع الاسم نفسه.' },
      { note: 'الخلاصة: المفعول به المباشر = [[Akkusativ]]. فقط المذكّر يتغيّر: [[den]]، [[einen]]، [[keinen]]. السؤال: [[wen?]] للأشخاص و [[was?]] للأشياء.' }
    ],
    ex: [
      { type: 'choice', q: 'Ich brauche ___ Regenschirm.', opts: ['ein', 'einen', 'eine'], a: 'einen', why: '[[der Regenschirm]] مذكّر، وبعد [[brauchen]] يأتي [[Akkusativ]]: [[ein]] ← [[einen]].' },
      { type: 'choice', q: 'Siehst du ___ Katze dort?', opts: ['die', 'den', 'der'], a: 'die', why: '[[die Katze]] مؤنثة، والمؤنث لا يتغيّر في [[Akkusativ]].' },
      { type: 'choice', q: 'Das ist ___ Computer von Jonas.', opts: ['der', 'den', 'dem'], a: 'der', why: 'بعد الفعل [[sein]] نستخدم [[Nominativ]] وليس [[Akkusativ]].' },
      { type: 'input', q: 'Wir haben ___ Garten. (kein)', a: ['keinen'], why: '[[der Garten]] مذكّر، و [[kein]] ← [[keinen]] في [[Akkusativ]].' },
      { type: 'input', q: 'Es gibt hier ___ Bäckerei. (ein)', a: ['eine'], why: '[[die Bäckerei]] مؤنثة، فتبقى [[eine]] كما هي.' },
      { type: 'input', q: 'Ich nehme ___ Saft. (der)', a: ['den'], why: '[[der Saft]] مذكّر، و [[der]] ← [[den]] بعد [[nehmen]].' },
      { type: 'choice', q: '___ besuchst du am Wochenende? - Meine Oma.', opts: ['Wer', 'Wen', 'Was'], a: 'Wen', why: 'نسأل عن شخص هو المفعول به، لذلك نستخدم [[wen]].' },
      { type: 'choice', q: 'Sie kauft ___ Brot und zwei Brötchen.', opts: ['ein', 'einen', 'eine'], a: 'ein', why: '[[das Brot]] محايد، والمحايد لا يتغيّر في [[Akkusativ]].' },
      { type: 'input', q: 'Mein Bruder isst ___ Fleisch. (kein)', a: ['kein'], why: '[[das Fleisch]] محايد، فتبقى [[kein]] بلا نهاية.' },
      { type: 'order', words: ['einen', 'ich', 'suche', 'Parkplatz'], a: ['Ich suche einen Parkplatz.'], ar: 'أبحث عن موقف سيارات.' },
      { type: 'order', words: ['du', 'den', 'kennst', 'Nachbarn', 'neuen'], a: ['Kennst du den neuen Nachbarn?'], ar: 'هل تعرف الجار الجديد؟' }
    ]
  },

  /* ================= 18: Dativ ================= */
  {
    n: 18,
    id: 'dativ',
    level: 'A1',
    group: 'Nomen, Artikel und Pronomen',
    de: 'Der Dativ: Artikel, Präpositionen und die Frage wem?',
    ar: 'حالة الجر (Dativ): الأدوات وحروف الجر والسؤال wem?',
    blocks: [
      { p: 'الحالة الثالثة في الألمانية هي [[Dativ]]. تأتي غالبًا في موقفين: **بعد حروف جر معيّنة** مثل [[mit]] و [[zu]]، و**مع الشخص الذي نعطيه أو نساعده** (المفعول غير المباشر). في [[Dativ]] تتغيّر **كل** الأجناس، لا المذكّر فقط.' },
      { h: 'أدوات Dativ' },
      { table: {
        head: ['', 'Nominativ', 'Dativ (معرفة)', 'Dativ (نكرة / نفي)'],
        rows: [
          ['مذكّر', '[[der Mann]]', 'de{{-m}} Mann', 'ein{{-em}} / kein{{-em}} Mann'],
          ['مؤنث', '[[die Frau]]', 'de{{-r}} Frau', 'ein{{-er}} / kein{{-er}} Frau'],
          ['محايد', '[[das Kind]]', 'de{{-m}} Kind', 'ein{{-em}} / kein{{-em}} Kind'],
          ['جمع', '[[die Kinder]]', 'de{{-n}} Kinder{{-n}}', 'kein{{-en}} Kinder{{-n}}']
        ],
        search: false
      } },
      { note: 'في الجمع نضيف **{{-n}}** إلى آخر الاسم أيضًا: [[die Freunde]] ← [[mit den Freunden]]. إلا إذا كان الجمع ينتهي أصلًا بـ [[-n]] أو [[-s]]: [[mit den Frauen]]، [[mit den Autos]].' },
      { h: 'حروف الجر التي تأخذ Dativ دائمًا' },
      { table: {
        head: ['حرف الجر', 'المعنى', 'مثال'],
        rows: [
          ['[[mit]]', 'مع / بواسطة', '[[Ich fahre mit dem Fahrrad.]]'],
          ['[[von]]', 'من / لِـ (الملكية)', '[[Das Geschenk ist von meiner Tante.]]'],
          ['[[zu]]', 'إلى (شخص أو مكان)', '[[Ich gehe zu der Apotheke.]] = [[zur Apotheke]]'],
          ['[[bei]]', 'عند', '[[Er wohnt bei einem Freund.]]'],
          ['[[aus]]', 'من (الأصل / الداخل)', '[[Sie kommt aus dem Iran.]]'],
          ['[[nach]]', 'بعد', '[[Nach dem Essen trinken wir Tee.]]'],
          ['[[seit]]', 'منذ', '[[Seit einem Jahr lerne ich Deutsch.]]'],
          ['[[gegenüber]]', 'مقابل', '[[Die Bank ist gegenüber dem Kino.]]']
        ],
        search: false
      } },
      { h: 'الاختصارات المهمة' },
      { table: {
        head: ['الأصل', 'الاختصار', 'مثال'],
        rows: [
          ['[[zu dem]]', '[[zum]]', '[[Ich gehe zum Arzt.]]'],
          ['[[zu der]]', '[[zur]]', '[[Die Kinder gehen zur Schule.]]'],
          ['[[bei dem]]', '[[beim]]', '[[Er ist beim Friseur.]]'],
          ['[[von dem]]', '[[vom]]', '[[Ich komme gerade vom Training.]]']
        ],
        search: false
      } },
      { h: 'السؤال: wem?' },
      { p: 'نسأل عن الشخص في [[Dativ]] بـ [[wem?]]: [[Mit wem fährst du in den Urlaub?]] ← [[Mit meiner Schwester.]] بعض الأفعال تأخذ [[Dativ]] أيضًا مثل [[helfen]] و [[gehören]] و [[gefallen]]، وسندرسها في درس لاحق.' },
      { ex: [
        ['Ich fahre jeden Tag mit dem Bus zur Arbeit.', 'أذهب كل يوم بالحافلة إلى العمل.'],
        ['Wir essen heute bei meiner Mutter.', 'نأكل اليوم عند أمي.'],
        ['Der Brief ist von einem Kollegen.', 'الرسالة من زميل.'],
        ['Nach der Arbeit gehe ich zum Supermarkt.', 'بعد العمل أذهب إلى السوبرماركت.'],
        ['Sie spielt mit den Kindern im Garten.', 'تلعب مع الأطفال في الحديقة.'],
        ['Seit dem Sommer wohnen wir in Köln.', 'نسكن في كولونيا منذ الصيف.'],
        ['Mit wem telefonierst du so lange?', 'مع من تتكلم على الهاتف كل هذا الوقت؟'],
        ['Er kommt gerade aus dem Büro.', 'هو قادم الآن من المكتب.']
      ] },
      { warn: 'خطأ شائع: [[mit der Bus]] ✗ أو [[mit den Bus]] ✗. الصحيح: [[mit dem Bus]] ✓. حرف الجر [[mit]] يأخذ [[Dativ]] دائمًا، و [[der Bus]] مذكّر ← [[dem]].' },
      { warn: 'انتبه إلى [[der]]: في [[Nominativ]] هي للمذكّر، لكن في [[Dativ]] هي للمؤنث: [[mit der Lehrerin]]. لا تخلط بين الاثنين. وفي الجمع لا تنسَ [[-n]]: [[mit den Freunden]] وليس [[mit den Freunde]].' },
      { note: 'الخلاصة: [[dem]] / [[der]] / [[dem]] / [[den]] + [[-n]]، و [[einem]] / [[einer]] / [[einem]]. بعد [[mit]]، [[von]]، [[zu]]، [[bei]]، [[aus]]، [[nach]]، [[seit]] يأتي [[Dativ]] دائمًا. السؤال: [[wem?]]' }
    ],
    ex: [
      { type: 'choice', q: 'Ich fahre mit ___ Zug nach Hamburg.', opts: ['der', 'dem', 'den'], a: 'dem', why: '[[der Zug]] مذكّر، وبعد [[mit]] يأتي [[Dativ]]: [[dem]].' },
      { type: 'choice', q: 'Wir wohnen bei ___ Familie in Berlin.', opts: ['einer', 'einem', 'eine'], a: 'einer', why: '[[die Familie]] مؤنثة، و [[eine]] ← [[einer]] في [[Dativ]].' },
      { type: 'input', q: 'Er spricht mit ___ Nachbarn. (die, Plural)', a: ['den'], why: 'الجمع في [[Dativ]] هو [[den]]، والاسم يأخذ [[-n]]: [[den Nachbarn]].' },
      { type: 'choice', q: 'Ich gehe heute ___ Ärztin.', opts: ['zum', 'zur', 'zu die'], a: 'zur', why: '[[die Ärztin]] مؤنثة: [[zu der]] = [[zur]].' },
      { type: 'choice', q: 'Morgen gehe ich ___ Zahnarzt.', opts: ['zum', 'zur', 'zu den'], a: 'zum', why: '[[der Zahnarzt]] مذكّر: [[zu dem]] = [[zum]].' },
      { type: 'input', q: 'Das Fahrrad ist von ___ Bruder. (mein)', a: ['meinem'], why: '[[von]] + [[Dativ]]، و [[der Bruder]] مذكّر ← [[meinem]].' },
      { type: 'input', q: 'Sie spielt gern mit den ___. (Hund, Plural: Hunde)', a: ['Hunden'], why: 'في جمع [[Dativ]] نضيف [[-n]] إلى الاسم: [[den Hunden]].' },
      { type: 'choice', q: 'Mit ___ gehst du ins Kino? - Mit Lina.', opts: ['wer', 'wen', 'wem'], a: 'wem', why: 'بعد [[mit]] يأتي [[Dativ]]، والسؤال عن شخص في [[Dativ]] هو [[wem]].' },
      { type: 'choice', q: 'Seit ___ Woche ist er krank.', opts: ['eine', 'einer', 'einem'], a: 'einer', why: '[[seit]] + [[Dativ]]، و [[die Woche]] مؤنثة ← [[einer]].' },
      { type: 'order', words: ['mit', 'fahre', 'ich', 'U-Bahn', 'der'], a: ['Ich fahre mit der U-Bahn.', 'Mit der U-Bahn fahre ich.'], ar: 'أركب المترو.' },
      { type: 'order', words: ['nach', 'dem', 'wir', 'Kurs', 'gehen', 'Café', 'ins'], a: ['Nach dem Kurs gehen wir ins Café.', 'Wir gehen nach dem Kurs ins Café.'], ar: 'بعد الدورة نذهب إلى المقهى.' }
    ]
  },

  /* ================= 19: Possessivartikel ================= */
  {
    n: 19,
    id: 'possessivartikel',
    level: 'A1',
    group: 'Nomen, Artikel und Pronomen',
    de: 'Possessivartikel: mein, dein, sein, ihr ...',
    ar: 'أدوات الملكية: mein و dein و sein و ihr ...',
    blocks: [
      { p: 'في العربية نعبّر عن الملكية بضمير متصل: كتاب**ي**، كتاب**ك**، كتاب**ه**. في الألمانية نضع **أداة ملكية** قبل الاسم: [[mein Buch]]، [[dein Buch]]، [[sein Buch]]. وهذه الأداة تأخذ نهايات مثل [[kein]] تمامًا.' },
      { h: 'من المالك؟' },
      { table: {
        head: ['الضمير', 'أداة الملكية', 'المعنى'],
        rows: [
          ['[[ich]]', '[[mein]]', 'ـي'],
          ['[[du]]', '[[dein]]', 'ـكَ / ـكِ'],
          ['[[er]]', '[[sein]]', 'ـه'],
          ['[[sie]] (هي)', '[[ihr]]', 'ـها'],
          ['[[es]]', '[[sein]]', 'ـه (للمحايد)'],
          ['[[wir]]', '[[unser]]', 'ـنا'],
          ['[[ihr]] (أنتم)', '[[euer]]', 'ـكم'],
          ['[[sie]] (هم)', '[[ihr]]', 'ـهم / ـهن'],
          ['[[Sie]] (الاحترام)', '[[Ihr]]', 'ـكَ / ـكم (بأدب)']
        ],
        search: false
      } },
      { h: 'النهايات: مثل kein تمامًا' },
      { p: 'الجذر ([[mein]]، [[sein]]، [[ihr]]...) يحدده **المالك**. أما النهاية فيحددها **الاسم المملوك**: جنسه وعدده وحالته.' },
      { table: {
        head: ['', 'مذكّر', 'مؤنث', 'محايد', 'جمع'],
        rows: [
          ['Nominativ', '[[mein Sohn]]', 'mein{{-e}} Tochter', '[[mein Kind]]', 'mein{{-e}} Kinder'],
          ['Akkusativ', 'mein{{-en}} Sohn', 'mein{{-e}} Tochter', '[[mein Kind]]', 'mein{{-e}} Kinder'],
          ['Dativ', 'mein{{-em}} Sohn', 'mein{{-er}} Tochter', 'mein{{-em}} Kind', 'mein{{-en}} Kinder{{-n}}']
        ],
        search: false
      } },
      { note: 'الأداة [[euer]] تفقد حرف [[e]] الثاني عندما تأخذ نهاية: [[euer Lehrer]] لكن [[eure Lehrerin]]، [[euren Hund]]، [[eurem Auto]]. لا نقول [[euere]] في الاستعمال العادي.' },
      { ex: [
        ['Mein Bruder wohnt in Leipzig.', 'أخي يسكن في لايبزيغ.'],
        ['Hast du deinen Ausweis dabei?', 'هل معك بطاقتك الشخصية؟'],
        ['Samir ruft seine Mutter jeden Abend an.', 'يتصل سمير بأمه كل مساء.'],
        ['Lina fährt mit ihrem Fahrrad zur Uni.', 'تذهب لينا بدراجتها إلى الجامعة.'],
        ['Unsere Wohnung ist klein, aber hell.', 'شقتنا صغيرة لكنها مضيئة.'],
        ['Wo ist eure Katze?', 'أين قطتكم؟'],
        ['Die Kinder spielen mit ihren Freunden.', 'يلعب الأطفال مع أصدقائهم.'],
        ['Frau Becker, ist das Ihr Schlüssel?', 'سيدة بيكر، هل هذا مفتاحك؟']
      ] },
      { warn: 'خطأ شائع: الطالب يختار [[sein]] أو [[ihr]] حسب جنس **الشيء**. هذا خطأ! الاختيار يكون حسب **المالك**: [[Maria und ihr Vater]] (أبوها) و [[Karim und seine Mutter]] (أمه). أما النهاية فتتبع الشيء: [[seine]] لأن [[die Mutter]] مؤنثة.' },
      { warn: 'الكلمة [[ihr]] لها ثلاثة معانٍ في الملكية: ـها ([[Sie liebt ihren Job.]])، ـهم ([[Die Eltern verkaufen ihr Haus.]])، وبحرف كبير [[Ihr]] للاحترام ([[Ist das Ihr Koffer?]]). أما "ـكم" للجمع العادي فهي [[euer]] وليست [[ihr]].' },
      { note: 'الخلاصة: الجذر حسب المالك، والنهاية حسب الاسم المملوك. النهايات نفس نهايات [[kein]]: لا نهاية / [[-e]] / [[-en]] / [[-em]] / [[-er]].' }
    ],
    ex: [
      { type: 'choice', q: 'Das ist Anna und ___ Bruder Felix.', opts: ['sein', 'ihr', 'ihre'], a: 'ihr', why: 'المالكة هي [[Anna]] (هي) ← [[ihr]]. و [[der Bruder]] مذكّر في [[Nominativ]] فلا نهاية.' },
      { type: 'choice', q: 'Tarek sucht ___ Brille.', opts: ['sein', 'seine', 'seinen'], a: 'seine', why: 'المالك [[Tarek]] ← [[sein]]، و [[die Brille]] مؤنثة ← [[seine]].' },
      { type: 'input', q: 'Ich besuche morgen ___ Großvater. (mein)', a: ['meinen'], why: '[[der Großvater]] مذكّر، وبعد [[besuchen]] يأتي [[Akkusativ]] ← [[meinen]].' },
      { type: 'input', q: 'Kinder, wo sind ___ Schuhe? (euer)', a: ['eure'], why: '[[euer]] مع نهاية [[-e]] تصبح [[eure]] (يسقط حرف e).' },
      { type: 'choice', q: 'Wir fahren mit ___ Auto nach Wien.', opts: ['unser', 'unserem', 'unseren'], a: 'unserem', why: '[[mit]] + [[Dativ]]، و [[das Auto]] محايد ← [[unserem]].' },
      { type: 'choice', q: 'Herr Klein, wie ist ___ Telefonnummer?', opts: ['Ihre', 'ihre', 'deine'], a: 'Ihre', why: 'نخاطب [[Herr Klein]] بأسلوب الاحترام ← [[Ihre]] بحرف كبير. و [[die Telefonnummer]] مؤنثة.' },
      { type: 'input', q: 'Die Studenten sprechen mit ___ Lehrerin. (ihr)', a: ['ihrer'], why: 'المالكون هم الطلاب ← [[ihr]]. [[mit]] + [[Dativ]] و [[die Lehrerin]] مؤنثة ← [[ihrer]].' },
      { type: 'choice', q: 'Hast du ___ Handy gefunden?', opts: ['dein', 'deine', 'deinen'], a: 'dein', why: '[[das Handy]] محايد، وفي [[Akkusativ]] المحايد لا يأخذ نهاية ← [[dein]].' },
      { type: 'input', q: 'Ich wohne bei ___ Eltern. (mein)', a: ['meinen'], why: '[[bei]] + [[Dativ]]، والجمع في [[Dativ]] ← [[meinen]]. و [[Eltern]] تنتهي أصلًا بـ n.' },
      { type: 'order', words: ['ihre', 'Oma', 'besucht', 'Sara'], a: ['Sara besucht ihre Oma.'], ar: 'سارة تزور جدتها.' },
      { type: 'order', words: ['euer', 'neu', 'ist', 'Sofa'], a: ['Ist euer Sofa neu?'], ar: 'هل كنبتكم جديدة؟' }
    ]
  },

  /* ================= 20: welcher / dieser ================= */
  {
    n: 20,
    id: 'welcher-dieser',
    level: 'A1',
    group: 'Nomen, Artikel und Pronomen',
    de: 'Fragewort welcher und Demonstrativ dieser',
    ar: 'أداة الاستفهام welcher وأداة الإشارة dieser',
    blocks: [
      { p: 'عندما نختار شيئًا من مجموعة نسأل بـ [[welcher?]] (أيّ؟) ونجيب بـ [[dieser]] (هذا). مثال في المحل: [[Welcher Pullover gefällt dir?]] ← [[Dieser hier!]] الكلمتان تأخذان **نفس نهايات أداة التعريف** [[der]] / [[die]] / [[das]].' },
      { h: 'النهايات: انظر إلى آخر حرف في der / die / das' },
      { table: {
        head: ['', 'مذكّر', 'مؤنث', 'محايد', 'جمع'],
        rows: [
          ['Nominativ', 'welch{{-er}} / dies{{-er}}', 'welch{{-e}} / dies{{-e}}', 'welch{{-es}} / dies{{-es}}', 'welch{{-e}} / dies{{-e}}'],
          ['Akkusativ', 'welch{{-en}} / dies{{-en}}', 'welch{{-e}} / dies{{-e}}', 'welch{{-es}} / dies{{-es}}', 'welch{{-e}} / dies{{-e}}'],
          ['Dativ', 'welch{{-em}} / dies{{-em}}', 'welch{{-er}} / dies{{-er}}', 'welch{{-em}} / dies{{-em}}', 'welch{{-en}} / dies{{-en}}']
        ],
        search: false
      } },
      { note: 'حيلة: قارن مع أداة التعريف. [[der]] ← [[dieser]]، [[den]] ← [[diesen]]، [[dem]] ← [[diesem]]، [[das]] ← [[dieses]] (النهاية [[-es]]).' },
      { h: 'welcher? - dieser!' },
      { ex: [
        ['Welcher Bus fährt zum Bahnhof?', 'أي حافلة تذهب إلى المحطة؟'],
        ['Welche Jacke nimmst du? - Diese hier.', 'أي سترة ستأخذ؟ - هذه.'],
        ['Welches Zimmer ist frei?', 'أي غرفة شاغرة؟'],
        ['Welchen Film möchtest du sehen?', 'أي فيلم تريد أن تشاهد؟'],
        ['Mit welchem Zug kommst du?', 'بأي قطار ستأتي؟'],
        ['Dieses Restaurant ist sehr gut.', 'هذا المطعم جيد جدًا.'],
        ['Ich kaufe diesen Tisch.', 'سأشتري هذه الطاولة.'],
        ['Diese Schuhe sind zu teuer.', 'هذا الحذاء غالٍ أكثر من اللازم.']
      ] },
      { h: 'der / die / das كأداة إشارة' },
      { p: 'في الكلام اليومي يستعمل الألمان كثيرًا [[der]] / [[die]] / [[das]] بمعنى "هذا / هذه" بدل [[dieser]]، وغالبًا بدون الاسم بعدها، وتُلفظ بنبرة قوية. وتأخذ أيضًا شكل الحالة: [[Der Rock? Den finde ich schön.]] (التنورة؟ أجدها جميلة.)' },
      { table: {
        head: ['السؤال', 'الجواب بـ der / die / das'],
        rows: [
          ['[[Wie findest du den Mantel?]]', '[[Den finde ich super.]]'],
          ['[[Kennst du die Frau dort?]]', '[[Nein, die kenne ich nicht.]]'],
          ['[[Wo ist das Ladegerät?]]', '[[Das liegt auf dem Tisch.]]'],
          ['[[Wie sind die Äpfel?]]', '[[Die sind sehr süß.]]']
        ],
        search: false
      } },
      { warn: 'خطأ شائع: استعمال [[dieser]] مع كل الأسماء. انتبه: مع المحايد نقول [[dieses Buch]] وليس [[dieser Buch]]، ومع المؤنث [[diese Tasche]]. وكذلك [[welches Auto]] وليس [[welcher Auto]].' },
      { warn: 'في العربية "هذا" و"هذه" فقط. في الألمانية يتغيّر [[dieser]] حسب الحالة أيضًا: [[Ich nehme diesen Kuchen.]] (مذكّر في [[Akkusativ]]) و [[mit dieser Karte]] (مؤنث في [[Dativ]]).' },
      { note: 'الخلاصة: [[welcher]] و [[dieser]] = نهايات [[der]] / [[die]] / [[das]]. للمحايد [[-es]]. وفي الكلام اليومي يمكن قول [[der]] / [[die]] / [[das]] بدل [[dieser]].' }
    ],
    ex: [
      { type: 'choice', q: '___ Kleid gefällt dir?', opts: ['Welcher', 'Welche', 'Welches'], a: 'Welches', why: '[[das Kleid]] محايد، والنهاية مثل [[das]] ← [[welches]].' },
      { type: 'choice', q: 'Ich nehme ___ Stuhl hier.', opts: ['dieser', 'diesen', 'diesem'], a: 'diesen', why: '[[der Stuhl]] مذكّر في [[Akkusativ]] بعد [[nehmen]] ← [[diesen]].' },
      { type: 'input', q: 'In ___ Stadt wohnst du? (welch-, die Stadt, Dativ)', a: ['welcher'], why: '[[in]] هنا مع [[Dativ]] (مكان)، و [[die Stadt]] مؤنثة ← [[welcher]].' },
      { type: 'input', q: '___ Wohnung ist schön, aber zu klein. (dies-)', a: ['Diese'], why: '[[die Wohnung]] مؤنثة في [[Nominativ]] ← [[diese]].' },
      { type: 'choice', q: 'Mit ___ Kollegen arbeitest du zusammen? - Mit Herrn Bauer.', opts: ['welchem', 'welchen', 'welcher'], a: 'welchem', why: '[[mit]] + [[Dativ]]، والجواب مفرد مذكّر ← [[welchem]].' },
      { type: 'choice', q: 'Wie findest du den Rucksack? - ___ finde ich praktisch.', opts: ['Der', 'Den', 'Dem'], a: 'Den', why: '[[der Rucksack]] مذكّر، وهو مفعول به لـ [[finden]] ← [[den]].' },
      { type: 'input', q: '___ Bücher gehören dir? (welch-)', a: ['Welche'], why: 'في الجمع النهاية [[-e]] مثل [[die]] ← [[welche]].' },
      { type: 'choice', q: 'Kennst du die Lehrerin? - Ja, ___ ist sehr nett.', opts: ['der', 'die', 'das'], a: 'die', why: '[[die Lehrerin]] مؤنثة وهي الفاعل ← [[die]].' },
      { type: 'input', q: 'Ich kaufe ___ Fahrrad. (dies-)', a: ['dieses'], why: '[[das Fahrrad]] محايد، والمحايد لا يتغيّر في [[Akkusativ]] ← [[dieses]].' },
      { type: 'order', words: ['fährt', 'Zug', 'nach', 'welcher', 'München'], a: ['Welcher Zug fährt nach München?'], ar: 'أي قطار يذهب إلى ميونخ؟' },
      { type: 'order', words: ['Bild', 'finde', 'dieses', 'schön', 'ich'], a: ['Dieses Bild finde ich schön.', 'Ich finde dieses Bild schön.'], ar: 'أجد هذه الصورة جميلة.' }
    ]
  },

  /* ================= 21: Personalpronomen Akk/Dat ================= */
  {
    n: 21,
    id: 'personalpronomen-akk-dat',
    level: 'A1',
    group: 'Nomen, Artikel und Pronomen',
    de: 'Personalpronomen im Akkusativ und Dativ',
    ar: 'الضمائر الشخصية في حالتي Akkusativ و Dativ',
    blocks: [
      { p: 'الضمائر الشخصية مثل [[ich]] و [[du]] تتغيّر هي أيضًا حسب الحالة. في العربية نقول: أنا أراه، هو يراني، أعطيته. في الألمانية لكل ضمير ثلاثة أشكال: [[Nominativ]] و [[Akkusativ]] و [[Dativ]].' },
      { h: 'جدول الضمائر' },
      { table: {
        head: ['Nominativ', 'Akkusativ', 'Dativ', 'المعنى'],
        rows: [
          ['[[ich]]', '[[mich]]', '[[mir]]', 'ـني / لي'],
          ['[[du]]', '[[dich]]', '[[dir]]', 'ـكَ / لكَ'],
          ['[[er]]', '[[ihn]]', '[[ihm]]', 'ـه / له'],
          ['[[sie]]', '[[sie]]', '[[ihr]]', 'ـها / لها'],
          ['[[es]]', '[[es]]', '[[ihm]]', 'ـه / له (محايد)'],
          ['[[wir]]', '[[uns]]', '[[uns]]', 'ـنا / لنا'],
          ['[[ihr]]', '[[euch]]', '[[euch]]', 'ـكم / لكم'],
          ['[[sie]]', '[[sie]]', '[[ihnen]]', 'ـهم / لهم'],
          ['[[Sie]]', '[[Sie]]', '[[Ihnen]]', 'ـكَ / لكَ (احترام)']
        ],
        search: false
      } },
      { note: 'لاحظ التشابه مع الأدوات: [[den]] ← [[ihn]]، [[dem]] ← [[ihm]]، [[der]] (مؤنث Dativ) ← [[ihr]]، [[den]] (جمع Dativ) ← [[ihnen]].' },
      { h: 'متى نستعمل كل شكل؟' },
      { p: '[[Akkusativ]]: مع الأفعال التي تأخذ مفعولًا مباشرًا ([[sehen]]، [[kennen]]، [[besuchen]]، [[lieben]]) وبعد [[für]]. [[Dativ]]: مع أفعال مثل [[helfen]]، [[gefallen]]، [[danken]] وبعد [[mit]]، [[bei]]، [[von]]، [[zu]].' },
      { ex: [
        ['Ich liebe dich.', 'أنا أحبك.'],
        ['Kannst du mir bitte helfen?', 'هل يمكنك مساعدتي من فضلك؟'],
        ['Kennst du Herrn Schulz? - Ja, ich kenne ihn gut.', 'هل تعرف السيد شولتس؟ - نعم، أعرفه جيدًا.'],
        ['Das Geschenk ist für euch.', 'الهدية لكم.'],
        ['Wie geht es Ihnen? - Danke, gut.', 'كيف حالك؟ - شكرًا، بخير.'],
        ['Das Essen gefällt mir sehr.', 'يعجبني الطعام كثيرًا.'],
        ['Kommst du mit uns ins Kino?', 'هل تأتي معنا إلى السينما؟'],
        ['Meine Eltern wohnen weit weg. Ich besuche sie oft.', 'والداي يسكنان بعيدًا. أزورهما كثيرًا.'],
        ['Mir ist kalt.', 'أشعر بالبرد.']
      ] },
      { h: 'الأشياء أيضًا: er / sie / es' },
      { p: 'الضمير يتبع **الجنس النحوي** للاسم، حتى لو كان شيئًا: [[Der Tisch ist neu. Ich habe ihn gestern gekauft.]] و [[Die Tasche ist schön. Ich nehme sie.]]' },
      { warn: 'خطأ شائع عند العرب: استعمال [[es]] لكل الأشياء. [[Wo ist mein Schlüssel? Ich finde es nicht.]] ✗ الصحيح: [[Ich finde ihn nicht.]] ✓ لأن [[der Schlüssel]] مذكّر.' },
      { warn: 'لا تخلط بين [[mich]] و [[mir]]: [[Kannst du mich helfen?]] ✗ ← [[Kannst du mir helfen?]] ✓ لأن [[helfen]] يأخذ [[Dativ]]. لكن [[Kannst du mich anrufen?]] ✓ لأن [[anrufen]] يأخذ [[Akkusativ]].' },
      { note: 'تعابير ثابتة مهمة: [[Wie geht es dir?]] / [[Wie geht es Ihnen?]] (كيف حالك؟)، [[Das gefällt mir.]] (يعجبني)، [[Das schmeckt mir.]] (طعمه لذيذ برأيي)، [[Mir ist kalt / warm / schlecht.]]' },
      { note: 'الخلاصة: [[mich]] / [[dich]] / [[ihn]] / [[sie]] / [[es]] / [[uns]] / [[euch]] / [[sie]] / [[Sie]] للمفعول المباشر، و [[mir]] / [[dir]] / [[ihm]] / [[ihr]] / [[ihm]] / [[uns]] / [[euch]] / [[ihnen]] / [[Ihnen]] لـ [[Dativ]].' }
    ],
    ex: [
      { type: 'choice', q: 'Der Kaffee ist kalt. Ich trinke ___ nicht.', opts: ['es', 'ihn', 'ihm'], a: 'ihn', why: '[[der Kaffee]] مذكّر، وهو مفعول به لـ [[trinken]] ← [[ihn]].' },
      { type: 'choice', q: 'Wie geht es ___, Frau Yilmaz?', opts: ['Sie', 'Ihnen', 'Ihr'], a: 'Ihnen', why: 'التعبير [[Wie geht es ...?]] يأخذ [[Dativ]]، وصيغة الاحترام في [[Dativ]] هي [[Ihnen]].' },
      { type: 'input', q: 'Das Kleid ist toll. Es gefällt ___. (ich)', a: ['mir'], why: '[[gefallen]] يأخذ [[Dativ]] ← [[mir]].' },
      { type: 'input', q: 'Wo seid ihr? Ich sehe ___ nicht. (ihr)', a: ['euch'], why: '[[sehen]] يأخذ [[Akkusativ]]، و [[ihr]] ← [[euch]].' },
      { type: 'choice', q: 'Meine Schwester hat Geburtstag. Ich kaufe ___ ein Buch.', opts: ['sie', 'ihr', 'ihm'], a: 'ihr', why: 'الأخت هي الشخص الذي نشتري له (المستفيد) ← [[Dativ]] مؤنث ← [[ihr]].' },
      { type: 'input', q: 'Die Kinder sind laut. Kannst du mit ___ sprechen? (sie, Plural)', a: ['ihnen'], why: '[[mit]] + [[Dativ]]، و [[sie]] للجمع ← [[ihnen]].' },
      { type: 'choice', q: 'Wo ist die Fernbedienung? Ich finde ___ nicht.', opts: ['es', 'ihn', 'sie'], a: 'sie', why: '[[die Fernbedienung]] مؤنثة ← [[sie]] في [[Akkusativ]].' },
      { type: 'input', q: 'Ruf ___ bitte morgen an! (ich)', a: ['mich'], why: '[[anrufen]] يأخذ [[Akkusativ]] ← [[mich]].' },
      { type: 'choice', q: 'Herr Weber ist neu hier. Kannst du ___ das Büro zeigen?', opts: ['ihn', 'ihm', 'er'], a: 'ihm', why: 'الشخص الذي نُريه الشيء في [[Dativ]] ← [[ihm]].' },
      { type: 'order', words: ['mir', 'die', 'gefällt', 'Musik'], a: ['Die Musik gefällt mir.', 'Mir gefällt die Musik.'], ar: 'تعجبني الموسيقى.' },
      { type: 'order', words: ['dich', 'ich', 'morgen', 'besuche'], a: ['Ich besuche dich morgen.', 'Morgen besuche ich dich.'], ar: 'سأزورك غدًا.' }
    ]
  },

  /* ================= 22: Verben mit Akkusativ und Dativ ================= */
  {
    n: 22,
    id: 'verben-akk-dat',
    level: 'A2',
    group: 'Nomen, Artikel und Pronomen',
    de: 'Verben mit Akkusativ und Dativ',
    ar: 'أفعال تأخذ مفعولين: Dativ و Akkusativ',
    blocks: [
      { p: 'بعض الأفعال تحتاج مفعولين: **شخص** و**شيء**. مثلًا: أعطي **أخي** **الكتاب**. في الألمانية: الشخص (المستفيد) في [[Dativ]]، والشيء في [[Akkusativ]]: [[Ich gebe meinem Bruder das Buch.]]' },
      { h: 'أفعال شائعة' },
      { table: {
        head: ['الفعل', 'المعنى', 'مثال: شخص (Dativ) + شيء (Akkusativ)'],
        rows: [
          ['[[geben]]', 'يعطي', '[[Ich gebe dem Kellner das Geld.]]'],
          ['[[schenken]]', 'يهدي', '[[Wir schenken unserer Mutter einen Schal.]]'],
          ['[[zeigen]]', 'يُري', '[[Er zeigt den Gästen die Wohnung.]]'],
          ['[[erklären]]', 'يشرح', '[[Die Lehrerin erklärt dem Schüler die Aufgabe.]]'],
          ['[[bringen]]', 'يُحضر', '[[Bringst du mir ein Glas Wasser?]]'],
          ['[[schicken]]', 'يرسل', '[[Sie schickt ihrer Freundin ein Foto.]]'],
          ['[[leihen]]', 'يُعير', '[[Kannst du mir dein Fahrrad leihen?]]'],
          ['[[empfehlen]]', 'ينصح بـ', '[[Der Arzt empfiehlt dem Patienten eine Pause.]]'],
          ['[[erzählen]]', 'يحكي', '[[Opa erzählt den Kindern eine Geschichte.]]']
        ],
        search: false
      } },
      { h: 'ترتيب الكلمات: من يأتي أولًا؟' },
      { p: 'ترتيب المفعولين يتبع ثلاث قواعد بسيطة:\n1. **اسمان**: [[Dativ]] قبل [[Akkusativ]].\n2. **ضمير واسم**: الضمير أولًا دائمًا.\n3. **ضميران**: [[Akkusativ]] قبل [[Dativ]].' },
      { table: {
        head: ['الحالة', 'المثال', 'الترتيب'],
        rows: [
          ['اسم + اسم', '[[Ich gebe dem Kind den Ball.]]', 'Dativ ← Akkusativ'],
          ['ضمير (Dativ) + اسم', '[[Ich gebe ihm den Ball.]]', 'الضمير أولًا'],
          ['اسم + ضمير (Akkusativ)', '[[Ich gebe ihn dem Kind.]]', 'الضمير أولًا'],
          ['ضمير + ضمير', '[[Ich gebe ihn ihm.]]', 'Akkusativ ← Dativ']
        ],
        search: false
      } },
      { ex: [
        ['Ich schenke meinem Vater eine Uhr.', 'أهدي أبي ساعة.'],
        ['Ich schenke sie ihm zum Geburtstag.', 'أهديها له في عيد ميلاده.'],
        ['Kannst du mir die Grammatik noch einmal erklären?', 'هل يمكنك أن تشرح لي القواعد مرة أخرى؟'],
        ['Der Kellner bringt uns die Rechnung.', 'يُحضر لنا النادل الحساب.'],
        ['Zeig mir bitte deine Fotos!', 'أرني صورك من فضلك!'],
        ['Die Fotos? Ich zeige sie dir morgen.', 'الصور؟ سأريك إياها غدًا.'],
        ['Mein Nachbar leiht mir seine Bohrmaschine.', 'جاري يعيرني مثقابه.'],
        ['Wir schicken den Großeltern eine Karte aus dem Urlaub.', 'نرسل للأجداد بطاقة من العطلة.']
      ] },
      { warn: 'خطأ شائع عند العرب: ترجمة "أعطي الكتاب **إلى** أخي" حرفيًا: [[Ich gebe das Buch zu meinem Bruder.]] ✗. في الألمانية لا نستعمل [[zu]] هنا، بل [[Dativ]] مباشرة: [[Ich gebe meinem Bruder das Buch.]] ✓' },
      { warn: 'مع ضميرين يتغيّر الترتيب: [[Ich gebe ihm ihn.]] ✗ الصحيح: [[Ich gebe ihn ihm.]] ✓ (الشيء أولًا ثم الشخص). يشبه هذا العربية: "أعطيتُه إياه" لكن الترتيب معكوس، فاحفظ المثال كقالب.' },
      { note: 'نصيحة: اسأل نفسك "لمن؟" ← هذا [[Dativ]] (الشخص عادةً)، و"ماذا؟" ← هذا [[Akkusativ]] (الشيء عادةً).' },
      { note: 'الخلاصة: الشخص [[Dativ]]، الشيء [[Akkusativ]]. اسمان: [[Dativ]] أولًا. ضمير واسم: الضمير أولًا. ضميران: [[Akkusativ]] أولًا.' }
    ],
    ex: [
      { type: 'choice', q: 'Ich schenke ___ Freundin eine Kette.', opts: ['meine', 'meiner', 'meinen'], a: 'meiner', why: 'الشخص الذي نهديه في [[Dativ]]، و [[die Freundin]] مؤنثة ← [[meiner]].' },
      { type: 'choice', q: 'Kannst du ___ den Weg zeigen?', opts: ['mich', 'mir', 'ich'], a: 'mir', why: 'الشخص الذي نُريه الطريق في [[Dativ]] ← [[mir]].' },
      { type: 'input', q: 'Der Lehrer erklärt ___ Studenten die Regel. (die, Plural)', a: ['den'], why: 'الأشخاص في [[Dativ]] جمع ← [[den]] (و [[Studenten]] تنتهي بـ n).' },
      { type: 'choice', q: 'Wo ist das Wörterbuch? - Ich habe ___ gegeben.', opts: ['es dir', 'dir es', 'dich es'], a: 'es dir', why: 'مع ضميرين يأتي [[Akkusativ]] ([[es]]) قبل [[Dativ]] ([[dir]]).' },
      { type: 'choice', q: 'Ich gebe ___.', opts: ['dem Hund den Knochen', 'den Knochen dem Hund', 'den Hund dem Knochen'], a: 'dem Hund den Knochen', why: 'مع اسمين يأتي [[Dativ]] (الشخص/الكائن المستفيد) قبل [[Akkusativ]] (الشيء).' },
      { type: 'input', q: 'Kannst du ___ bitte das Salz geben? (wir)', a: ['uns'], why: 'الأشخاص المستفيدون في [[Dativ]]: [[wir]] ← [[uns]].' },
      { type: 'choice', q: 'Die Schlüssel? Ich bringe ___ morgen.', opts: ['sie dir', 'dir sie', 'ihnen dir'], a: 'sie dir', why: 'ضميران: [[Akkusativ]] ([[sie]] = المفاتيح) قبل [[Dativ]] ([[dir]]).' },
      { type: 'input', q: 'Er schickt ___ Chef eine E-Mail. (sein)', a: ['seinem'], why: '[[der Chef]] هو المستلم ← [[Dativ]] مذكّر ← [[seinem]].' },
      { type: 'choice', q: 'Leihst du mir ___ Regenschirm?', opts: ['dein', 'deinen', 'deinem'], a: 'deinen', why: 'الشيء المُعار في [[Akkusativ]]، و [[der Regenschirm]] مذكّر ← [[deinen]].' },
      { type: 'order', words: ['ihr', 'Paul', 'Blumen', 'schenkt'], a: ['Paul schenkt ihr Blumen.'], ar: 'بول يهديها أزهارًا.' },
      { type: 'order', words: ['erkläre', 'es', 'ich', 'gleich', 'dir'], a: ['Ich erkläre es dir gleich.', 'Gleich erkläre ich es dir.'], ar: 'سأشرحه لك حالًا.' }
    ]
  },

  /* ================= 23: Verben mit Dativ ================= */
  {
    n: 23,
    id: 'verben-mit-dativ',
    level: 'A2',
    group: 'Nomen, Artikel und Pronomen',
    de: 'Verben mit Dativ',
    ar: 'الأفعال التي تأخذ Dativ فقط',
    blocks: [
      { p: 'معظم الأفعال تأخذ [[Akkusativ]]، لكن هناك مجموعة صغيرة ومهمة جدًا تأخذ مفعولها في [[Dativ]] فقط. هذه الأفعال يجب حفظها، لأن الطالب يميل إلى استعمال [[Akkusativ]] معها خطأً.' },
      { h: 'أهم الأفعال' },
      { table: {
        head: ['الفعل', 'المعنى', 'مثال'],
        rows: [
          ['[[helfen]]', 'يساعد', '[[Ich helfe dir beim Umzug.]]'],
          ['[[danken]]', 'يشكر', '[[Wir danken Ihnen für die Einladung.]]'],
          ['[[gefallen]]', 'يُعجِب', '[[Die Stadt gefällt mir.]]'],
          ['[[gehören]]', 'يخصّ / مِلك لـ', '[[Das Handy gehört meinem Sohn.]]'],
          ['[[passen]]', 'يناسب (المقاس / الوقت)', '[[Die Hose passt mir nicht.]]'],
          ['[[schmecken]]', 'يكون لذيذًا لـ', '[[Schmeckt dir die Suppe?]]'],
          ['[[gratulieren]]', 'يهنّئ', '[[Ich gratuliere dir zum Geburtstag.]]'],
          ['[[antworten]]', 'يجيب', '[[Bitte antworten Sie mir bis Freitag.]]'],
          ['[[zuhören]]', 'يستمع إلى', '[[Hör mir bitte zu!]]'],
          ['[[glauben]]', 'يصدّق (شخصًا)', '[[Ich glaube dir.]]'],
          ['[[fehlen]]', 'يفتقد / ينقص', '[[Du fehlst mir.]]'],
          ['[[wehtun]]', 'يؤلم', '[[Mir tut der Rücken weh.]]']
        ],
        search: false
      } },
      { h: 'أفعال "الشيء هو الفاعل"' },
      { p: 'مع [[gefallen]]، [[gehören]]، [[passen]]، [[schmecken]]، [[fehlen]]، [[wehtun]] يكون **الشيء هو الفاعل** والشخص في [[Dativ]]. لذلك يتصرّف الفعل حسب الشيء: [[Die Schuhe gefallen mir.]] (جمع) و [[Der Schuh gefällt mir.]] (مفرد).' },
      { note: 'هذا يشبه العربية تمامًا: "**يعجبني** الكتاب" ← الكتاب هو الفاعل، و"ني" هو المفعول. [[Das Buch gefällt mir.]] فكّر بالعربية وستصيب!' },
      { ex: [
        ['Kannst du mir mit dem Koffer helfen?', 'هل يمكنك مساعدتي بالحقيبة؟'],
        ['Die Wohnung gefällt uns sehr gut.', 'تعجبنا الشقة كثيرًا.'],
        ['Gehört der Schirm Ihnen?', 'هل هذه المظلة لك؟'],
        ['Am Montag passt es mir leider nicht.', 'للأسف لا يناسبني يوم الاثنين.'],
        ['Das Brot schmeckt den Kindern nicht.', 'الخبز لا يعجب الأطفال (طعمه).'],
        ['Warum antwortest du mir nicht?', 'لماذا لا تجيبني؟'],
        ['Meine Familie fehlt mir sehr.', 'أشتاق إلى عائلتي كثيرًا.'],
        ['Nach dem Sport tun mir die Beine weh.', 'بعد الرياضة تؤلمني ساقاي.'],
        ['Wir gratulieren euch zur Hochzeit!', 'نهنّئكم بالزواج!']
      ] },
      { warn: 'خطأ شائع: [[Ich helfe dich.]] ✗ ← [[Ich helfe dir.]] ✓، و [[Ich danke dich.]] ✗ ← [[Ich danke dir.]] ✓. في العربية "أساعدك" و"أشكرك" مفعول به عادي، لكن في الألمانية هذان الفعلان يأخذان [[Dativ]].' },
      { warn: 'خطأ شائع: [[Ich gefalle das Kleid.]] ✗ (معناها: أنا أُعجب الفستان!). الصحيح: [[Das Kleid gefällt mir.]] ✓. وكذلك [[Ich fehle meine Mutter.]] ✗ ← [[Meine Mutter fehlt mir.]] ✓ (أشتاق لأمي).' },
      { note: 'الخلاصة: [[helfen]]، [[danken]]، [[gefallen]]، [[gehören]]، [[passen]]، [[schmecken]]، [[gratulieren]]، [[antworten]]، [[zuhören]]، [[glauben]]، [[fehlen]]، [[wehtun]] + [[Dativ]]. مع [[gefallen]] وأخواتها: الشيء فاعل والشخص في [[Dativ]].' }
    ],
    ex: [
      { type: 'choice', q: 'Kannst du ___ bitte helfen?', opts: ['mich', 'mir', 'ich'], a: 'mir', why: '[[helfen]] يأخذ [[Dativ]] ← [[mir]].' },
      { type: 'choice', q: 'Die Schuhe ___ mir nicht.', opts: ['passt', 'passen', 'passe'], a: 'passen', why: 'الفاعل هو [[die Schuhe]] (جمع) ← [[passen]].' },
      { type: 'input', q: 'Wem gehört die Jacke? - Sie gehört ___ Lehrer. (der)', a: ['dem'], why: '[[gehören]] + [[Dativ]]، و [[der Lehrer]] مذكّر ← [[dem]].' },
      { type: 'input', q: 'Wir danken ___ für die Hilfe. (Sie, Höflichkeitsform)', a: ['Ihnen'], why: '[[danken]] + [[Dativ]]، وصيغة الاحترام ← [[Ihnen]].' },
      { type: 'choice', q: 'Wie ___ dir der Kuchen?', opts: ['schmeckt', 'schmeckst', 'schmecke'], a: 'schmeckt', why: 'الفاعل هو [[der Kuchen]] (هو) ← [[schmeckt]]، و [[dir]] في [[Dativ]].' },
      { type: 'input', q: 'Ich gratuliere ___ Schwester zum Examen. (dein)', a: ['deiner'], why: '[[gratulieren]] + [[Dativ]]، و [[die Schwester]] مؤنثة ← [[deiner]].' },
      { type: 'choice', q: 'Seit drei Tagen tut ___ der Zahn weh.', opts: ['ihn', 'ihm', 'er'], a: 'ihm', why: '[[wehtun]]: الشخص المتألم في [[Dativ]] ← [[ihm]].' },
      { type: 'input', q: 'Die Kinder hören ___ Oma gern zu. (ihr)', a: ['ihrer'], why: '[[zuhören]] + [[Dativ]]، و [[die Oma]] مؤنثة ← [[ihrer]].' },
      { type: 'choice', q: 'Ich vermisse dich. = Du ___ mir.', opts: ['fehlst', 'fehlt', 'fehle'], a: 'fehlst', why: 'مع [[fehlen]] الشخص المفقود هو الفاعل: [[du]] ← [[fehlst]].' },
      { type: 'choice', q: 'Warum antwortest du ___ Chef nicht?', opts: ['deinen', 'deinem', 'dein'], a: 'deinem', why: '[[antworten]] + [[Dativ]]، و [[der Chef]] مذكّر ← [[deinem]].' },
      { type: 'order', words: ['gefällt', 'Film', 'uns', 'der'], a: ['Der Film gefällt uns.', 'Uns gefällt der Film.'], ar: 'يعجبنا الفيلم.' },
      { type: 'order', words: ['Bruder', 'das', 'gehört', 'meinem', 'Auto'], a: ['Das Auto gehört meinem Bruder.'], ar: 'السيارة لأخي.' }
    ]
  },

  /* ================= 24: Fragen nach Personen und Sachen ================= */
  {
    n: 24,
    id: 'fragen-wer-wen-wem-was',
    level: 'A2',
    group: 'Nomen, Artikel und Pronomen',
    de: 'Fragen nach Personen und Sachen: wer, wen, wem, was',
    ar: 'السؤال عن الأشخاص والأشياء: wer و wen و wem و was',
    blocks: [
      { p: 'في العربية نسأل عن الشخص بكلمة واحدة: "مَن؟". في الألمانية لكلمة "مَن" ثلاثة أشكال حسب الحالة: [[wer]] و [[wen]] و [[wem]]. أما السؤال عن الأشياء فيكون بـ [[was]] في [[Nominativ]] و [[Akkusativ]].' },
      { h: 'الجدول' },
      { table: {
        head: ['الحالة', 'شخص', 'شيء', 'مثال'],
        rows: [
          ['Nominativ (الفاعل)', '[[wer?]]', '[[was?]]', '[[Wer kommt heute?]] / [[Was ist das?]]'],
          ['Akkusativ (المفعول المباشر)', '[[wen?]]', '[[was?]]', '[[Wen rufst du an?]] / [[Was kochst du?]]'],
          ['Dativ (المفعول غير المباشر)', '[[wem?]]', '-', '[[Wem hilfst du?]]']
        ],
        search: false
      } },
      { note: 'تذكّر النهايات: [[der]] ← [[wer]]، [[den]] ← [[wen]]، [[dem]] ← [[wem]]. الحرف الأخير نفسه: r / n / m.' },
      { h: 'كيف أعرف أي كلمة أستعمل؟' },
      { p: 'انظر إلى **الفعل** أو **حرف الجر**: ماذا يحتاج؟ [[besuchen]] يحتاج [[Akkusativ]] ← [[Wen besuchst du?]]. [[helfen]] يحتاج [[Dativ]] ← [[Wem hilfst du?]]. وفي الجواب تظهر الحالة نفسها: [[Ich besuche meinen Onkel.]] / [[Ich helfe meinem Onkel.]]' },
      { h: 'مع حروف الجر' },
      { table: {
        head: ['حرف الجر + الحالة', 'سؤال عن شخص', 'جواب'],
        rows: [
          ['[[mit]] + Dativ', '[[Mit wem gehst du einkaufen?]]', '[[Mit meiner Cousine.]]'],
          ['[[von]] + Dativ', '[[Von wem ist der Brief?]]', '[[Von meinem Opa.]]'],
          ['[[bei]] + Dativ', '[[Bei wem wohnst du?]]', '[[Bei einer Gastfamilie.]]'],
          ['[[für]] + Akkusativ', '[[Für wen sind die Blumen?]]', '[[Für meine Frau.]]']
        ],
        search: false
      } },
      { note: 'للأشياء بعد حرف الجر نستعمل غالبًا [[wo]] + حرف الجر: [[Womit fährst du?]] (بماذا؟) و [[Wofür brauchst du das Geld?]] (لأي شيء؟). وإذا بدأ حرف الجر بحرف علة نضيف [[r]]: [[Worauf wartest du?]]' },
      { h: 'سؤالان في سؤال واحد' },
      { p: 'مع أفعال مثل [[schenken]] و [[geben]] يمكن أن نسأل عن الشخص والشيء معًا: [[Wem schenkst du was?]] (لمن تهدي ماذا؟) ← [[Ich schenke meinem Vater ein Buch und meiner Mutter eine Tasche.]]' },
      { ex: [
        ['Wer hat heute Geburtstag?', 'مَن عيد ميلاده اليوم؟'],
        ['Wen hast du gestern im Park gesehen?', 'مَن رأيت أمس في الحديقة؟'],
        ['Wem gehört dieser Koffer?', 'لمن هذه الحقيبة؟'],
        ['Was machst du am Wochenende?', 'ماذا تفعل في عطلة نهاية الأسبوع؟'],
        ['Was ist hier passiert?', 'ماذا حدث هنا؟'],
        ['Wen fragst du um Rat?', 'مَن تستشير؟'],
        ['Wem schreibst du so spät noch?', 'لمن تكتب في هذا الوقت المتأخر؟'],
        ['Für wen kochst du heute?', 'لمن تطبخ اليوم؟'],
        ['Wem gibst du was? - Ich gebe dem Hund das Futter.', 'لمن تعطي ماذا؟ - أعطي الكلب الطعام.']
      ] },
      { warn: 'خطأ شائع: استعمال [[wer]] دائمًا لأنه يقابل "مَن". [[Wer besuchst du?]] ✗ ← [[Wen besuchst du?]] ✓ و [[Wer hilfst du?]] ✗ ← [[Wem hilfst du?]] ✓. لاحظ أيضًا: بعد [[wer]] يأتي الفعل بصيغة الغائب: [[Wer kommt?]] وليس [[Wer kommst?]]' },
      { warn: 'لا تستعمل [[was]] للسؤال عن الأشخاص: [[Was ist dein Lehrer?]] تعني "ما مهنة معلمك؟". للسؤال عن هوية الشخص قل: [[Wer ist dein Lehrer?]]' },
      { note: 'الخلاصة: شخص = [[wer]] (فاعل) / [[wen]] (Akkusativ) / [[wem]] (Dativ). شيء = [[was]]. بعد حرف جر انظر إلى الحالة التي يحتاجها: [[mit wem]]، [[für wen]].' }
    ],
    ex: [
      { type: 'choice', q: '___ wartet vor der Tür? - Der Postbote.', opts: ['Wer', 'Wen', 'Wem'], a: 'Wer', why: 'نسأل عن الفاعل (الذي ينتظر) ← [[wer]].' },
      { type: 'choice', q: '___ rufst du an? - Meinen Kollegen.', opts: ['Wer', 'Wen', 'Wem'], a: 'Wen', why: '[[anrufen]] يأخذ [[Akkusativ]]، والجواب [[meinen Kollegen]] ← [[wen]].' },
      { type: 'choice', q: '___ gefällt das Bild? - Meiner Tochter.', opts: ['Wer', 'Wen', 'Wem'], a: 'Wem', why: '[[gefallen]] يأخذ [[Dativ]] للشخص ← [[wem]].' },
      { type: 'input', q: '___ isst du zum Frühstück? - Müsli.', a: ['Was'], why: 'نسأل عن شيء (المفعول به) ← [[was]].' },
      { type: 'input', q: 'Mit ___ fährst du nach Hause? - Mit Omar.', a: ['wem'], why: '[[mit]] + [[Dativ]]، ونسأل عن شخص ← [[wem]].' },
      { type: 'input', q: 'Für ___ ist das Geschenk? - Für meinen Neffen.', a: ['wen'], why: '[[für]] + [[Akkusativ]]، ونسأل عن شخص ← [[wen]].' },
      { type: 'choice', q: '___ dankst du? - Der Ärztin.', opts: ['Wen', 'Wem', 'Was'], a: 'Wem', why: '[[danken]] يأخذ [[Dativ]]، والجواب [[der Ärztin]] في [[Dativ]] ← [[wem]].' },
      { type: 'choice', q: 'Wem schenkst du ___? - Meinem Bruder eine Mütze.', opts: ['wer', 'wen', 'was'], a: 'was', why: 'السؤال الثاني عن الشيء (الهدية) ← [[was]].' },
      { type: 'input', q: '___ kennst du hier? - Niemanden.', a: ['Wen'], why: '[[kennen]] يأخذ [[Akkusativ]]، ونسأل عن شخص ← [[wen]].' },
      { type: 'choice', q: '___ ist Ihre Ärztin? - Frau Dr. Hoffmann.', opts: ['Wer', 'Was', 'Wem'], a: 'Wer', why: 'نسأل عن هوية شخص بعد [[sein]] ← [[wer]].' },
      { type: 'order', words: ['du', 'hilfst', 'wem'], a: ['Wem hilfst du?'], ar: 'مَن تساعد؟' },
      { type: 'order', words: ['gibst', 'wem', 'du', 'Schlüssel', 'den'], a: ['Wem gibst du den Schlüssel?'], ar: 'لمن تعطي المفتاح؟' }
    ]
  }

);
