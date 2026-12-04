window.LESSONS = window.LESSONS || [];
window.LESSONS.push(

  /* ===================== 40: Adjektivdeklination Nominativ / Akkusativ ===================== */
  {
    n: 40,
    id: 'adjektivdeklination-nom-akk',
    level: 'A2',
    group: 'Adjektive',
    de: 'Adjektivdeklination im Nominativ und Akkusativ',
    ar: 'تصريف الصفات في حالتي الرفع والنصب',
    blocks: [
      { p: 'عندما تأتي الصفة **بعد** الاسم مع فعل مثل [[sein]] أو [[werden]] فإنها تبقى بلا نهاية: [[Der Tisch ist neu.]] لكن عندما تأتي الصفة **قبل** الاسم مباشرة فإنها تأخذ نهاية: [[der neue Tisch]]، [[ein neuer Tisch]]. في هذا الدرس نتعلم نهايات الصفات في حالتي **Nominativ** (الفاعل) و**Akkusativ** (المفعول به).' },
      { h: 'الفكرة الذهبية: إشارة الجنس تظهر مرة واحدة' },
      { p: 'كل اسم ألماني يحتاج إلى "إشارة" تخبرنا بجنسه وحالته، مثل {{-r}} للمذكر و{{-s}} للمحايد و{{-n}} للمذكر في حالة النصب. هذه الإشارة القوية تظهر **مرة واحدة فقط**: إما على الأداة، أو على الصفة إذا كانت الأداة لا تحملها.\n- في [[der neue Tisch]] الأداة [[der]] تحمل الإشارة {{-r}}، لذلك تأخذ الصفة نهاية ضعيفة {{-e}}.\n- في [[ein neuer Tisch]] الأداة [[ein]] لا تحمل أي إشارة، لذلك تأخذ الصفة الإشارة بنفسها: {{-er}}.\n- في [[frischer Kaffee]] لا توجد أداة أصلًا، فتحمل الصفة الإشارة كاملة.' },
      { h: '1) بعد الأداة المعرفة: der / die / das / die' },
      { table: {
        head: ['', 'مذكر', 'مؤنث', 'محايد', 'جمع'],
        rows: [
          ['Nominativ', 'der neu{{-e}} Tisch', 'die neu{{-e}} Lampe', 'das neu{{-e}} Sofa', 'die neu{{-en}} Stühle'],
          ['Akkusativ', 'den neu{{-en}} Tisch', 'die neu{{-e}} Lampe', 'das neu{{-e}} Sofa', 'die neu{{-en}} Stühle']
        ],
        search: false
      } },
      { note: 'بعد الأداة المعرفة النهاية دائمًا {{-e}} أو {{-en}} فقط. القاعدة السهلة: {{-e}} في خمس خانات (Nominativ المفرد كله، وAkkusativ المؤنث والمحايد)، و{{-en}} في كل الباقي. ونفس الشيء بعد [[dieser]] و[[jeder]] و[[welcher]].' },
      { h: '2) بعد ein / kein / mein / dein ...' },
      { table: {
        head: ['', 'مذكر', 'مؤنث', 'محايد', 'جمع'],
        rows: [
          ['Nominativ', 'ein neu{{-er}} Tisch', 'eine neu{{-e}} Lampe', 'ein neu{{-es}} Sofa', 'keine neu{{-en}} Stühle'],
          ['Akkusativ', 'einen neu{{-en}} Tisch', 'eine neu{{-e}} Lampe', 'ein neu{{-es}} Sofa', 'keine neu{{-en}} Stühle']
        ],
        search: false
      } },
      { p: 'لاحظ الخانات الثلاث التي تبدو فيها الأداة "فارغة": [[ein]] للمذكر في Nominativ، و[[ein]] للمحايد في Nominativ وAkkusativ. هنا الصفة تأخذ الإشارة: [[ein neuer Tisch]] (مثل [[der]]) و[[ein neues Sofa]] (مثل [[das]]). أداة الملكية تتصرف تمامًا مثل [[ein]] و[[kein]]: [[mein alter Freund]]، [[unser neues Auto]]، [[ihre kleinen Kinder]].' },
      { h: '3) بدون أداة' },
      { table: {
        head: ['', 'مذكر', 'مؤنث', 'محايد', 'جمع'],
        rows: [
          ['Nominativ', 'frisch{{-er}} Kaffee', 'frisch{{-e}} Milch', 'frisch{{-es}} Brot', 'frisch{{-e}} Eier'],
          ['Akkusativ', 'frisch{{-en}} Kaffee', 'frisch{{-e}} Milch', 'frisch{{-es}} Brot', 'frisch{{-e}} Eier']
        ],
        search: false
      } },
      { p: 'بدون أداة تأخذ الصفة نفس نهاية الأداة المعرفة تقريبًا: [[der]] ← {{-er}}، [[den]] ← {{-en}}، [[die]] ← {{-e}}، [[das]] ← {{-es}}. نستخدم هذا كثيرًا مع المواد غير المعدودة ومع الجمع: [[Ich trinke gern kalten Saft.]]، [[Hier gibt es billige Wohnungen.]]' },
      { h: 'الصفة الخبرية: بلا نهاية' },
      { table: {
        head: ['قبل الاسم (مع نهاية)', 'بعد sein (بلا نهاية)'],
        rows: [
          ['[[Das ist ein schönes Kleid.]]', '[[Das Kleid ist schön.]]'],
          ['[[Ich habe einen alten Computer.]]', '[[Mein Computer ist alt.]]'],
          ['[[Wir haben nette Nachbarn.]]', '[[Unsere Nachbarn sind nett.]]']
        ],
        search: false
      } },
      { ex: [
        ['Der kleine Junge spielt im Park.', 'الولد الصغير يلعب في الحديقة.'],
        ['Ich suche einen günstigen Laptop.', 'أبحث عن حاسوب محمول رخيص.'],
        ['Das ist ein interessantes Buch.', 'هذا كتاب ممتع.'],
        ['Meine neue Kollegin kommt aus Spanien.', 'زميلتي الجديدة من إسبانيا.'],
        ['Wir haben keinen großen Balkon.', 'ليس لدينا شرفة كبيرة.'],
        ['Sie kauft frisches Gemüse auf dem Markt.', 'هي تشتري خضارًا طازجة من السوق.'],
        ['Die alten Häuser in der Altstadt sind sehr schön.', 'البيوت القديمة في البلدة القديمة جميلة جدًا.'],
        ['Hast du dein rotes Fahrrad verkauft?', 'هل بعت دراجتك الحمراء؟'],
        ['Mein Vater trinkt am Morgen starken Kaffee.', 'أبي يشرب في الصباح قهوة قوية.']
      ] },
      { warn: 'خطأ شائع عند المتكلمين بالعربية: في العربية تأتي الصفة **بعد** الموصوف ("السيارة الجديدة")، فيقول البعض [[das Auto neu]]. هذا خطأ: الصفة في الألمانية تأتي **قبل** الاسم: [[das neue Auto]]. وخطأ آخر: نسيان النهاية تمامًا مثل [[ein neu Auto]]. الصواب: [[ein neues Auto]].' },
      { warn: 'انتبه للمذكر في حالة النصب: كثيرون يقولون [[Ich habe ein neuer Freund.]] والصواب [[Ich habe einen neuen Freund.]] لأن الفعل [[haben]] يأخذ Akkusativ، فتتغير الأداة والصفة معًا: {{-en}} و{{-en}}.' },
      { note: 'ملخص: اسأل نفسك: هل الأداة تُظهر الجنس والحالة بوضوح؟ إذا نعم، فالصفة {{-e}} أو {{-en}}. إذا لا (ein، mein، kein في ثلاث خانات، أو لا أداة)، فالصفة تأخذ الإشارة القوية: {{-er}}، {{-es}}، {{-en}}، {{-e}}. وبعد [[sein]] لا نهاية أبدًا.' }
    ],
    ex: [
      { type: 'choice', q: 'Das ist ein ___ Auto.', opts: ['neuer', 'neues', 'neue'], a: 'neues', why: '[[Auto]] محايد، و[[ein]] لا يحمل إشارة الجنس، لذلك تأخذ الصفة {{-es}} مثل [[das]].' },
      { type: 'choice', q: 'Ich suche den ___ Schlüssel. (klein)', opts: ['kleine', 'kleinen', 'kleiner'], a: 'kleinen', why: '[[Schlüssel]] مذكر في حالة النصب ([[den]])، وبعد [[den]] تكون النهاية دائمًا {{-en}}.' },
      { type: 'input', q: 'Wir haben einen ___ Garten. (groß)', a: ['großen'], why: 'مذكر Akkusativ بعد [[einen]]: النهاية {{-en}}.' },
      { type: 'input', q: 'Die ___ Lehrerin heißt Frau Wolf. (freundlich)', a: ['freundliche'], why: 'مؤنث Nominativ بعد [[die]]: الأداة تحمل الإشارة، فالصفة تأخذ {{-e}} فقط.' },
      { type: 'choice', q: 'Mein Bruder hat keine ___ Schuhe.', opts: ['neue', 'neuen', 'neuer'], a: 'neuen', why: 'جمع بعد [[keine]]: النهاية دائمًا {{-en}}.' },
      { type: 'input', q: 'Ich trinke gern ___ Tee. (grün)', a: ['grünen'], why: 'لا توجد أداة، و[[Tee]] مذكر في حالة النصب، فتأخذ الصفة إشارة [[den]]: {{-en}}.' },
      { type: 'choice', q: 'Der Kaffee ist sehr ___.', opts: ['heiß', 'heißer', 'heiße'], a: 'heiß', why: 'الصفة هنا بعد [[ist]] (صفة خبرية)، فلا تأخذ أي نهاية.' },
      { type: 'order', words: ['kauft', 'sie', 'roten', 'einen', 'Pullover'], a: ['Sie kauft einen roten Pullover.', 'Einen roten Pullover kauft sie.'], ar: 'هي تشتري كنزة حمراء.' },
      { type: 'input', q: 'Das ist mein ___ Fahrrad. (alt)', a: ['altes'], why: '[[Fahrrad]] محايد، و[[mein]] مثل [[ein]] لا يحمل إشارة، فتأخذ الصفة {{-es}}.' },
      { type: 'choice', q: 'In der Bäckerei gibt es ___ Brot. (frisch)', opts: ['frisch', 'frisches', 'frischen'], a: 'frisches', why: 'بدون أداة، و[[Brot]] محايد: الصفة تأخذ إشارة [[das]] أي {{-es}}.' },
      { type: 'order', words: ['ist', 'sehr', 'Wohnung', 'die', 'neue', 'hell'], a: ['Die neue Wohnung ist sehr hell.', 'Sehr hell ist die neue Wohnung.'], ar: 'الشقة الجديدة مضيئة جدًا.' }
    ]
  },

  /* ===================== 41: Adjektivdeklination Dativ ===================== */
  {
    n: 41,
    id: 'adjektivdeklination-dativ',
    level: 'A2',
    group: 'Adjektive',
    de: 'Adjektivdeklination im Dativ',
    ar: 'تصريف الصفات في حالة الجر (Dativ)',
    blocks: [
      { p: 'خبر جميل: حالة **Dativ** هي أسهل حالة في تصريف الصفات. بعد أي أداة ([[dem]]، [[der]]، [[einem]]، [[einer]]، [[meinem]]، [[keinen]] ...) تكون نهاية الصفة **دائمًا {{-en}}**. نحتاج Dativ بعد حروف الجر مثل [[mit]]، [[bei]]، [[nach]]، [[aus]]، [[von]]، [[zu]]، [[seit]]، وبعد أفعال مثل [[helfen]] و[[danken]] و[[gefallen]].' },
      { h: 'بعد الأداة المعرفة أو غير المعرفة: دائمًا -en' },
      { table: {
        head: ['', 'مذكر', 'مؤنث', 'محايد', 'جمع'],
        rows: [
          ['der / die / das', 'mit dem alt{{-en}} Freund', 'mit der alt{{-en}} Freundin', 'mit dem alt{{-en}} Auto', 'mit den alt{{-en}} Freunde{{-n}}'],
          ['ein / mein / kein', 'mit einem alt{{-en}} Freund', 'mit einer alt{{-en}} Freundin', 'mit meinem alt{{-en}} Auto', 'mit keinen alt{{-en}} Freunde{{-n}}']
        ],
        search: false
      } },
      { note: 'السبب حسب فكرة "الإشارة": الأدوات في Dativ كلها تحمل إشارة واضحة ([[dem]]، [[der]]، [[einem]]، [[einer]]، [[den]])، لذلك تكتفي الصفة بالنهاية الضعيفة {{-en}}. ولا تنسَ: الاسم في الجمع يأخذ {{-n}} إضافية في Dativ: [[den Kindern]]، [[mit meinen Freunden]] (إلا إذا كان ينتهي بـ {{-s}} أو {{-n}}: [[mit den Autos]]).' },
      { h: 'بدون أداة: -em / -er / -em / -en' },
      { p: 'عندما لا توجد أداة، تحمل الصفة الإشارة بنفسها، فتأخذ نهاية أداة Dativ المعرفة: [[dem]] ← {{-em}}، [[der]] ← {{-er}}، [[den]] ← {{-en}}.' },
      { table: {
        head: ['مذكر', 'مؤنث', 'محايد', 'جمع'],
        rows: [
          ['mit gut{{-em}} Wein', 'mit frisch{{-er}} Milch', 'mit kalt{{-em}} Wasser', 'mit nett{{-en}} Leute{{-n}}'],
          ['bei schlecht{{-em}} Wetter', 'nach lang{{-er}} Pause', 'aus reich{{-em}} Haus', 'mit klein{{-en}} Kinder{{-n}}']
        ],
        search: false
      } },
      { ex: [
        ['Ich fahre mit dem neuen Bus zur Arbeit.', 'أذهب إلى العمل بالحافلة الجديدة.'],
        ['Sie wohnt in einer kleinen Wohnung.', 'هي تسكن في شقة صغيرة.'],
        ['Wir helfen unserem alten Nachbarn.', 'نحن نساعد جارنا العجوز.'],
        ['Das Geschenk gefällt meiner kleinen Schwester.', 'الهدية تعجب أختي الصغيرة.'],
        ['Bei schönem Wetter gehen wir an den See.', 'في الطقس الجميل نذهب إلى البحيرة.'],
        ['Er trinkt Tee mit warmer Milch.', 'هو يشرب الشاي مع حليب دافئ.'],
        ['Ich spreche oft mit meinen deutschen Kollegen.', 'أتحدث كثيرًا مع زملائي الألمان.']
      ] },
      { h: 'الأعداد الترتيبية صفات أيضًا' },
      { p: 'الأعداد الترتيبية ([[erste]]، [[zweite]]، [[dritte]] ...) تتصرف كأي صفة، وتأخذ نفس النهايات. من 1 إلى 19 نضيف {{-te}} (مع شواذ)، ومن 20 فما فوق نضيف {{-ste}}.' },
      { table: {
        head: ['العدد', 'الترتيبي', 'في Dativ مع am / zum / im'],
        rows: [
          ['1', 'der {{erste}}', '[[am ersten Mai]]'],
          ['2', 'der zwei{{-te}}', '[[im zweiten Stock]]'],
          ['3', 'der {{dritte}}', '[[zum dritten Mal]]'],
          ['4', 'der vier{{-te}}', '[[am vierten Juli]]'],
          ['7', 'der {{siebte}}', '[[am siebten Tag]]'],
          ['8', 'der {{achte}}', '[[am achten März]]'],
          ['20', 'der zwanzig{{-ste}}', '[[am zwanzigsten Juni]]'],
          ['31', 'der einunddreißig{{-ste}}', '[[am einunddreißigsten Dezember]]']
        ],
        search: false
      } },
      { p: 'مع التاريخ نقول في Nominativ: [[Heute ist der zweite Juni.]] لكن مع [[am]] (= [[an dem]]) نحن في Dativ، فتصبح النهاية {{-en}}: [[Ich habe am zweiten Juni Geburtstag.]] وكذلك [[zum ersten Mal]] (= [[zu dem]]) تعني "لأول مرة".' },
      { ex: [
        ['Am ersten Mai haben viele Leute frei.', 'في الأول من أيار لدى كثير من الناس عطلة.'],
        ['Ich bin heute zum ersten Mal in Hamburg.', 'أنا اليوم في هامبورغ لأول مرة.'],
        ['Unser Büro ist im dritten Stock.', 'مكتبنا في الطابق الثالث.']
      ] },
      { warn: 'خطأ شائع: كثيرون يطبقون نهايات Nominativ في Dativ، فيقولون [[mit einem neues Auto]] أو [[in einer große Stadt]]. تذكّر: بعد أي أداة في Dativ النهاية **{{-en}}** فقط: [[mit einem neuen Auto]]، [[in einer großen Stadt]].' },
      { warn: 'انتبه للتاريخ: يكتب الألمان [[am 3. Oktober]] بنقطة بعد الرقم، لكنهم يقرؤونه [[am dritten Oktober]]. لا تقرأه [[am drei Oktober]].' },
      { note: 'ملخص: Dativ مع أداة = {{-en}} دائمًا. Dativ بدون أداة = {{-em}} (مذكر ومحايد)، {{-er}} (مؤنث)، {{-en}} (جمع). والأعداد الترتيبية بعد [[am]] و[[zum]] و[[im]] تأخذ {{-en}}.' }
    ],
    ex: [
      { type: 'choice', q: 'Ich fahre mit dem ___ Zug nach Köln.', opts: ['schnelle', 'schnellen', 'schneller'], a: 'schnellen', why: '[[mit]] + Dativ، وبعد [[dem]] تكون نهاية الصفة {{-en}}.' },
      { type: 'input', q: 'Sie wohnt in einer ___ Stadt. (klein)', a: ['kleinen'], why: '[[in]] هنا للمكان (أين؟) فتأخذ Dativ، وبعد [[einer]] النهاية {{-en}}.' },
      { type: 'choice', q: 'Er spricht mit seinen ___ Kollegen.', opts: ['neuen', 'neue', 'neuem'], a: 'neuen', why: 'جمع Dativ بعد [[seinen]]: النهاية {{-en}}.' },
      { type: 'input', q: 'Ich wasche das Obst mit ___ Wasser. (kalt)', a: ['kaltem'], why: 'بدون أداة، و[[Wasser]] محايد في Dativ، فتأخذ الصفة إشارة [[dem]]: {{-em}}.' },
      { type: 'choice', q: 'Nach ___ Arbeit bin ich immer müde. (lang)', opts: ['langer', 'langen', 'lange'], a: 'langer', why: '[[Arbeit]] مؤنث، بعد [[nach]] (Dativ) وبدون أداة، فتأخذ الصفة إشارة [[der]]: {{-er}}.' },
      { type: 'input', q: 'Mein Geburtstag ist am ___ Mai. (1.)', a: ['ersten'], why: '[[am]] = [[an dem]] أي Dativ، فالعدد الترتيبي يأخذ {{-en}}: [[am ersten Mai]].' },
      { type: 'choice', q: 'Ich bin heute zum ___ Mal in Berlin.', opts: ['dritten', 'dritte', 'drittem'], a: 'dritten', why: '[[zum]] = [[zu dem]]، فبعد [[dem]] النهاية {{-en}}.' },
      { type: 'input', q: 'Wir wohnen im ___ Stock. (2.)', a: ['zweiten'], why: '[[im]] = [[in dem]] (Dativ)، والعدد الترتيبي من [[zwei]] هو [[zweite]]، ومع النهاية: [[zweiten]].' },
      { type: 'choice', q: 'Das Kind spielt mit ___ Hund.', opts: ['dem kleinen', 'dem kleine', 'den kleinen'], a: 'dem kleinen', why: '[[Hund]] مذكر مفرد، و[[mit]] يأخذ Dativ: [[dem]] + صفة بـ {{-en}}.' },
      { type: 'input', q: 'Sie trinkt Tee mit ___ Milch. (warm)', a: ['warmer'], why: '[[Milch]] مؤنث في Dativ وبدون أداة، فتأخذ الصفة {{-er}}.' },
      { type: 'order', words: ['gebe', 'dem', 'ich', 'Mann', 'alten', 'das', 'Buch'], a: ['Ich gebe dem alten Mann das Buch.', 'Ich gebe das Buch dem alten Mann.','Dem alten Mann gebe ich das Buch.', 'Das Buch gebe ich dem alten Mann.'], ar: 'أعطي الرجل العجوز الكتاب.' }
    ]
  },

  /* ===================== 42: Komparativ und Vergleichssätze ===================== */
  {
    n: 42,
    id: 'komparativ-vergleiche',
    level: 'A2',
    group: 'Adjektive',
    de: 'Komparativ und Vergleichssätze',
    ar: 'صيغة التفضيل (المقارنة) وجمل المقارنة',
    blocks: [
      { p: 'عندما نقارن بين شيئين نستخدم **Komparativ** (صيغة المقارنة)، وهي تقابل في العربية وزن "أفعل" مثل: أكبر، أسرع، أجمل. في الألمانية نضيف إلى الصفة النهاية {{-er}}، ثم نستخدم [[als]] بمعنى "من": [[Der Zug ist schneller als das Auto.]]' },
      { h: 'كيف نبني Komparativ؟' },
      { table: {
        head: ['النوع', 'الصفة', 'Komparativ'],
        rows: [
          ['عادي: + er', '[[schnell]]، [[klein]]، [[billig]]', 'schnell{{-er}}، klein{{-er}}، billig{{-er}}'],
          ['a / o / u ← ä / ö / ü', '[[alt]]، [[groß]]، [[jung]]', '{{ä}}lt{{-er}}، gr{{ö}}ß{{-er}}، j{{ü}}ng{{-er}}'],
          ['أمثلة أخرى مع Umlaut', '[[warm]]، [[kalt]]، [[lang]]، [[kurz]]، [[stark]]، [[arm]]', 'w{{ä}}rmer، k{{ä}}lter، l{{ä}}nger، k{{ü}}rzer، st{{ä}}rker، {{ä}}rmer'],
          ['تنتهي بـ el / er', '[[dunkel]]، [[teuer]]', 'dunk{{ler}}، teu{{rer}}']
        ],
        search: false
      } },
      { h: 'الصيغ الشاذة: احفظها' },
      { table: {
        head: ['الصفة / الظرف', 'Komparativ', 'مثال'],
        rows: [
          ['[[gut]]', '{{besser}}', '[[Heute geht es mir besser.]]'],
          ['[[viel]]', '{{mehr}}', '[[Er arbeitet mehr als ich.]]'],
          ['[[gern]]', '{{lieber}}', '[[Ich trinke lieber Tee.]]'],
          ['[[hoch]]', '{{höher}}', '[[Der Berg ist höher als der Turm.]]']
        ],
        search: false
      } },
      { h: 'ثلاثة أنواع من المقارنة' },
      { table: {
        head: ['المعنى', 'التركيب', 'مثال'],
        rows: [
          ['متساويان', '[[so]] + صفة + [[wie]]', '[[Tom ist so alt wie Ben.]]'],
          ['متساويان تمامًا (تأكيد)', '[[genauso]] + صفة + [[wie]]', '[[Mein Zimmer ist genauso groß wie dein Zimmer.]]'],
          ['غير متساويين (أقل)', '[[nicht so]] + صفة + [[wie]]', '[[Bonn ist nicht so groß wie Köln.]]'],
          ['غير متساويين (أكثر)', 'Komparativ + [[als]]', '[[Köln ist größer als Bonn.]]']
        ],
        search: false
      } },
      { note: 'قاعدة سهلة: مع الصفة العادية (الأصلية) نستخدم [[wie]]، ومع صيغة Komparativ نستخدم [[als]]. [[so groß wie]] لكن [[größer als]].' },
      { h: 'Komparativ قبل الاسم' },
      { p: 'إذا جاءت صيغة Komparativ قبل الاسم فإنها تأخذ نهايات الصفات العادية فوق {{-er}}: [[Wir suchen eine größere Wohnung.]] و[[Ich brauche einen schnelleren Computer.]] أما [[mehr]] فلا يأخذ أي نهاية: [[Ich brauche mehr Zeit.]]' },
      { ex: [
        ['Meine Schwester ist jünger als ich.', 'أختي أصغر مني.'],
        ['Im Winter sind die Tage kürzer als im Sommer.', 'في الشتاء تكون الأيام أقصر منها في الصيف.'],
        ['Das Essen hier ist besser als in der Kantine.', 'الطعام هنا أفضل من المقصف.'],
        ['Ich fahre lieber mit dem Fahrrad als mit dem Bus.', 'أفضّل الذهاب بالدراجة على الحافلة.'],
        ['Dein Koffer ist genauso schwer wie meiner.', 'حقيبتك ثقيلة تمامًا مثل حقيبتي.'],
        ['Der Test war nicht so schwierig wie gedacht.', 'لم يكن الاختبار صعبًا كما ظننت.'],
        ['Hier sind die Mieten viel höher als auf dem Land.', 'الإيجارات هنا أعلى بكثير من الريف.'],
        ['Wir brauchen einen größeren Tisch.', 'نحتاج إلى طاولة أكبر.']
      ] },
      { warn: 'خطأ شائع عند المتكلمين بالعربية: ترجمة "من" حرفيًا فيقولون [[größer von mir]] أو يخلطون فيقولون [[größer wie ich]]. الصواب دائمًا مع Komparativ هو [[als]]: [[Er ist größer als ich.]]' },
      { warn: 'لا تبنِ المقارنة بكلمة "أكثر" كما في العربية ("أكثر جمالًا"): [[mehr schön]] خطأ، والصواب [[schöner]]. حتى الصفات الطويلة تأخذ {{-er}}: [[interessanter]]، [[gefährlicher]].' },
      { note: 'ملخص: صفة + {{-er}} (مع Umlaut في كثير من الصفات القصيرة) + [[als]]. للتساوي: [[so ... wie]] أو [[genauso ... wie]]، وللنفي: [[nicht so ... wie]]. احفظ: [[gut]] ← [[besser]]، [[viel]] ← [[mehr]]، [[gern]] ← [[lieber]]، [[hoch]] ← [[höher]].' }
    ],
    ex: [
      { type: 'choice', q: 'Mein Bruder ist drei Jahre ___ als ich.', opts: ['alt', 'älter', 'alter'], a: 'älter', why: 'Komparativ من [[alt]] يأخذ Umlaut: [[älter]]، ثم [[als]].' },
      { type: 'input', q: 'Im Sommer ist es ___ als im Winter. (warm)', a: ['wärmer'], why: '[[warm]] صفة قصيرة فيها {{a}}، فتصبح {{ä}} في Komparativ: [[wärmer]].' },
      { type: 'choice', q: 'Lisa ist so groß ___ ihre Mutter.', opts: ['als', 'wie', 'von'], a: 'wie', why: 'مع [[so]] + الصفة الأصلية نستخدم [[wie]] للتساوي.' },
      { type: 'choice', q: 'Der Zug ist schneller ___ der Bus.', opts: ['wie', 'als', 'so'], a: 'als', why: 'بعد صيغة Komparativ ([[schneller]]) نستخدم [[als]].' },
      { type: 'input', q: 'Ich trinke ___ Tee als Kaffee. (gern)', a: ['lieber'], why: 'Komparativ من [[gern]] شاذ: [[lieber]].' },
      { type: 'input', q: 'Dieses Handy ist ___ als das alte. (gut)', a: ['besser'], why: 'Komparativ من [[gut]] شاذ: [[besser]].' },
      { type: 'choice', q: 'Heute arbeite ich ___ als gestern.', opts: ['mehr', 'viel', 'vieler'], a: 'mehr', why: 'Komparativ من [[viel]] هو [[mehr]]، ولا يأخذ أي نهاية.' },
      { type: 'input', q: 'Der Turm ist ___ als das Haus. (hoch)', a: ['höher'], why: '[[hoch]] يفقد حرف {{c}} ويأخذ Umlaut: [[höher]].' },
      { type: 'choice', q: 'Wir suchen eine ___ Wohnung.', opts: ['größere', 'größer', 'mehr große'], a: 'größere', why: 'Komparativ قبل الاسم يأخذ نهاية صفة: [[eine]] + مؤنث Akkusativ ← {{-e}}، فتصبح [[größere]].' },
      { type: 'order', words: ['nicht', 'ist', 'so', 'Bonn', 'wie', 'groß', 'Köln'], a: ['Bonn ist nicht so groß wie Köln.'], ar: 'بون ليست كبيرة مثل كولونيا.' },
      { type: 'order', words: ['als', 'Schwester', 'ist', 'meine', 'jünger', 'ich'], a: ['Meine Schwester ist jünger als ich.'], ar: 'أختي أصغر مني.' }
    ]
  },

  /* ===================== 43: Superlativ ===================== */
  {
    n: 43,
    id: 'superlativ',
    level: 'B1',
    group: 'Adjektive',
    de: 'Superlativ',
    ar: 'صيغة التفضيل العليا (Superlativ)',
    blocks: [
      { p: 'نستخدم **Superlativ** عندما نقول إن شيئًا هو "الأكبر" أو "الأسرع" أو "الأفضل" بين مجموعة. في الألمانية له شكلان: الشكل [[am]] + صفة + {{-sten}}، والشكل مع أداة قبل الاسم: [[der schnellste Zug]].' },
      { h: 'الشكل الأول: am ...sten' },
      { p: 'نستخدمه بعد الفعل (مع [[sein]] أو مع أفعال أخرى كظرف): [[Anna läuft am schnellsten.]] و[[Im August ist es am heißesten.]] هذا الشكل لا يتغير أبدًا.' },
      { table: {
        head: ['الصفة', 'Komparativ', 'Superlativ'],
        rows: [
          ['[[schnell]]', 'schnell{{-er}}', 'am schnell{{-sten}}'],
          ['[[klein]]', 'klein{{-er}}', 'am klein{{-sten}}'],
          ['[[jung]]', 'j{{ü}}ng{{-er}}', 'am j{{ü}}ng{{-sten}}'],
          ['[[groß]]', 'gr{{ö}}ß{{-er}}', 'am gr{{ö}}ß{{-ten}} (استثناء: بدون e)'],
          ['[[alt]]', '{{ä}}lt{{-er}}', 'am {{ä}}lt{{-esten}}'],
          ['[[heiß]]', 'heiß{{-er}}', 'am heiß{{-esten}}'],
          ['[[kurz]]', 'k{{ü}}rz{{-er}}', 'am k{{ü}}rz{{-esten}}'],
          ['[[interessant]]', 'interessant{{-er}}', 'am interessant{{-esten}}']
        ],
        search: false
      } },
      { note: 'متى نضيف {{-e}} قبل {{-sten}}؟ إذا انتهت الصفة بـ {{d}} أو {{t}} أو {{s}} أو {{ß}} أو {{z}} (وأيضًا {{sch}} غالبًا)، لأن النطق يصبح صعبًا بدونها: [[am kältesten]]، [[am süßesten]]، [[am gesündesten]]، [[am hübschesten]]. الاستثناء المهم: [[groß]] ← [[am größten]].' },
      { h: 'الصيغ الشاذة' },
      { table: {
        head: ['الصفة', 'Komparativ', 'Superlativ', 'قبل الاسم'],
        rows: [
          ['[[gut]]', '[[besser]]', '[[am besten]]', '[[der beste Freund]]'],
          ['[[viel]]', '[[mehr]]', '[[am meisten]]', '[[die meisten Leute]]'],
          ['[[gern]]', '[[lieber]]', '[[am liebsten]]', '[[mein liebstes Buch]]'],
          ['[[hoch]]', '[[höher]]', '[[am höchsten]]', '[[der höchste Berg]]'],
          ['[[nah]]', '[[näher]]', '[[am nächsten]]', '[[die nächste Haltestelle]]']
        ],
        search: false
      } },
      { h: 'الشكل الثاني: قبل الاسم مع نهايات' },
      { p: 'عندما يأتي Superlativ قبل الاسم نضع الأداة المعرفة (غالبًا) ونضيف إلى {{-st}} نهاية الصفة العادية حسب الجنس والحالة، تمامًا كما تعلمت في دروس تصريف الصفات:' },
      { table: {
        head: ['', 'مذكر', 'مؤنث', 'محايد', 'جمع'],
        rows: [
          ['Nominativ', 'der schnell{{-ste}} Zug', 'die schnell{{-ste}} Läuferin', 'das schnell{{-ste}} Auto', 'die schnell{{-sten}} Züge'],
          ['Akkusativ', 'den schnell{{-sten}} Zug', 'die schnell{{-ste}} Läuferin', 'das schnell{{-ste}} Auto', 'die schnell{{-sten}} Züge'],
          ['Dativ', 'mit dem schnell{{-sten}} Zug', 'mit der schnell{{-sten}} Läuferin', 'mit dem schnell{{-sten}} Auto', 'mit den schnell{{-sten}} Zügen']
        ],
        search: false
      } },
      { p: 'بعد [[sein]] يمكن استخدام الشكلين: [[Dieser Weg ist am kürzesten.]] أو [[Dieser Weg ist der kürzeste.]] (والاسم [[Weg]] مفهوم ضمنًا). ومع أداة الملكية: [[Das ist mein bester Freund.]]' },
      { ex: [
        ['Im Dezember sind die Nächte am längsten.', 'في كانون الأول تكون الليالي أطول ما يكون.'],
        ['Welche Farbe magst du am liebsten?', 'أي لون تحبه أكثر من غيره؟'],
        ['Das ist das teuerste Restaurant in der Stadt.', 'هذا أغلى مطعم في المدينة.'],
        ['Mein Opa ist der älteste Mann im Dorf.', 'جدي أكبر رجل سنًا في القرية.'],
        ['Die meisten Studenten wohnen im Wohnheim.', 'معظم الطلاب يسكنون في السكن الجامعي.'],
        ['Wo ist die nächste Apotheke?', 'أين أقرب صيدلية؟'],
        ['Am besten fragst du den Lehrer.', 'الأفضل أن تسأل المعلم.'],
        ['Sie hat die besten Noten in der Klasse.', 'لديها أفضل العلامات في الصف.']
      ] },
      { warn: 'خطأ شائع عند المتكلمين بالعربية: استخدام [[am]] قبل الاسم، مثل [[das am schnellsten Auto]]. هذا خطأ: قبل الاسم نستخدم الأداة + {{-ste}} / {{-sten}}: [[das schnellste Auto]]. الشكل [[am ...sten]] يأتي فقط بعد الفعل وبدون اسم.' },
      { warn: 'انتبه: "الأكثر" في العربية لا تعني [[am mehr]] أو [[am meist]]. الصواب [[am meisten]]: [[Wer hat am meisten gelernt?]] وكذلك لا تقل [[am gutesten]]، بل [[am besten]].' },
      { note: 'ملخص: بعد الفعل: [[am]] + {{-sten}} (أو {{-esten}} بعد d/t/s/ß/z). قبل الاسم: [[der/die/das]] + {{-ste}} مع نهايات الصفة المعتادة. الشواذ: [[am besten]]، [[am meisten]]، [[am liebsten]]، [[am höchsten]]، [[am nächsten]].' }
    ],
    ex: [
      { type: 'choice', q: 'Im Juli ist es hier am ___.', opts: ['heißsten', 'heißesten', 'heißen'], a: 'heißesten', why: '[[heiß]] ينتهي بـ {{ß}}، لذلك نضيف {{-esten}}: [[am heißesten]].' },
      { type: 'input', q: 'Von allen Kindern läuft Anna am ___. (schnell)', a: ['schnellsten'], why: 'الشكل بعد الفعل: [[am]] + الصفة + {{-sten}}.' },
      { type: 'choice', q: 'Welches Obst isst du am ___?', opts: ['liebsten', 'gernsten', 'besten'], a: 'liebsten', why: 'Superlativ من [[gern]] شاذ: [[am liebsten]].' },
      { type: 'input', q: 'Der 21. Dezember ist der ___ Tag des Jahres. (kurz)', a: ['kürzeste'], why: 'قبل اسم مذكر في Nominativ بعد [[der]]: {{-ste}}، مع Umlaut و{{-e}} إضافية بعد {{z}}: [[kürzeste]].' },
      { type: 'choice', q: 'Mein Opa ist der ___ in der Familie.', opts: ['älteste', 'ältesten', 'am ältesten'], a: 'älteste', why: 'بعد [[der]] في Nominativ المفرد نهاية الصفة {{-e}}: [[der älteste]]. لا نجمع [[der]] مع [[am]].' },
      { type: 'input', q: 'Wer von euch hat am ___ Geld? (viel)', a: ['meisten'], why: 'Superlativ من [[viel]] شاذ: [[am meisten]].' },
      { type: 'choice', q: 'Sie ist meine ___ Freundin.', opts: ['beste', 'besten', 'bester'], a: 'beste', why: '[[Freundin]] مؤنث Nominativ بعد [[meine]]: النهاية {{-e}}، و[[gut]] ← [[best-]].' },
      { type: 'input', q: 'Die Zugspitze ist der ___ Berg in Deutschland. (hoch)', a: ['höchste'], why: 'Superlativ من [[hoch]] هو [[höchst-]]، وبعد [[der]] في Nominativ: [[höchste]].' },
      { type: 'choice', q: 'Von hier ist der Bahnhof am ___.', opts: ['nahsten', 'nächsten', 'nähesten'], a: 'nächsten', why: 'Superlativ من [[nah]] شاذ: [[am nächsten]].' },
      { type: 'input', q: 'Das ist das ___ Buch, das ich kenne. (interessant)', a: ['interessanteste'], why: '[[interessant]] ينتهي بـ {{t}} فنضيف {{-este}}، وبعد [[das]] في Nominativ تكون النهاية {{-e}}.' },
      { type: 'order', words: ['wohnt', 'im', 'Haus', 'größten', 'er'], a: ['Er wohnt im größten Haus.', 'Im größten Haus wohnt er.'], ar: 'هو يسكن في أكبر بيت.' }
    ]
  },

  /* ===================== 44: und, aber, oder, denn, sondern ===================== */
  {
    n: 44,
    id: 'konnektoren-position-0',
    level: 'A1',
    group: 'Sätze verbinden',
    de: 'Hauptsätze verbinden mit und, aber, oder, denn, sondern',
    ar: 'ربط الجمل الرئيسية بـ und و aber و oder و denn و sondern',
    blocks: [
      { p: 'لكي نربط جملتين رئيسيتين نحتاج إلى أدوات ربط. أسهل هذه الأدوات خمس: [[und]]، [[aber]]، [[oder]]، [[denn]]، [[sondern]]. الميزة الكبيرة: هذه الأدوات **لا تغيّر ترتيب الكلمات**. تقف في مكان خاص نسميه **Position 0** (الموقع صفر)، ثم تأتي الجملة الثانية بترتيبها العادي: الفاعل، ثم الفعل في الموقع الثاني.' },
      { h: 'المعنى' },
      { table: {
        head: ['الأداة', 'المعنى', 'مثال'],
        rows: [
          ['[[und]]', 'و', '[[Ich koche und mein Mann deckt den Tisch.]]'],
          ['[[aber]]', 'لكن', '[[Das Kleid ist schön, aber es ist zu teuer.]]'],
          ['[[oder]]', 'أو / أم', '[[Gehen wir ins Kino oder bleiben wir zu Hause?]]'],
          ['[[denn]]', 'لأن (فـ)', '[[Ich esse nichts, denn ich habe keinen Hunger.]]'],
          ['[[sondern]]', 'بل (بعد النفي)', '[[Er kommt nicht heute, sondern morgen.]]']
        ],
        search: false
      } },
      { h: 'ترتيب الكلمات: Position 0' },
      { table: {
        head: ['الجملة الأولى', 'Position 0', 'Position 1', 'Position 2 (الفعل)', 'الباقي'],
        rows: [
          ['[[Ich bin müde,]]', '[[denn]]', '[[ich]]', '{{habe}}', '[[wenig geschlafen.]]'],
          ['[[Sie spricht Deutsch]]', '[[und]]', '[[sie]]', '{{lernt}}', '[[jetzt Spanisch.]]'],
          ['[[Wir möchten kommen,]]', '[[aber]]', '[[wir]]', '{{haben}}', '[[keine Zeit.]]'],
          ['[[Nimmst du den Bus,]]', '[[oder]]', '[[fährst]]', '[[du]]', '[[mit dem Rad?]] (سؤال)']
        ],
        search: false
      } },
      { p: 'إذا كان الفاعل نفسه في الجملتين مع [[und]] أو [[oder]] أو [[aber]] يمكن حذفه في الجملة الثانية: [[Ich stehe auf und (ich) mache Kaffee.]] ويمكن أن تبدأ الجملة الثانية بكلمة أخرى غير الفاعل، فيبقى الفعل في الموقع الثاني: [[Ich arbeite viel, aber am Wochenende habe ich frei.]]' },
      { h: 'الفاصلة' },
      { table: {
        head: ['الأداة', 'الفاصلة قبلها'],
        rows: [
          ['[[aber]]، [[denn]]، [[sondern]]', 'دائمًا فاصلة: [[Es ist spät, aber ich bin nicht müde.]]'],
          ['[[und]]، [[oder]]', 'عادة بدون فاصلة: [[Er liest und sie schläft.]] (الفاصلة مسموحة بين جملتين كاملتين لكنها غير ضرورية)']
        ],
        search: false
      } },
      { h: 'aber أم sondern؟' },
      { p: '[[sondern]] تأتي **فقط بعد نفي** ([[nicht]] أو [[kein]]) وتصحح المعلومة: "ليس هذا، بل ذاك". أما [[aber]] فتضيف معلومة مخالفة للتوقع، ويمكن أن تأتي بعد جملة مثبتة أو منفية.' },
      { ex: [
        ['Das ist kein Tee, sondern Kaffee.', 'هذا ليس شايًا، بل قهوة.'],
        ['Ich habe keinen Hunger, aber ich esse ein Stück Kuchen.', 'لست جائعًا، لكنني آكل قطعة كعك.'],
        ['Sie wohnt nicht in München, sondern in Augsburg.', 'هي لا تسكن في ميونخ، بل في أوغسبورغ.'],
        ['Wir fahren mit dem Auto oder wir nehmen den Zug.', 'نذهب بالسيارة أو نأخذ القطار.'],
        ['Ich lerne Deutsch, denn ich möchte in Deutschland studieren.', 'أتعلم الألمانية لأنني أريد الدراسة في ألمانيا.'],
        ['Mein Sohn spielt Fußball und meine Tochter schwimmt.', 'ابني يلعب كرة القدم وابنتي تسبح.'],
        ['Die Wohnung ist klein, aber sie ist sehr gemütlich.', 'الشقة صغيرة، لكنها مريحة جدًا.']
      ] },
      { warn: 'خطأ شائع عند المتكلمين بالعربية: في العربية نقول "وذهبتُ" فيأتي الفعل بعد "و" مباشرة، فيقول البعض [[und gehe ich nach Hause]]. هذا خطأ لأن [[und]] لا تُحسب: [[und ich gehe nach Hause]].' },
      { warn: 'انتبه مع [[denn]]: هي بمعنى "لأن" لكن الفعل لا يذهب إلى آخر الجملة كما مع [[weil]]. الصواب: [[..., denn ich bin krank.]] وليس [[..., denn ich krank bin.]]' },
      { note: 'ملخص: [[und]]، [[aber]]، [[oder]]، [[denn]]، [[sondern]] في Position 0، فلا يتغير الترتيب: الفعل يبقى في الموقع الثاني. فاصلة قبل [[aber]] و[[denn]] و[[sondern]]. و[[sondern]] فقط بعد [[nicht]] أو [[kein]].' }
    ],
    ex: [
      { type: 'choice', q: 'Ich bin müde, ___ ich habe schlecht geschlafen.', opts: ['denn', 'aber', 'oder'], a: 'denn', why: 'الجملة الثانية سبب للأولى، فنستخدم [[denn]] (لأن).' },
      { type: 'choice', q: 'Das ist kein Tee, ___ Kaffee.', opts: ['aber', 'sondern', 'denn'], a: 'sondern', why: 'بعد النفي بـ [[kein]] نصحح المعلومة بـ [[sondern]] (بل).' },
      { type: 'choice', q: 'Möchtest du Wasser ___ Saft?', opts: ['oder', 'aber', 'denn'], a: 'oder', why: 'سؤال اختيار بين شيئين: [[oder]] (أو / أم).' },
      { type: 'input', q: 'Er ist nicht krank, ___ nur müde.', a: ['sondern'], why: 'بعد [[nicht]] نصحح: ليس مريضًا، **بل** متعب فقط.' },
      { type: 'choice', q: 'Das Essen ist teuer, ___ es schmeckt sehr gut.', opts: ['aber', 'sondern', 'denn'], a: 'aber', why: 'معلومة مخالفة للتوقع بعد جملة مثبتة: [[aber]]. و[[sondern]] تحتاج نفيًا قبلها.' },
      { type: 'choice', q: 'Ich lerne Deutsch, denn ___.', opts: ['ich möchte in Deutschland arbeiten', 'möchte ich in Deutschland arbeiten', 'ich in Deutschland arbeiten möchte'], a: 'ich möchte in Deutschland arbeiten', why: '[[denn]] في Position 0، فيأتي الفاعل ثم الفعل في الموقع الثاني كالجملة العادية.' },
      { type: 'input', q: 'Ich trinke keinen Alkohol, ___ ich muss noch Auto fahren.', a: ['denn'], why: 'الجملة الثانية تشرح السبب، والفعل [[muss]] في الموقع الثاني، فالأداة [[denn]].' },
      { type: 'choice', q: 'Kommst du mit ___ bleibst du hier?', opts: ['oder', 'und', 'aber'], a: 'oder', why: 'سؤال عن خيارين: [[oder]].' },
      { type: 'choice', q: 'Er wohnt in Köln ___ arbeitet in Bonn.', opts: ['und', 'denn', 'sondern'], a: 'und', why: 'نفس الفاعل في الجملتين، ويمكن حذفه بعد [[und]]. مع [[denn]] لا يجوز حذف الفاعل، و[[sondern]] تحتاج نفيًا.' },
      { type: 'order', words: ['und', 'sie', 'Kaffee', 'trinkt', 'er', 'Tee', 'trinkt'], a: ['Sie trinkt Kaffee und er trinkt Tee.', 'Er trinkt Tee und sie trinkt Kaffee.', 'Sie trinkt Kaffee, und er trinkt Tee.', 'Er trinkt Tee, und sie trinkt Kaffee.'], ar: 'هي تشرب القهوة وهو يشرب الشاي.' },
      { type: 'order', words: ['wir', 'Pizza', 'essen', 'oder', 'kochen', 'wir', 'selbst'], a: ['Wir essen Pizza oder wir kochen selbst.', 'Wir kochen selbst oder wir essen Pizza.'], ar: 'نأكل بيتزا أو نطبخ بأنفسنا.' }
    ]
  },

  /* ===================== 45: deshalb, trotzdem, sonst, dann, danach, außerdem ===================== */
  {
    n: 45,
    id: 'konnektoren-position-1',
    level: 'A2',
    group: 'Sätze verbinden',
    de: 'Hauptsätze verbinden mit deshalb, trotzdem, sonst, dann, danach, außerdem',
    ar: 'ربط الجمل الرئيسية بـ deshalb و trotzdem و sonst و dann و danach و außerdem',
    blocks: [
      { p: 'في الدرس السابق تعلمنا أدوات تقف في Position 0 ولا تغيّر الترتيب. أما الكلمات في هذا الدرس فهي **ظروف ربط**، وهي جزء من الجملة نفسها وتشغل **Position 1**. لذلك يأتي **الفعل مباشرة بعدها** ثم الفاعل: [[Es regnet. Deshalb bleibe ich zu Hause.]]' },
      { h: 'المعنى' },
      { table: {
        head: ['الكلمة', 'المعنى', 'مثال'],
        rows: [
          ['[[deshalb]] ([[deswegen]]، [[darum]])', 'لذلك (نتيجة)', '[[Ich bin krank. Deshalb gehe ich zum Arzt.]]'],
          ['[[trotzdem]]', 'ومع ذلك / رغم ذلك', '[[Es ist kalt. Trotzdem gehen wir schwimmen.]]'],
          ['[[sonst]]', 'وإلا', '[[Lern fleißig, sonst bestehst du die Prüfung nicht.]]'],
          ['[[dann]]', 'ثم / بعدها / إذن', '[[Ich dusche, dann frühstücke ich.]]'],
          ['[[danach]]', 'بعد ذلك', '[[Wir essen zusammen. Danach machen wir einen Spaziergang.]]'],
          ['[[außerdem]]', 'بالإضافة إلى ذلك / علاوة على ذلك', '[[Die Wohnung ist hell. Außerdem hat sie einen Balkon.]]']
        ],
        search: false
      } },
      { h: 'ترتيب الكلمات: Position 1' },
      { table: {
        head: ['Position 1', 'Position 2 (الفعل)', 'الفاعل', 'الباقي'],
        rows: [
          ['[[Deshalb]]', '{{bleibe}}', '[[ich]]', '[[zu Hause.]]'],
          ['[[Trotzdem]]', '{{arbeitet}}', '[[er]]', '[[heute.]]'],
          ['[[Sonst]]', '{{verpassen}}', '[[wir]]', '[[den Zug.]]'],
          ['[[Danach]]', '{{gehen}}', '[[die Kinder]]', '[[ins Bett.]]']
        ],
        search: false
      } },
      { p: 'هذه الظروف يمكن أن تأتي أيضًا في وسط الجملة بعد الفعل، والمعنى لا يتغير: [[Ich bleibe deshalb zu Hause.]] و[[Er arbeitet trotzdem.]] لكن إذا جاءت في البداية فلا بد أن يأتي الفعل بعدها مباشرة.' },
      { h: 'Position 0 أم Position 1؟' },
      { table: {
        head: ['Position 0 (لا تغيير)', 'Position 1 (الفعل بعدها مباشرة)'],
        rows: [
          ['[[Ich bin müde, denn ich arbeite viel.]]', '[[Ich arbeite viel, deshalb bin ich müde.]]'],
          ['[[Es regnet, aber wir gehen spazieren.]]', '[[Es regnet, trotzdem gehen wir spazieren.]]'],
          ['[[und]]، [[aber]]، [[oder]]، [[denn]]، [[sondern]]', '[[deshalb]]، [[trotzdem]]، [[sonst]]، [[dann]]، [[danach]]، [[außerdem]]']
        ],
        search: false
      } },
      { note: 'يمكن الجمع بين [[und]] وظرف ربط: [[und]] تبقى في Position 0، والظرف في Position 1: [[Ich habe Zeit und deshalb helfe ich dir.]]' },
      { ex: [
        ['Der Bus ist schon weg. Deshalb nehmen wir ein Taxi.', 'الحافلة ذهبت. لذلك نأخذ سيارة أجرة.'],
        ['Sie hat wenig Geld. Trotzdem kauft sie immer Bio-Produkte.', 'لديها مال قليل. ومع ذلك تشتري دائمًا منتجات عضوية.'],
        ['Zieh eine Jacke an, sonst frierst du.', 'البس سترة، وإلا ستبرد.'],
        ['Zuerst kaufen wir ein, dann kochen wir.', 'أولًا نتسوق، ثم نطبخ.'],
        ['Ich arbeite bis fünf Uhr. Danach hole ich die Kinder ab.', 'أعمل حتى الساعة الخامسة. بعد ذلك أُحضر الأطفال.'],
        ['Das Hotel ist billig. Außerdem liegt es direkt am Strand.', 'الفندق رخيص. بالإضافة إلى ذلك يقع مباشرة على الشاطئ.'],
        ['Mein Auto ist kaputt, deswegen komme ich mit dem Fahrrad.', 'سيارتي معطلة، لذلك آتي بالدراجة.'],
        ['Du musst jetzt gehen, sonst kommst du zu spät.', 'يجب أن تذهب الآن، وإلا ستتأخر.']
      ] },
      { warn: 'الخطأ الأكثر شيوعًا: [[Deshalb ich bleibe zu Hause.]] هذا خطأ لأن [[deshalb]] تشغل الموقع الأول، والفعل يجب أن يكون في الموقع الثاني دائمًا. الصواب: [[Deshalb bleibe ich zu Hause.]]' },
      { warn: 'لا تخلط بين [[denn]] و[[dann]]: [[denn]] = لأن (Position 0)، و[[dann]] = ثم (Position 1). [[Ich gehe schlafen, denn ich bin müde.]] لكن [[Ich putze mir die Zähne, dann gehe ich schlafen.]]' },
      { note: 'ملخص: [[deshalb]] (نتيجة)، [[trotzdem]] (عكس المتوقع)، [[sonst]] (وإلا)، [[dann]] و[[danach]] (الترتيب الزمني)، [[außerdem]] (إضافة). كلها في Position 1، فالفعل بعدها مباشرة ثم الفاعل.' }
    ],
    ex: [
      { type: 'choice', q: 'Ich habe Hunger. Deshalb ___ ein Brot.', opts: ['esse ich', 'ich esse', 'ich'], a: 'esse ich', why: '[[deshalb]] في الموقع الأول، فيأتي الفعل بعده مباشرة ثم الفاعل.' },
      { type: 'choice', q: 'Er ist krank. ___ geht er zur Arbeit.', opts: ['Trotzdem', 'Deshalb', 'Sonst'], a: 'Trotzdem', why: 'الذهاب إلى العمل مع المرض عكس المتوقع، فنستخدم [[trotzdem]].' },
      { type: 'choice', q: 'Beeil dich, ___ verpassen wir den Bus.', opts: ['sonst', 'trotzdem', 'außerdem'], a: 'sonst', why: 'معنى التحذير "وإلا": [[sonst]].' },
      { type: 'input', q: 'Zuerst frühstücke ich, ___ putze ich mir die Zähne.', a: ['dann', 'danach'], why: 'ترتيب زمني: [[dann]] أو [[danach]]، وكلاهما في Position 1 والفعل [[putze]] بعده مباشرة.' },
      { type: 'choice', q: 'Die Wohnung ist hell. ___ hat sie einen Balkon.', opts: ['Außerdem', 'Sonst', 'Trotzdem'], a: 'Außerdem', why: 'نضيف ميزة أخرى للشقة، فنستخدم [[außerdem]].' },
      { type: 'input', q: 'Das Wetter ist schlecht. Trotzdem ___ wir spazieren. (gehen)', a: ['gehen'], why: 'بعد [[trotzdem]] يأتي الفعل مباشرة، ومع [[wir]]: [[gehen]].' },
      { type: 'choice', q: 'Ich lerne viel, ___ ich will die Prüfung bestehen.', opts: ['denn', 'deshalb', 'trotzdem'], a: 'denn', why: 'بعد الفراغ يأتي الفاعل [[ich]] ثم الفعل، أي ترتيب عادي، وهذا يعني Position 0. والمعنى سبب، فالأداة [[denn]].' },
      { type: 'choice', q: 'Der Bus kommt nicht. ___ nehmen wir ein Taxi.', opts: ['Deshalb', 'Trotzdem', 'Außerdem'], a: 'Deshalb', why: 'أخذ سيارة الأجرة نتيجة لعدم مجيء الحافلة: [[deshalb]].' },
      { type: 'input', q: 'Zieh eine Jacke an, sonst ___ du. (frieren)', a: ['frierst'], why: 'بعد [[sonst]] يأتي الفعل مباشرة ثم الفاعل، ومع [[du]]: [[frierst]].' },
      { type: 'order', words: ['deshalb', 'ich', 'zu', 'Hause', 'bleibe'], a: ['Deshalb bleibe ich zu Hause.', 'Ich bleibe deshalb zu Hause.'], ar: 'لذلك أبقى في البيت.' },
      { type: 'order', words: ['trotzdem', 'sie', 'arbeitet', 'heute'], a: ['Trotzdem arbeitet sie heute.', 'Sie arbeitet trotzdem heute.', 'Heute arbeitet sie trotzdem.', 'Sie arbeitet heute trotzdem.'], ar: 'ومع ذلك تعمل اليوم.' }
    ]
  },

  /* ===================== 46: weil, wenn, dass ===================== */
  {
    n: 46,
    id: 'nebensaetze-weil-wenn-dass',
    level: 'A2',
    group: 'Sätze verbinden',
    de: 'Nebensätze mit weil, wenn und dass',
    ar: 'الجمل الفرعية مع weil و wenn و dass',
    blocks: [
      { p: 'الجملة الفرعية (**Nebensatz**) لا تقف وحدها، بل تكمّل جملة رئيسية. تبدأ بأداة مثل [[weil]] أو [[wenn]] أو [[dass]]، والقاعدة الأهم: **الفعل المصرَّف يذهب إلى آخر الجملة الفرعية**. وبين الجملتين توجد **فاصلة دائمًا**.' },
      { h: 'المعنى والاستخدام' },
      { table: {
        head: ['الأداة', 'المعنى', 'مثال'],
        rows: [
          ['[[weil]]', 'لأن (سبب)', '[[Ich bleibe zu Hause, weil ich krank bin.]]'],
          ['[[wenn]]', 'إذا / عندما (شرط أو تكرار)', '[[Wenn ich Zeit habe, rufe ich dich an.]]'],
          ['[[dass]]', 'أنّ', '[[Ich glaube, dass er recht hat.]]']
        ],
        search: false
      } },
      { p: 'نستخدم [[dass]] كثيرًا بعد أفعال الرأي والمعرفة والمشاعر: [[ich glaube]]، [[ich denke]]، [[ich weiß]]، [[ich hoffe]]، [[ich finde]]، [[es ist wichtig]]، [[es freut mich]].' },
      { h: 'مكان الفعل في الجملة الفرعية' },
      { table: {
        head: ['الحالة', 'الجملة الرئيسية العادية', 'الجملة الفرعية (الفعل في الآخر)'],
        rows: [
          ['فعل عادي', '[[Ich bin müde.]]', '[[..., weil ich müde]] {{bin}}.'],
          ['مع Modalverb', '[[Ich muss arbeiten.]]', '[[..., weil ich arbeiten]] {{muss}}.'],
          ['مع Perfekt', '[[Ich habe lange geschlafen.]]', '[[..., weil ich lange geschlafen]] {{habe}}.'],
          ['فعل منفصل', '[[Der Zug kommt um acht an.]]', '[[..., dass der Zug um acht]] {{ankommt}}.'],
          ['مع النفي', '[[Er kommt nicht.]]', '[[..., dass er nicht]] {{kommt}}.']
        ],
        search: false
      } },
      { note: 'مع Modalverb وPerfekt يكون الفعل المصرَّف ([[muss]]، [[habe]]، [[bin]]) هو **آخر كلمة**، ويأتي قبله المصدر أو اسم المفعول. والفعل المنفصل يعود ملتصقًا في آخر الجملة: [[an]] + [[kommt]] ← [[ankommt]].' },
      { h: 'الجملة الفرعية في البداية' },
      { p: 'إذا بدأنا بالجملة الفرعية فإنها تشغل **الموقع الأول كله**، فيأتي فعل الجملة الرئيسية بعد الفاصلة مباشرة. فيلتقي الفعلان: فعل، فاصلة، فعل.' },
      { table: {
        head: ['Position 1 (الجملة الفرعية)', 'Position 2 (الفعل)', 'الباقي'],
        rows: [
          ['[[Wenn es morgen regnet,]]', '{{bleiben}}', '[[wir zu Hause.]]'],
          ['[[Weil ich keine Zeit habe,]]', '{{kann}}', '[[ich nicht kommen.]]'],
          ['[[Dass du hier bist,]]', '{{freut}}', '[[mich sehr.]]']
        ],
        search: false
      } },
      { h: 'weil أم denn؟' },
      { table: {
        head: ['', '[[weil]]', '[[denn]]'],
        rows: [
          ['المعنى', 'لأن', 'لأن'],
          ['مكان الفعل', 'في الآخر', 'في الموقع الثاني'],
          ['مثال', '[[Ich esse, weil ich Hunger habe.]]', '[[Ich esse, denn ich habe Hunger.]]'],
          ['في بداية الجملة؟', 'نعم: [[Weil ich Hunger habe, esse ich.]]', 'لا، تأتي فقط في الجملة الثانية'],
          ['جوابًا لسؤال [[Warum?]]', 'نعم: [[Weil ich müde bin.]]', 'لا']
        ],
        search: false
      } },
      { ex: [
        ['Ich gehe früh ins Bett, weil ich morgen früh aufstehen muss.', 'أنام باكرًا لأنني يجب أن أستيقظ غدًا باكرًا.'],
        ['Er ist sauer, weil sein Freund nicht angerufen hat.', 'هو منزعج لأن صديقه لم يتصل.'],
        ['Wenn du Fragen hast, schreib mir eine Nachricht.', 'إذا كانت لديك أسئلة، اكتب لي رسالة.'],
        ['Wenn ich im Urlaub bin, lese ich viel.', 'عندما أكون في العطلة أقرأ كثيرًا.'],
        ['Ich weiß, dass der Kurs um neun Uhr anfängt.', 'أعرف أن الدورة تبدأ الساعة التاسعة.'],
        ['Es ist wichtig, dass du jeden Tag ein bisschen übst.', 'من المهم أن تتدرب قليلًا كل يوم.'],
        ['Weil das Wetter so schön ist, essen wir draußen.', 'لأن الطقس جميل جدًا نأكل في الخارج.'],
        ['Ich hoffe, dass wir uns bald wiedersehen.', 'آمل أن نلتقي مجددًا قريبًا.']
      ] },
      { warn: 'الخطأ الأشهر عند المتكلمين بالعربية: الإبقاء على ترتيب الجملة العادي بعد [[weil]]، مثل [[weil ich bin müde]]. قد تسمعه في الكلام اليومي، لكنه خطأ في الكتابة والامتحانات. الصواب: [[weil ich müde bin]].' },
      { warn: 'لا تخلط بين [[dass]] (أداة ربط بمعنى "أنّ"، بحرفي {{ss}}) و[[das]] (أداة تعريف أو اسم إشارة). [[Ich weiß, dass das Buch gut ist.]] = أعرف أنّ الكتاب جيد. وتذكّر الفاصلة قبل [[dass]] و[[weil]] و[[wenn]] دائمًا.' },
      { note: 'ملخص: [[weil]] (سبب)، [[wenn]] (شرط أو تكرار)، [[dass]] (أنّ). الفعل المصرَّف في آخر الجملة الفرعية، والفعل المنفصل يلتصق. إذا بدأت بالجملة الفرعية: فعل، فاصلة، فعل.' }
    ],
    ex: [
      { type: 'choice', q: 'Ich komme heute nicht, weil ___.', opts: ['ich bin krank', 'ich krank bin', 'bin ich krank'], a: 'ich krank bin', why: 'في الجملة الفرعية بعد [[weil]] يذهب الفعل المصرَّف [[bin]] إلى الآخر.' },
      { type: 'input', q: 'Ich glaube, dass er heute nicht ___. (kommen)', a: ['kommt'], why: 'بعد [[dass]] الفعل في الآخر، ومع [[er]]: [[kommt]].' },
      { type: 'choice', q: 'Wenn ich Zeit habe, ___.', opts: ['besuche ich dich', 'ich besuche dich', 'ich dich besuche'], a: 'besuche ich dich', why: 'الجملة الفرعية في Position 1، فيأتي فعل الجملة الرئيسية بعد الفاصلة مباشرة: فعل، فاصلة، فعل.' },
      { type: 'input', q: 'Sie lernt Deutsch, weil sie in Wien studieren ___. (wollen)', a: ['will'], why: 'مع Modalverb في الجملة الفرعية يأتي المصدر [[studieren]] ثم الفعل المصرَّف [[will]] في الآخر.' },
      { type: 'choice', q: 'Er ist müde, weil er schlecht ___ hat.', opts: ['geschlafen', 'schlafen', 'schläft'], a: 'geschlafen', why: 'Perfekt في الجملة الفرعية: اسم المفعول [[geschlafen]] ثم الفعل المساعد [[hat]] في الآخر.' },
      { type: 'input', q: 'Ich weiß, dass der Film um acht Uhr ___. (anfangen)', a: ['anfängt'], why: 'الفعل المنفصل يلتصق في آخر الجملة الفرعية: [[anfängt]].' },
      { type: 'choice', q: 'Ich hoffe, ___ das Wetter morgen schön ist.', opts: ['dass', 'das', 'wenn'], a: 'dass', why: 'بعد [[ich hoffe]] نحتاج أداة الربط [[dass]] (أنّ) بحرفي {{ss}}.' },
      { type: 'choice', q: 'Ich bleibe zu Hause, ___ es so stark regnet.', opts: ['weil', 'denn', 'deshalb'], a: 'weil', why: 'الفعل [[regnet]] في آخر الجملة، وهذا يعني جملة فرعية: [[weil]]. مع [[denn]] يكون الفعل في الموقع الثاني.' },
      { type: 'input', q: 'Wenn du Hunger ___, koch dir etwas. (haben)', a: ['hast'], why: 'بعد [[wenn]] الفعل في الآخر، ومع [[du]]: [[hast]].' },
      { type: 'choice', q: 'Weil der Bus nicht kommt, ___ zu Fuß.', opts: ['gehe ich', 'ich gehe'], a: 'gehe ich', why: 'بعد الجملة الفرعية والفاصلة يأتي فعل الجملة الرئيسية مباشرة: [[gehe ich]].' },
      { type: 'choice', q: 'Wir essen im Restaurant, ___ wir haben keine Lust zu kochen.', opts: ['denn', 'weil'], a: 'denn', why: 'الفعل [[haben]] في الموقع الثاني، فالأداة [[denn]]. مع [[weil]] كان يجب أن نقول [[weil wir keine Lust zu kochen haben]].' },
      { type: 'order', words: ['dass', 'es', 'du', 'ich', 'gut', 'kommst', 'finde'], a: ['Ich finde es gut, dass du kommst.'], ar: 'أجد من الجيد أنك ستأتي.' }
    ]
  }

);
