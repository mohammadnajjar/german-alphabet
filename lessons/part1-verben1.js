window.LESSONS = window.LESSONS || [];
window.LESSONS.push(

  // ===================== 1. Personalpronomen =====================
  {
    n: 1,
    id: 'personalpronomen',
    level: 'A1',
    group: 'Verben 1',
    de: 'Personalpronomen',
    ar: 'الضمائر الشخصية',
    blocks: [
      { p: 'الضمائر الشخصية هي الكلمات التي نستخدمها بدل الاسم، مثل [[ich]] (أنا) و[[du]] (أنتَ/أنتِ). في الألمانية يجب أن يكون للفعل دائمًا فاعل ظاهر، فلا نقول [[Komme morgen.]] بل [[Ich komme morgen.]]. لذلك الضمير أساس كل جملة تقريبًا.' },
      { h: 'جدول الضمائر الشخصية (حالة الرفع Nominativ)' },
      { table: { head: ['الشخص', 'Singular (مفرد)', 'المعنى', 'Plural (جمع)', 'المعنى'], rows: [
        ['1', '[[ich]]', 'أنا', '[[wir]]', 'نحن'],
        ['2', '[[du]]', 'أنتَ / أنتِ (غير رسمي)', '[[ihr]]', 'أنتم / أنتنّ (غير رسمي)'],
        ['3', '[[er]] / [[sie]] / [[es]]', 'هو / هي / هو لغير العاقل المحايد', '[[sie]]', 'هم / هنّ'],
        ['صيغة الاحترام', '[[Sie]]', 'حضرتك', '[[Sie]]', 'حضراتكم']
      ], search: false } },
      { note: 'الضمير [[ich]] يُكتب بحرف صغير إلا في بداية الجملة، بعكس الإنجليزية (I). أما ضمير الاحترام [[Sie]] فيُكتب دائمًا بحرف كبير، حتى في وسط الجملة.' },
      { h: 'du أم Sie؟ الرسمي وغير الرسمي' },
      { p: 'نستخدم [[du]] (ومع الجماعة [[ihr]]) مع العائلة والأصدقاء والأطفال وزملاء الدراسة، وغالبًا بين الشباب. ونستخدم [[Sie]] مع الغرباء والموظفين في الدوائر الرسمية والطبيب والمدير وكل شخص بالغ لا نعرفه جيدًا. ضمير [[Sie]] واحد للمفرد والجمع، ويأخذ تصريف الجمع [[sie]] نفسه.' },
      { ex: [
        ['Woher kommst du?', 'من أين أنتَ؟ (لصديق)'],
        ['Woher kommen Sie?', 'من أين حضرتك؟ (لشخص غريب)'],
        ['Kommt ihr heute Abend mit?', 'هل تأتون معنا هذا المساء؟ (لأصدقاء)'],
        ['Frau Klein, haben Sie einen Moment Zeit?', 'سيدة كلاين، هل لديك لحظة من وقتك؟']
      ] },
      { warn: 'انتبه: الكلمة [[sie]] لها ثلاثة معانٍ! [[sie]] (هي) + فعل مفرد: [[sie wohnt]]. [[sie]] (هم) + فعل جمع: [[sie wohnen]]. [[Sie]] (حضرتك) بحرف كبير + فعل جمع: [[Sie wohnen]]. انظر إلى نهاية الفعل وإلى الحرف الكبير لتعرف المعنى.' },
      { h: 'ضمائر الأشياء: er, sie, es حسب أداة التعريف' },
      { p: 'في العربية نقول عن الطاولة "هي" وعن الكتاب "هو" حسب جنس الكلمة العربي. في الألمانية الفكرة نفسها، لكن الجنس الألماني هو المهم وليس العربي: الاسم مع [[der]] يصبح [[er]]، ومع [[die]] يصبح [[sie]]، ومع [[das]] يصبح [[es]]، والجمع دائمًا [[sie]].' },
      { table: { head: ['الأداة', 'الضمير', 'مثال'], rows: [
        ['[[der]]', '[[er]]', '[[Der Tisch ist neu. Er ist sehr stabil.]]'],
        ['[[die]]', '[[sie]]', '[[Die Lampe ist kaputt. Sie funktioniert nicht.]]'],
        ['[[das]]', '[[es]]', '[[Das Handy ist teuer. Es kostet 800 Euro.]]'],
        ['[[die]] (جمع)', '[[sie]]', '[[Die Schuhe sind bequem. Sie passen gut.]]']
      ], search: false } },
      { warn: 'خطأ شائع: يترجم كثير من المتعلمين العرب الجنس من العربية. "الشمس" مؤنثة في العربية وأيضًا [[die Sonne]] في الألمانية، لكن "القمر" [[der Mond]] و"الكتاب" [[das Buch]] و"الطاولة" [[der Tisch]] (مذكر!). لذلك احفظ كل اسم مع أداته، ثم اختر الضمير من الأداة: [[Der Tisch? Er ist groß.]]' },
      { ex: [
        ['Wo ist der Schlüssel? Er liegt auf dem Tisch.', 'أين المفتاح؟ إنه موجود على الطاولة.'],
        ['Die Wohnung ist klein, aber sie ist hell.', 'الشقة صغيرة، لكنها مضيئة.'],
        ['Das Kind ist müde. Es schläft schon.', 'الطفل متعب. إنه نائم بالفعل.'],
        ['Die Kinder spielen im Garten. Sie sind laut.', 'الأطفال يلعبون في الحديقة. إنهم صاخبون.']
      ] },
      { note: 'ملخص: [[ich, du, er, sie, es, wir, ihr, sie, Sie]]. [[du]]/[[ihr]] للمقربين، [[Sie]] للرسمي. للأشياء: [[der]] ← [[er]]، [[die]] ← [[sie]]، [[das]] ← [[es]]، الجمع ← [[sie]].' }
    ],
    ex: [
      { type: 'choice', q: 'Herr Bauer, wohnen ___ in Köln?', opts: ['du', 'Sie', 'ihr'], a: 'Sie', why: 'نخاطب [[Herr Bauer]] بشكل رسمي، لذلك نستخدم [[Sie]] بحرف كبير.' },
      { type: 'choice', q: 'Der Kaffee ist heiß. ___ ist frisch.', opts: ['Er', 'Sie', 'Es'], a: 'Er', why: '[[der Kaffee]] مذكر، فالضمير [[er]].' },
      { type: 'choice', q: 'Die Tasche ist schön. ___ ist aus Leder.', opts: ['Er', 'Sie', 'Es'], a: 'Sie', why: '[[die Tasche]] مؤنثة، فالضمير [[sie]].' },
      { type: 'choice', q: 'Das Auto ist alt, aber ___ fährt noch gut.', opts: ['er', 'sie', 'es'], a: 'es', why: '[[das Auto]] محايد، فالضمير [[es]].' },
      { type: 'input', q: 'Lena und ich lernen Deutsch. ___ lernen jeden Tag. (wir/ihr)', a: ['wir', 'Wir'], why: '[[Lena und ich]] = نحن، أي [[wir]].' },
      { type: 'input', q: 'Tim und Ali, ___ seid ja schon da! (ihr/sie)', a: ['ihr'], why: 'نخاطب شخصين نعرفهما مباشرة، فنستخدم [[ihr]] مع [[seid]].' },
      { type: 'choice', q: 'Die Äpfel sind süß. ___ kommen aus Spanien.', opts: ['Er', 'Es', 'Sie'], a: 'Sie', why: 'الجمع دائمًا يصبح [[sie]] مهما كان جنس المفرد.' },
      { type: 'choice', q: 'Mama, hast ___ meine Jacke gesehen?', opts: ['du', 'Sie', 'ihr'], a: 'du', why: 'مع أفراد العائلة نستخدم [[du]].' },
      { type: 'input', q: 'Wo ist das Buch? ___ liegt im Regal. (Pronomen)', a: ['Es', 'es'], why: '[[das Buch]] محايد، فالضمير [[es]].' },
      { type: 'order', words: ['kommen', 'woher', 'Sie'], a: ['Woher kommen Sie?'], ar: 'من أين حضرتك؟' }
    ]
  },

  // ===================== 2. Konjugation Präsens =====================
  {
    n: 2,
    id: 'konjugation-praesens',
    level: 'A1',
    group: 'Verben 1',
    de: 'Konjugation im Präsens',
    ar: 'تصريف الأفعال في المضارع',
    blocks: [
      { p: 'الفعل في القاموس يأتي بصيغة المصدر (Infinitiv) وينتهي غالبًا بـ {{-en}}، مثل [[wohnen]] و[[lernen]]. لكي نصرّف الفعل نحذف {{-en}} فيبقى الجذع (Stamm)، ثم نضيف نهاية حسب الفاعل. الفكرة تشبه العربية: "أدرسُ، تدرسُ، يدرسُ"، لكن في الألمانية التغيير يكون في آخر الفعل فقط.' },
      { h: 'القاعدة الأساسية: الجذع + النهاية' },
      { table: { head: ['', '[[wohnen]] (يسكن)', '[[lernen]] (يتعلم)', '[[spielen]] (يلعب)', 'النهاية'], rows: [
        ['[[ich]]', 'wohn{{-e}}', 'lern{{-e}}', 'spiel{{-e}}', '{{-e}}'],
        ['[[du]]', 'wohn{{-st}}', 'lern{{-st}}', 'spiel{{-st}}', '{{-st}}'],
        ['[[er/sie/es]]', 'wohn{{-t}}', 'lern{{-t}}', 'spiel{{-t}}', '{{-t}}'],
        ['[[wir]]', 'wohn{{-en}}', 'lern{{-en}}', 'spiel{{-en}}', '{{-en}}'],
        ['[[ihr]]', 'wohn{{-t}}', 'lern{{-t}}', 'spiel{{-t}}', '{{-t}}'],
        ['[[sie/Sie]]', 'wohn{{-en}}', 'lern{{-en}}', 'spiel{{-en}}', '{{-en}}']
      ], search: false } },
      { note: 'لاحظ: صيغة [[wir]] و[[sie/Sie]] هي نفس المصدر دائمًا تقريبًا. وصيغة [[er/sie/es]] و[[ihr]] متشابهة في الأفعال المنتظمة ([[er lernt]] / [[ihr lernt]]).' },
      { ex: [
        ['Ich wohne seit zwei Jahren in Hamburg.', 'أسكن في هامبورغ منذ سنتين.'],
        ['Du kochst wirklich lecker.', 'أنت تطبخ بشكل لذيذ حقًا.'],
        ['Mein Bruder studiert Informatik.', 'أخي يدرس المعلوماتية.'],
        ['Wir hören gern arabische Musik.', 'نحب الاستماع إلى الموسيقى العربية.'],
        ['Was macht ihr am Wochenende?', 'ماذا تفعلون في عطلة نهاية الأسبوع؟']
      ] },
      { h: 'الحالات الخاصة' },
      { p: '**1) الجذع ينتهي بـ [[-t]] أو [[-d]]** (وبعض الجذوع مثل [[-chn]], [[-ffn]], [[-gn]]): نضيف [[e]] قبل النهاية مع [[du]] و[[er/sie/es]] و[[ihr]] حتى نستطيع لفظها. مثال: [[arbeiten]] ← [[du arbeitest]]، [[finden]] ← [[er findet]]، [[öffnen]] ← [[sie öffnet]].' },
      { p: '**2) الجذع ينتهي بـ [[-s]] أو [[-ß]] أو [[-z]] أو [[-x]]**: مع [[du]] نضيف [[-t]] فقط وليس [[-st]]، لأن صوت s موجود أصلًا. مثال: [[heißen]] ← [[du heißt]]، [[tanzen]] ← [[du tanzt]]، [[reisen]] ← [[du reist]]، [[mixen]] ← [[du mixt]].' },
      { p: '**3) الأفعال المنتهية بـ [[-eln]] و[[-ern]]**: النهاية مع [[wir]] و[[sie/Sie]] هي [[-n]] فقط. ومع [[ich]] في أفعال [[-eln]] تسقط [[e]] غالبًا: [[sammeln]] ← [[ich sammle]]. أما [[ändern]] فتصبح [[ich ändere]].' },
      { table: { head: ['', '[[arbeiten]]', '[[heißen]]', '[[sammeln]]', '[[wandern]]'], rows: [
        ['[[ich]]', 'arbeit{{-e}}', 'heiß{{-e}}', 'samml{{-e}}', 'wander{{-e}}'],
        ['[[du]]', 'arbeit{{-est}}', 'heiß{{-t}}', 'sammel{{-st}}', 'wander{{-st}}'],
        ['[[er/sie/es]]', 'arbeit{{-et}}', 'heiß{{-t}}', 'sammel{{-t}}', 'wander{{-t}}'],
        ['[[wir]]', 'arbeit{{-en}}', 'heiß{{-en}}', 'sammel{{-n}}', 'wander{{-n}}'],
        ['[[ihr]]', 'arbeit{{-et}}', 'heiß{{-t}}', 'sammel{{-t}}', 'wander{{-t}}'],
        ['[[sie/Sie]]', 'arbeit{{-en}}', 'heiß{{-en}}', 'sammel{{-n}}', 'wander{{-n}}']
      ], search: false } },
      { ex: [
        ['Du arbeitest heute bis acht Uhr.', 'أنت تعمل اليوم حتى الساعة الثامنة.'],
        ['Er findet seinen Schlüssel nicht.', 'لا يجد مفتاحه.'],
        ['Wie heißt du?', 'ما اسمك؟'],
        ['Tanzt du gern?', 'هل تحب الرقص؟'],
        ['Am Sonntag wandern wir im Harz.', 'يوم الأحد نتنزه سيرًا في جبال هارتس.'],
        ['Ich sammle alte Briefmarken.', 'أجمع الطوابع القديمة.']
      ] },
      { warn: 'خطأ شائع: كتابة [[du heißst]] أو [[du tanzst]]. الصحيح [[du heißt]] و[[du tanzt]]. وخطأ آخر: نسيان [[e]] في [[du arbeitst]]، والصحيح [[du arbeitest]].' },
      { warn: 'انتبه: في العربية يمكن حذف الضمير لأن الفعل يدل عليه ("أسكنُ في برلين"). في الألمانية لا يجوز: يجب أن تقول [[Ich wohne in Berlin.]] وليس [[Wohne in Berlin.]]' },
      { note: 'ملخص: الجذع + [[-e, -st, -t, -en, -t, -en]]. جذع بـ [[t/d]]: أضف [[e]] ([[du arbeitest]]). جذع بـ [[s/ß/z/x]]: مع [[du]] فقط [[-t]] ([[du heißt]]). أفعال [[-eln/-ern]]: [[wir sammeln]], [[wir wandern]].' }
    ],
    ex: [
      { type: 'choice', q: 'Ich ___ in einem kleinen Dorf.', opts: ['wohne', 'wohnst', 'wohnt'], a: 'wohne', why: 'مع [[ich]] النهاية [[-e]].' },
      { type: 'input', q: 'Was ___ du heute Abend? (machen)', a: ['machst'], why: 'مع [[du]] النهاية [[-st]]: [[mach]] + [[st]].' },
      { type: 'input', q: 'Er ___ jeden Tag acht Stunden. (arbeiten)', a: ['arbeitet'], why: 'الجذع [[arbeit]] ينتهي بـ [[t]]، فنضيف [[e]]: [[arbeitet]].' },
      { type: 'choice', q: 'Wie ___ du mit Nachnamen?', opts: ['heißst', 'heißt', 'heißest'], a: 'heißt', why: 'الجذع ينتهي بـ [[ß]]، فمع [[du]] نضيف [[-t]] فقط.' },
      { type: 'input', q: 'Ihr ___ sehr schnell. (reden)', a: ['redet'], why: 'الجذع [[red]] ينتهي بـ [[d]]، فمع [[ihr]] نضيف [[-et]].' },
      { type: 'choice', q: 'Wir ___ gern in den Bergen.', opts: ['wanderen', 'wandern', 'wandert'], a: 'wandern', why: 'أفعال [[-ern]] تأخذ [[-n]] فقط مع [[wir]]: [[wandern]].' },
      { type: 'input', q: 'Ich ___ Postkarten aus aller Welt. (sammeln)', a: ['sammle'], why: 'مع [[ich]] في أفعال [[-eln]] تسقط [[e]]: [[ich sammle]].' },
      { type: 'choice', q: 'Du ___ sehr gut!', opts: ['tanzst', 'tanzt', 'tanzest'], a: 'tanzt', why: 'الجذع [[tanz]] ينتهي بـ [[z]]، فمع [[du]]: [[tanzt]].' },
      { type: 'input', q: 'Meine Eltern ___ jetzt in Berlin. (leben)', a: ['leben'], why: '[[meine Eltern]] = [[sie]] جمع، والنهاية [[-en]].' },
      { type: 'order', words: ['Deutsch', 'lernst', 'du', 'seit', 'wann'], a: ['Seit wann lernst du Deutsch?'], ar: 'منذ متى تتعلم الألمانية؟' },
      { type: 'input', q: 'Wann ___ der Supermarkt? (öffnen)', a: ['öffnet'], why: 'الجذع [[öffn]] صعب اللفظ، فنضيف [[e]]: [[öffnet]].' }
    ]
  },

  // ===================== 3. sein, haben, besondere Verben =====================
  {
    n: 3,
    id: 'sein-haben-besondere-verben',
    level: 'A1',
    group: 'Verben 1',
    de: 'sein, haben und besondere Verben',
    ar: 'الفعلان sein وhaben وأفعال خاصة',
    blocks: [
      { p: 'بعض الأفعال الأكثر استعمالًا في الألمانية لا تتبع القاعدة المنتظمة، لذلك يجب حفظها كما هي. أهمها [[sein]] (يكون) و[[haben]] (يملك/عنده). في العربية نقول "أنا طالب" بلا فعل، أما في الألمانية فلا بد من الفعل: [[Ich bin Student.]]' },
      { h: 'sein و haben' },
      { table: { head: ['', '[[sein]] (يكون)', '[[haben]] (عنده)'], rows: [
        ['[[ich]]', '[[bin]]', '[[habe]]'],
        ['[[du]]', '[[bist]]', '[[hast]]'],
        ['[[er/sie/es]]', '[[ist]]', '[[hat]]'],
        ['[[wir]]', '[[sind]]', '[[haben]]'],
        ['[[ihr]]', '[[seid]]', '[[habt]]'],
        ['[[sie/Sie]]', '[[sind]]', '[[haben]]']
      ], search: false } },
      { ex: [
        ['Ich bin Krankenpflegerin von Beruf.', 'أنا ممرضة بالمهنة.'],
        ['Bist du schon fertig?', 'هل انتهيت بالفعل؟'],
        ['Wir sind seit März in Deutschland.', 'نحن في ألمانيا منذ آذار.'],
        ['Hast du morgen Zeit?', 'هل لديك وقت غدًا؟'],
        ['Meine Schwester hat zwei Kinder.', 'لدى أختي طفلان.'],
        ['Habt ihr Hunger?', 'هل أنتم جائعون؟']
      ] },
      { warn: 'خطأ شائع عند العرب: حذف [[sein]] كما في العربية. لا تقل [[Ich müde.]] بل [[Ich bin müde.]]. ولاحظ أن الألمانية تستخدم [[haben]] في تعابير تستخدم فيها العربية صفة: [[Ich habe Hunger.]] (أنا جائع)، [[Ich habe Durst.]] (أنا عطشان)، [[Ich habe Angst.]] (أنا خائف).' },
      { warn: 'انتبه للفرق بين [[seid]] (أنتم تكونون، من [[sein]]) و[[seit]] (منذ). اللفظ متشابه لكن المعنى والكتابة مختلفان: [[Seit wann seid ihr hier?]]' },
      { h: 'möchten, mögen, wissen, tun' },
      { p: 'الفعل [[möchten]] (أودّ) مؤدب جدًا ونستخدمه للطلب في المقهى والمتجر. [[mögen]] (يحب) نستخدمه غالبًا مع الأسماء: [[Ich mag Tee.]]. [[wissen]] (يعرف معلومة) يتغير جذعه في المفرد. [[tun]] (يفعل) مصدره ينتهي بـ [[-n]] فقط.' },
      { table: { head: ['', '[[möchten]]', '[[mögen]]', '[[wissen]]', '[[tun]]'], rows: [
        ['[[ich]]', 'möcht{{-e}}', 'm{{a}}g', 'w{{ei}}ß', 'tu{{-e}}'],
        ['[[du]]', 'möcht{{-est}}', 'm{{a}}g{{-st}}', 'w{{ei}}ß{{-t}}', 'tu{{-st}}'],
        ['[[er/sie/es]]', 'möcht{{-e}}', 'm{{a}}g', 'w{{ei}}ß', 'tu{{-t}}'],
        ['[[wir]]', 'möcht{{-en}}', 'mög{{-en}}', 'wiss{{-en}}', 'tu{{-n}}'],
        ['[[ihr]]', 'möcht{{-et}}', 'mög{{-t}}', 'wiss{{-t}}', 'tu{{-t}}'],
        ['[[sie/Sie]]', 'möcht{{-en}}', 'mög{{-en}}', 'wiss{{-en}}', 'tu{{-n}}']
      ], search: false } },
      { note: 'في [[möchten]] و[[mögen]] و[[wissen]] صيغة [[ich]] وصيغة [[er/sie/es]] متطابقتان: [[ich möchte]] / [[er möchte]]، [[ich mag]] / [[sie mag]]، [[ich weiß]] / [[er weiß]]. لا نضيف [[-t]] مع [[er]]!' },
      { ex: [
        ['Ich möchte einen Kaffee mit Milch, bitte.', 'أودّ قهوة بالحليب من فضلك.'],
        ['Möchtest du noch ein Stück Kuchen?', 'هل تودّ قطعة أخرى من الكعك؟'],
        ['Mein Vater mag keinen Fisch.', 'أبي لا يحب السمك.'],
        ['Weißt du, wo der Bahnhof ist?', 'هل تعرف أين محطة القطار؟'],
        ['Das weiß ich leider nicht.', 'للأسف لا أعرف ذلك.'],
        ['Mein Rücken tut weh.', 'ظهري يؤلمني.']
      ] },
      { warn: 'خطأ شائع: [[er weißt]] أو [[sie möchtet]] أو [[er magt]]. الصحيح: [[er weiß]]، [[sie möchte]]، [[er mag]].' },
      { note: 'ملخص: [[bin, bist, ist, sind, seid, sind]] / [[habe, hast, hat, haben, habt, haben]]. [[möchten]], [[mögen]], [[wissen]]: صيغة [[ich]] = صيغة [[er]]. [[tun]]: [[wir tun]], [[sie tun]].' }
    ],
    ex: [
      { type: 'choice', q: 'Wir ___ heute sehr müde.', opts: ['sind', 'seid', 'ist'], a: 'sind', why: 'مع [[wir]] نستخدم [[sind]].' },
      { type: 'choice', q: '___ ihr aus Syrien?', opts: ['Seit', 'Seid', 'Sind'], a: 'Seid', why: 'مع [[ihr]] صيغة [[sein]] هي [[seid]] بحرف d. أما [[seit]] فمعناها منذ.' },
      { type: 'input', q: 'Mein Nachbar ___ einen großen Hund. (haben)', a: ['hat'], why: 'مع [[er]] صيغة [[haben]] شاذة: [[hat]].' },
      { type: 'input', q: '___ du Durst? (haben)', a: ['Hast', 'hast'], why: 'مع [[du]]: [[hast]]. وفي الألمانية "العطش" يكون مع [[haben]].' },
      { type: 'choice', q: 'Er ___ nicht, wie spät es ist.', opts: ['weißt', 'weiß', 'wisst'], a: 'weiß', why: 'صيغة [[er]] من [[wissen]] مثل [[ich]]: [[weiß]] بلا نهاية.' },
      { type: 'choice', q: 'Was ___ Sie trinken?', opts: ['möchten', 'möchte', 'möchtet'], a: 'möchten', why: 'مع [[Sie]] النهاية [[-en]]: [[möchten]].' },
      { type: 'input', q: 'Meine Tochter ___ Schokolade sehr. (mögen)', a: ['mag'], why: 'صيغة [[er/sie]] من [[mögen]] هي [[mag]] بلا نهاية.' },
      { type: 'input', q: 'Das ___ mir leid. (tun)', a: ['tut'], why: 'الفاعل [[das]] = شخص ثالث مفرد: [[tut]].' },
      { type: 'choice', q: 'Ich ___ krank und bleibe zu Hause.', opts: ['habe', 'bin', 'ist'], a: 'bin', why: 'مع الصفة [[krank]] نستخدم [[sein]]: [[ich bin]].' },
      { type: 'order', words: ['ihr', 'Zeit', 'habt', 'morgen'], a: ['Habt ihr morgen Zeit?', 'Ihr habt morgen Zeit.', 'Morgen habt ihr Zeit.'], ar: 'هل لديكم وقت غدًا؟' },
      { type: 'input', q: '___ ihr, wann der Kurs beginnt? (wissen)', a: ['Wisst', 'wisst'], why: 'مع [[ihr]] نعود إلى جذع [[wiss]]: [[wisst]].' }
    ]
  },

  // ===================== 4. Vokalwechsel =====================
  {
    n: 4,
    id: 'verben-vokalwechsel',
    level: 'A1',
    group: 'Verben 1',
    de: 'Verben mit Vokalwechsel',
    ar: 'الأفعال التي يتغير فيها حرف العلة',
    blocks: [
      { p: 'في بعض الأفعال الشائعة يتغير حرف العلة (Vokal) في الجذع، لكن **فقط** مع [[du]] و[[er/sie/es]]. أما باقي الأشخاص ([[ich]], [[wir]], [[ihr]], [[sie/Sie]]) فيبقى الجذع كما في المصدر. النهايات نفسها لا تتغير.' },
      { h: 'أنواع التغيير' },
      { table: { head: ['التغيير', 'المصدر', '[[ich]]', '[[du]]', '[[er/sie/es]]'], rows: [
        ['e ← {{i}}', '[[essen]]', 'esse', '{{i}}sst', '{{i}}sst'],
        ['e ← {{i}}', '[[sprechen]]', 'spreche', 'spr{{i}}chst', 'spr{{i}}cht'],
        ['e ← {{i}}', '[[geben]]', 'gebe', 'g{{i}}bst', 'g{{i}}bt'],
        ['e ← {{i}}', '[[helfen]]', 'helfe', 'h{{i}}lfst', 'h{{i}}lft'],
        ['e ← {{i}}', '[[nehmen]]', 'nehme', 'n{{imm}}st', 'n{{imm}}t'],
        ['e ← {{ie}}', '[[lesen]]', 'lese', 'l{{ie}}st', 'l{{ie}}st'],
        ['e ← {{ie}}', '[[sehen]]', 'sehe', 's{{ie}}hst', 's{{ie}}ht'],
        ['a ← {{ä}}', '[[fahren]]', 'fahre', 'f{{ä}}hrst', 'f{{ä}}hrt'],
        ['a ← {{ä}}', '[[schlafen]]', 'schlafe', 'schl{{ä}}fst', 'schl{{ä}}ft'],
        ['a ← {{ä}}', '[[tragen]]', 'trage', 'tr{{ä}}gst', 'tr{{ä}}gt'],
        ['a ← {{ä}}', '[[waschen]]', 'wasche', 'w{{ä}}schst', 'w{{ä}}scht'],
        ['au ← {{äu}}', '[[laufen]]', 'laufe', 'l{{äu}}fst', 'l{{äu}}ft']
      ], search: true } },
      { note: 'أفعال أخرى مهمة: [[treffen]] ← [[du triffst]]، [[vergessen]] ← [[er vergisst]]، [[werfen]] ← [[er wirft]]، [[empfehlen]] ← [[sie empfiehlt]]، [[halten]] ← [[er hält]]، [[fallen]] ← [[es fällt]]، [[einladen]] ← [[er lädt ein]]. الفعل [[nehmen]] شاذ قليلًا: يتغير فيه الحرف الساكن أيضًا: [[du nimmst]].' },
      { h: 'مثال كامل: sprechen و fahren' },
      { table: { head: ['', '[[sprechen]]', '[[fahren]]'], rows: [
        ['[[ich]]', 'spreche', 'fahre'],
        ['[[du]]', 'spr{{i}}chst', 'f{{ä}}hrst'],
        ['[[er/sie/es]]', 'spr{{i}}cht', 'f{{ä}}hrt'],
        ['[[wir]]', 'sprechen', 'fahren'],
        ['[[ihr]]', 'sprecht', 'fahrt'],
        ['[[sie/Sie]]', 'sprechen', 'fahren']
      ], search: false } },
      { ex: [
        ['Mein Sohn isst nur Nudeln.', 'ابني يأكل المعكرونة فقط.'],
        ['Sprichst du auch Englisch?', 'هل تتكلم الإنجليزية أيضًا؟'],
        ['Sie liest jeden Abend ein Buch.', 'هي تقرأ كتابًا كل مساء.'],
        ['Siehst du das Schild dort?', 'هل ترى اللافتة هناك؟'],
        ['Er fährt mit dem Fahrrad zur Arbeit.', 'هو يذهب إلى العمل بالدراجة.'],
        ['Das Baby schläft schon.', 'الرضيع نائم بالفعل.'],
        ['Nimmst du den Bus oder die U-Bahn?', 'هل تأخذ الحافلة أم المترو؟'],
        ['Ihr fahrt morgen nach München, oder?', 'أنتم تسافرون غدًا إلى ميونخ، أليس كذلك؟']
      ] },
      { warn: 'خطأ شائع: تغيير حرف العلة مع [[ihr]] أيضًا: [[ihr fährt]] أو [[ihr spricht]]... الصحيح [[ihr fahrt]] و[[ihr sprecht]] بلا تغيير. التغيير مع [[du]] و[[er/sie/es]] فقط!' },
      { warn: 'انتبه: مع [[essen]] صيغة [[du]] و[[er]] متطابقتان: [[du isst]] و[[er isst]] (جذع ينتهي بـ [[s]]). وكذلك [[lesen]]: [[du liest]]، [[er liest]].' },
      { note: 'ملخص: e ← i / ie و a ← ä و au ← äu، مع [[du]] و[[er/sie/es]] فقط. احفظ هذه الأفعال كمجموعة: [[ich fahre, du fährst, er fährt]].' }
    ],
    ex: [
      { type: 'choice', q: 'Du ___ sehr gut Deutsch.', opts: ['sprechst', 'sprichst', 'spricht'], a: 'sprichst', why: 'مع [[du]] يتغير e إلى i، والنهاية [[-st]]: [[sprichst]].' },
      { type: 'input', q: 'Er ___ jeden Morgen eine Zeitung. (lesen)', a: ['liest'], why: '[[lesen]]: e ← ie مع [[er]]: [[liest]].' },
      { type: 'input', q: 'Wir ___ am Samstag nach Leipzig. (fahren)', a: ['fahren'], why: 'مع [[wir]] لا يتغير حرف العلة: [[fahren]].' },
      { type: 'choice', q: 'Was ___ du zum Frühstück?', opts: ['esst', 'isst', 'issen'], a: 'isst', why: '[[essen]] مع [[du]]: [[isst]].' },
      { type: 'input', q: 'Das Kind ___ bis neun Uhr. (schlafen)', a: ['schläft'], why: '[[schlafen]]: a ← ä مع [[es]]: [[schläft]].' },
      { type: 'choice', q: 'Ihr ___ heute sehr schicke Kleidung.', opts: ['tragt', 'trägt', 'tragst'], a: 'tragt', why: 'مع [[ihr]] لا يتغير حرف العلة: [[tragt]]. هنا المعنى: تلبسون.' },
      { type: 'input', q: '___ du mir bitte? (helfen)', a: ['Hilfst', 'hilfst'], why: '[[helfen]]: e ← i مع [[du]]: [[hilfst]].' },
      { type: 'input', q: 'Meine Oma ___ jeden Tag im Park. (laufen)', a: ['läuft'], why: '[[laufen]]: au ← äu مع [[sie]] مفرد: [[läuft]].' },
      { type: 'choice', q: 'Er ___ das Taxi zum Flughafen.', opts: ['nehmt', 'nimmt', 'niemt'], a: 'nimmt', why: '[[nehmen]] شاذ: [[er nimmt]] بحرفي m.' },
      { type: 'order', words: ['du', 'Auto', 'wäschst', 'dein', 'heute'], a: ['Wäschst du heute dein Auto?', 'Du wäschst heute dein Auto.', 'Heute wäschst du dein Auto.', 'Dein Auto wäschst du heute.'], ar: 'هل تغسل سيارتك اليوم؟' },
      { type: 'input', q: 'Siehst du den Mann dort? - Nein, ich ___ ihn nicht. (sehen)', a: ['sehe'], why: 'مع [[ich]] لا يتغير حرف العلة: [[ich sehe]].' }
    ]
  },

  // ===================== 5. Modalverben Konjugation =====================
  {
    n: 5,
    id: 'modalverben-konjugation',
    level: 'A1',
    group: 'Verben 1',
    de: 'Modalverben: Konjugation und Position im Satz',
    ar: 'الأفعال الناقصة: التصريف ومكانها في الجملة',
    blocks: [
      { p: 'الأفعال الناقصة (Modalverben) تعبّر عن القدرة أو الرغبة أو الواجب أو الإذن، مثل "أستطيع" و"يجب" و"أريد". وهي تحتاج دائمًا تقريبًا إلى فعل ثانٍ بصيغة المصدر. أهمها: [[können]], [[müssen]], [[wollen]], [[dürfen]], [[sollen]], [[möchten]].' },
      { h: 'جدول التصريف' },
      { table: { head: ['', '[[können]]', '[[müssen]]', '[[wollen]]', '[[dürfen]]', '[[sollen]]', '[[möchten]]'], rows: [
        ['[[ich]]', 'k{{a}}nn', 'm{{u}}ss', 'w{{i}}ll', 'd{{a}}rf', 'soll', 'möchte'],
        ['[[du]]', 'k{{a}}nn{{-st}}', 'm{{u}}ss{{-t}}', 'w{{i}}ll{{-st}}', 'd{{a}}rf{{-st}}', 'soll{{-st}}', 'möcht{{-est}}'],
        ['[[er/sie/es]]', 'k{{a}}nn', 'm{{u}}ss', 'w{{i}}ll', 'd{{a}}rf', 'soll', 'möchte'],
        ['[[wir]]', 'können', 'müssen', 'wollen', 'dürfen', 'sollen', 'möchten'],
        ['[[ihr]]', 'könnt', 'müsst', 'wollt', 'dürft', 'sollt', 'möchtet'],
        ['[[sie/Sie]]', 'können', 'müssen', 'wollen', 'dürfen', 'sollen', 'möchten']
      ], search: false } },
      { note: 'قاعدتان ذهبيتان: (1) صيغة [[ich]] وصيغة [[er/sie/es]] متطابقتان وبلا نهاية: [[ich kann]] / [[er kann]]. (2) في المفرد يتغير حرف العلة غالبًا ([[können]] ← [[kann]]، [[müssen]] ← [[muss]]، [[wollen]] ← [[will]]، [[dürfen]] ← [[darf]])، أما الجمع فيعود إلى المصدر. [[sollen]] لا يتغير.' },
      { h: 'مكان الفعلين: القوس (Satzklammer)' },
      { p: 'الفعل الناقص المصرَّف يأتي في **الموقع الثاني** في الجملة الخبرية، والفعل الثاني يأتي **بصيغة المصدر في آخر الجملة**. يشبه ذلك قوسًا يحيط بباقي الجملة. وفي سؤال نعم/لا يأتي الفعل الناقص في البداية والمصدر في النهاية أيضًا.' },
      { table: { head: ['الموقع 1', 'الموقع 2 (فعل ناقص)', 'الوسط', 'النهاية (مصدر)'], rows: [
        ['[[Ich]]', '[[kann]]', '[[sehr gut]]', '[[schwimmen]]'],
        ['[[Heute]]', '[[muss]]', '[[ich lange]]', '[[arbeiten]]'],
        ['[[Wir]]', '[[wollen]]', '[[im Sommer nach Italien]]', '[[fahren]]'],
        ['[[Was]]', '[[möchtest]]', '[[du]]', '[[essen]]'],
        ['', '[[Darf]]', '[[ich hier]]', '[[parken]]']
      ], search: false } },
      { ex: [
        ['Ich kann leider nicht kommen.', 'للأسف لا أستطيع المجيء.'],
        ['Am Montag muss mein Mann früh aufstehen.', 'يوم الاثنين يجب أن يستيقظ زوجي باكرًا.'],
        ['Willst du mit uns ins Kino gehen?', 'هل تريد أن تذهب معنا إلى السينما؟'],
        ['Hier darf man nicht rauchen.', 'هنا لا يُسمح بالتدخين.'],
        ['Ihr sollt die Hausaufgaben bis Freitag machen.', 'عليكم أن تنجزوا الواجبات حتى يوم الجمعة.'],
        ['Wir möchten ein Zimmer für zwei Nächte reservieren.', 'نودّ حجز غرفة لليلتين.'],
        ['Könnt ihr mir am Samstag beim Umzug helfen?', 'هل تستطيعون مساعدتي يوم السبت في الانتقال؟']
      ] },
      { warn: 'خطأ شائع عند العرب: وضع الفعلين متجاورين كما في العربية ("أستطيع أن أسبح جيدًا"): [[Ich kann schwimmen sehr gut.]] خطأ! الصحيح: [[Ich kann sehr gut schwimmen.]] المصدر دائمًا في آخر الجملة.' },
      { warn: 'خطأ شائع آخر: تصريف الفعل الثاني أيضًا: [[Ich kann schwimme.]] خطأ. الفعل الثاني يبقى مصدرًا: [[Ich kann schwimmen.]] ولا نضيف [[zu]]: [[Ich muss zu arbeiten.]] خطأ.' },
      { note: 'ملخص: [[ich kann, du kannst, er kann]]، لا نهاية مع [[ich]] و[[er]]. الفعل الناقص في الموقع 2، المصدر في النهاية.' }
    ],
    ex: [
      { type: 'choice', q: 'Er ___ heute nicht arbeiten, er ist krank.', opts: ['kann', 'kannt', 'könnt'], a: 'kann', why: 'مع [[er]] لا نهاية للفعل الناقص: [[kann]].' },
      { type: 'input', q: 'Du ___ jetzt ins Bett gehen. (müssen)', a: ['musst'], why: 'مع [[du]]: [[muss]] + [[t]] = [[musst]] (الجذع ينتهي بـ ss).' },
      { type: 'choice', q: '___ ihr heute Abend Pizza essen?', opts: ['Wollt', 'Will', 'Willst'], a: 'Wollt', why: 'مع [[ihr]]: [[wollt]]، والجمع لا يتغير فيه حرف العلة.' },
      { type: 'input', q: 'Ich ___ dich etwas fragen. (wollen)', a: ['will'], why: 'مع [[ich]]: [[will]] بلا نهاية.' },
      { type: 'choice', q: 'Ich ___ morgen um 7 Uhr am Bahnhof sein.', opts: ['soll', 'sollst', 'sollt'], a: 'soll', why: 'مع [[ich]] لا نهاية: [[soll]].' },
      { type: 'input', q: '___ ich das Fenster öffnen? (dürfen)', a: ['Darf', 'darf'], why: 'مع [[ich]]: [[darf]]، وفي سؤال نعم/لا يأتي الفعل الناقص أولًا.' },
      { type: 'order', words: ['kann', 'gut', 'ich', 'kochen', 'sehr'], a: ['Ich kann sehr gut kochen.', 'Sehr gut kann ich kochen.'], ar: 'أستطيع الطبخ جيدًا جدًا.' },
      { type: 'order', words: ['morgen', 'wir', 'müssen', 'früh', 'aufstehen'], a: ['Morgen müssen wir früh aufstehen.', 'Wir müssen morgen früh aufstehen.'], ar: 'غدًا يجب أن نستيقظ باكرًا.' },
      { type: 'choice', q: 'Meine Kinder ___ noch nicht schwimmen.', opts: ['kann', 'können', 'könnt'], a: 'können', why: '[[meine Kinder]] = [[sie]] جمع: [[können]].' },
      { type: 'order', words: ['trinken', 'einen', 'ich', 'Tee', 'möchte'], a: ['Ich möchte einen Tee trinken.', 'Einen Tee möchte ich trinken.'], ar: 'أودّ أن أشرب شايًا.', why: 'المصدر [[trinken]] يأتي في آخر الجملة ولا يُصرَّف.' },
      { type: 'input', q: 'Was ___ du später werden? (wollen)', a: ['willst'], why: 'مع [[du]]: [[willst]].' }
    ]
  },

  // ===================== 6. Modalverben Gebrauch 1 =====================
  {
    n: 6,
    id: 'modalverben-gebrauch-1',
    level: 'A1',
    group: 'Verben 1',
    de: 'Modalverben Gebrauch 1: können, wollen, möchten',
    ar: 'استعمال الأفعال الناقصة 1: können وwollen وmöchten',
    blocks: [
      { p: 'بعد أن تعلمنا تصريف الأفعال الناقصة، نتعلم الآن متى نستخدم كلًّا منها. في هذا الدرس: [[können]] للقدرة والإمكانية، و[[wollen]] و[[möchten]] للرغبة والخطط.' },
      { h: 'können: القدرة، الإمكانية، الطلب المهذب' },
      { table: { head: ['المعنى', 'مثال', 'الترجمة'], rows: [
        ['قدرة / مهارة', '[[Meine Tochter kann schon lesen.]]', 'ابنتي تستطيع القراءة بالفعل.'],
        ['إمكانية (الظروف تسمح)', '[[Am Sonntag kann ich lange schlafen.]]', 'يوم الأحد يمكنني أن أنام طويلًا.'],
        ['عدم إمكانية', '[[Ich kann heute nicht, ich habe einen Termin.]]', 'لا أستطيع اليوم، عندي موعد.'],
        ['طلب مهذب (سؤال)', '[[Kannst du mir das Salz geben?]]', 'هل يمكنك أن تعطيني الملح؟'],
        ['إذن غير رسمي', '[[Du kannst gern mein Fahrrad nehmen.]]', 'يمكنك أن تأخذ دراجتي بكل سرور.']
      ], search: false } },
      { note: 'يمكن استخدام [[können]] مع اللغات بدون مصدر: [[Ich kann Arabisch und ein bisschen Deutsch.]] (أتقن العربية وقليلًا من الألمانية). المعنى: [[sprechen]] مفهوم ضمنًا.' },
      { ex: [
        ['Kannst du Auto fahren?', 'هل تستطيع قيادة السيارة؟'],
        ['Im Park kann man gut joggen.', 'في الحديقة يمكن للمرء أن يركض بشكل جيد.'],
        ['Können Sie bitte langsamer sprechen?', 'هل يمكنك من فضلك أن تتكلم ببطء أكثر؟'],
        ['Leider kann ich nicht gut singen.', 'للأسف لا أستطيع الغناء جيدًا.']
      ] },
      { h: 'wollen و möchten: الرغبة والخطة' },
      { p: '[[wollen]] تعبّر عن إرادة قوية أو خطة واضحة: [[Ich will Ärztin werden.]] (أريد أن أصبح طبيبة). أما [[möchten]] فهي رغبة بشكل مهذب ولطيف، ونستخدمها خاصة عندما نطلب شيئًا من شخص آخر.' },
      { table: { head: ['', '[[wollen]]', '[[möchten]]'], rows: [
        ['النبرة', 'مباشرة، قوية، قد تبدو غير مهذبة في الطلب', 'مهذبة ولطيفة'],
        ['الاستعمال', 'خطط، قرارات، إرادة', 'طلبات في المطعم والمتجر والدوائر، أمنيات'],
        ['مثال', '[[Wir wollen im Juli heiraten.]]', '[[Ich möchte bitte zwei Brötchen.]]'],
        ['مع الطفل / بين الأصدقاء', '[[Willst du mitkommen?]]', '[[Möchtest du mitkommen?]] (أكثر لطفًا)']
      ], search: false } },
      { ex: [
        ['Nächstes Jahr will ich den B1-Test machen.', 'السنة القادمة أريد أن أقدم امتحان B1.'],
        ['Mein Bruder will ein eigenes Restaurant eröffnen.', 'أخي يريد أن يفتح مطعمًا خاصًا به.'],
        ['Ich möchte einen Termin beim Zahnarzt, bitte.', 'أودّ موعدًا عند طبيب الأسنان من فضلك.'],
        ['Möchten Sie hier essen oder mitnehmen?', 'هل تودّ الأكل هنا أم الأخذ معك؟'],
        ['Was willst du am Wochenende machen?', 'ماذا تريد أن تفعل في عطلة نهاية الأسبوع؟']
      ] },
      { warn: 'انتبه: في العربية نقول في المطعم "أريد شاورما" بشكل عادي، لكن [[Ich will einen Döner.]] في ألمانيا يبدو فظًّا قليلًا، كأنه أمر. قل دائمًا عند الطلب: [[Ich möchte einen Döner, bitte.]] أو [[Ich hätte gern ...]].' },
      { warn: 'خطأ شائع: الخلط بين [[will]] الألمانية و[[will]] الإنجليزية (المستقبل). [[Ich will kommen.]] معناها "أريد أن آتي" وليس "سآتي".' },
      { note: 'ملخص: [[können]] = أستطيع / يمكن. [[wollen]] = أريد (خطة، إرادة قوية). [[möchten]] = أودّ (مهذب، للطلبات).' }
    ],
    ex: [
      { type: 'choice', q: 'Im Café: "Guten Tag, ich ___ einen Cappuccino, bitte."', opts: ['will', 'möchte', 'kann'], a: 'möchte', why: 'للطلب المهذب في المقهى نستخدم [[möchte]].' },
      { type: 'choice', q: 'Mein Opa ist 80, aber er ___ noch Fahrrad fahren.', opts: ['kann', 'möchte', 'will'], a: 'kann', why: 'الحديث عن قدرة: [[kann]].' },
      { type: 'input', q: '___ Sie mir bitte helfen? (können)', a: ['Können', 'können'], why: 'طلب مهذب بصيغة سؤال مع [[Sie]]: [[Können]].' },
      { type: 'choice', q: 'Nach dem Kurs ___ ich als Elektriker arbeiten. Das ist mein Plan.', opts: ['kann', 'will', 'darf'], a: 'will', why: 'الحديث عن خطة وإرادة: [[will]].' },
      { type: 'input', q: 'Hier ___ man schön spazieren gehen. (können)', a: ['kann'], why: 'إمكانية مع [[man]] (شخص ثالث مفرد): [[kann]].' },
      { type: 'choice', q: '___ drei Brötchen, bitte. (beim Bäcker, höflich)', opts: ['Ich will', 'Ich möchte', 'Ich muss'], a: 'Ich möchte', why: '[[möchte]] مع [[bitte]] هي الصيغة المهذبة للطلب. [[Ich will]] تبدو كأمر.' },
      { type: 'input', q: 'Meine Kinder ___ unbedingt einen Hund haben. (wollen)', a: ['wollen'], why: 'رغبة قوية، والفاعل جمع: [[wollen]].' },
      { type: 'choice', q: 'Ich ___ heute nicht kommen, ich muss arbeiten.', opts: ['kann', 'will', 'möchte'], a: 'kann', why: 'السبب ظرف خارجي (العمل)، أي عدم إمكانية: [[kann nicht]].' },
      { type: 'input', q: '___ du noch etwas trinken? (möchten)', a: ['Möchtest', 'möchtest'], why: 'عرض مهذب مع [[du]]: [[möchtest]].' },
      { type: 'order', words: ['Deutschland', 'will', 'studieren', 'in', 'meine', 'Schwester'], a: ['Meine Schwester will in Deutschland studieren.', 'In Deutschland will meine Schwester studieren.'], ar: 'أختي تريد أن تدرس في ألمانيا.' }
    ]
  },

  // ===================== 7. Modalverben Gebrauch 2 =====================
  {
    n: 7,
    id: 'modalverben-gebrauch-2',
    level: 'A1',
    group: 'Verben 1',
    de: 'Modalverben Gebrauch 2: müssen, sollen, dürfen',
    ar: 'استعمال الأفعال الناقصة 2: müssen وsollen وdürfen',
    blocks: [
      { p: 'في هذا الدرس نتعلم ثلاثة أفعال ناقصة للواجب والإذن: [[müssen]] (يجب، ضرورة)، [[sollen]] (يُطلب مني، نصيحة أو تعليمات من شخص آخر)، [[dürfen]] (مسموح). وأهم نقطة: الفرق بين [[nicht müssen]] و[[nicht dürfen]].' },
      { h: 'المعاني' },
      { table: { head: ['الفعل', 'المعنى', 'مثال'], rows: [
        ['[[müssen]]', 'ضرورة أو واجب (من الظروف أو من نفسي)', '[[Ich muss heute meine Miete bezahlen.]]'],
        ['[[sollen]]', 'تعليمات أو نصيحة من شخص آخر', '[[Der Arzt sagt, ich soll mehr Wasser trinken.]]'],
        ['[[dürfen]]', 'إذن، مسموح', '[[Im Kurs dürfen wir ein Wörterbuch benutzen.]]'],
        ['[[nicht dürfen]]', 'ممنوع', '[[Hier darf man nicht parken.]]'],
        ['[[nicht müssen]]', 'ليس ضروريًا (ممكن لكن لا داعي)', '[[Morgen ist Sonntag, ich muss nicht arbeiten.]]']
      ], search: false } },
      { ex: [
        ['Ich muss noch Brot kaufen, wir haben keins mehr.', 'يجب أن أشتري خبزًا بعد، لم يبق لدينا.'],
        ['Kinder müssen in Deutschland zur Schule gehen.', 'يجب على الأطفال في ألمانيا الذهاب إلى المدرسة.'],
        ['Meine Mutter sagt, ich soll mein Zimmer aufräumen.', 'أمي تقول إن عليّ أن أرتب غرفتي.'],
        ['Soll ich das Fenster zumachen?', 'هل تريد أن أغلق النافذة؟ (حرفيًا: هل عليّ أن أغلق...)'],
        ['Darf ich kurz Ihr Telefon benutzen?', 'هل يُسمح لي باستخدام هاتفك قليلًا؟'],
        ['Mit 17 darf man in Deutschland mit Begleitung Auto fahren.', 'في عمر 17 يُسمح في ألمانيا بقيادة السيارة مع مرافق.']
      ] },
      { h: 'الفرق الحاسم: nicht müssen ≠ nicht dürfen' },
      { table: { head: ['الجملة', 'المعنى'], rows: [
        ['[[Du musst nicht kommen.]]', 'ليس ضروريًا أن تأتي (يمكنك أن تأتي إن أردت).'],
        ['[[Du darfst nicht kommen.]]', 'ممنوع أن تأتي!'],
        ['[[Im Museum muss man nicht leise sein.]]', 'ليس ضروريًا أن تكون هادئًا (غريب لكنه ممكن).'],
        ['[[Im Museum darf man nicht fotografieren.]]', 'التصوير ممنوع في المتحف.']
      ], search: false } },
      { warn: 'أخطر خطأ في هذا الموضوع: [[must not]] بالإنجليزية تعني ممنوع، لكن [[muss nicht]] بالألمانية تعني **ليس ضروريًا** فقط! للممنوع استخدم دائمًا [[darf nicht]]. مثال: [[Du darfst hier nicht rauchen.]] (ممنوع التدخين هنا). وبدل [[nicht müssen]] يمكن أيضًا قول [[nicht brauchen zu]]: [[Du brauchst nicht zu kommen.]]' },
      { h: 'man darf / man muss' },
      { p: 'الضمير [[man]] يعني "المرء" أو "الناس عمومًا"، ويُصرَّف مثل [[er]]. نستخدمه كثيرًا مع القوانين واللافتات والقواعد العامة: [[man muss]], [[man darf]], [[man darf nicht]]. وهذا يشبه في العربية "يجب" و"يُمنع" بلا فاعل محدد.' },
      { ex: [
        ['In der Bibliothek darf man nicht laut telefonieren.', 'في المكتبة يُمنع التحدث بالهاتف بصوت عالٍ.'],
        ['Im Bus muss man eine Fahrkarte haben.', 'في الحافلة يجب أن تكون معك تذكرة.'],
        ['Beim Bürgeramt muss man oft lange warten.', 'في دائرة شؤون المواطنين غالبًا يجب الانتظار طويلًا.'],
        ['Hier darf man kostenlos parken.', 'هنا يُسمح بالركن مجانًا.']
      ] },
      { warn: 'انتبه: [[man]] (المرء) بحرف n واحد ليست [[der Mann]] (الرجل). ومع [[man]] نستخدم دائمًا صيغة الشخص الثالث المفرد: [[man darf]]، وليس [[man dürfen]].' },
      { note: 'ملخص: [[müssen]] = ضرورة. [[sollen]] = شخص آخر يطلب أو ينصح. [[dürfen]] = مسموح. [[nicht dürfen]] = ممنوع. [[nicht müssen]] = غير ضروري.' }
    ],
    ex: [
      { type: 'choice', q: 'Im Flugzeug ___ man nicht rauchen.', opts: ['muss', 'darf', 'soll'], a: 'darf', why: 'هذا ممنوع، والممنوع هو [[darf nicht]].' },
      { type: 'choice', q: 'Morgen ist Feiertag. Wir ___ nicht früh aufstehen.', opts: ['müssen', 'dürfen', 'können'], a: 'müssen', why: 'ليس ضروريًا أن نستيقظ باكرًا، فنقول [[nicht müssen]].' },
      { type: 'choice', q: 'Der Arzt sagt, ich ___ drei Tage im Bett bleiben.', opts: ['soll', 'darf', 'will'], a: 'soll', why: 'تعليمات من شخص آخر (الطبيب): [[soll]].' },
      { type: 'input', q: 'Mama, ___ ich heute bei Lukas schlafen? (dürfen)', a: ['darf'], why: 'طلب إذن مع [[ich]]: [[darf]].' },
      { type: 'input', q: 'Du ___ den Brief heute noch abschicken. Morgen ist es zu spät. (müssen)', a: ['musst'], why: 'ضرورة مع [[du]]: [[musst]].' },
      { type: 'choice', q: 'Das Essen ist kostenlos. Ihr ___ nichts bezahlen.', opts: ['dürft', 'müsst', 'wollt'], a: 'müsst', why: 'ليس ضروريًا أن تدفعوا: [[nicht müssen]]. أما [[dürft nichts]] فتعني ممنوع، وهذا غير منطقي هنا.' },
      { type: 'input', q: 'Im Schwimmbad ___ man vor dem Schwimmen duschen. (müssen)', a: ['muss'], why: 'قاعدة عامة مع [[man]]: [[muss]].' },
      { type: 'choice', q: 'Bei Rot ___ man nicht über die Straße gehen.', opts: ['muss', 'darf'], a: 'darf', why: 'عبور الشارع عند الإشارة الحمراء ممنوع: [[darf nicht]]. أما [[muss nicht]] فتعني ليس ضروريًا.' },
      { type: 'input', q: 'Kinder unter 12 Jahren ___ diesen Film nicht sehen. (dürfen)', a: ['dürfen'], why: 'ممنوع، والفاعل جمع: [[dürfen nicht]].' },
      { type: 'order', words: ['man', 'hier', 'nicht', 'fotografieren', 'darf'], a: ['Hier darf man nicht fotografieren.', 'Man darf hier nicht fotografieren.'], ar: 'يُمنع التصوير هنا.' },
      { type: 'choice', q: 'Du ___ nicht anrufen. (= ليس ضروريًا أن تتصل)', opts: ['musst', 'darfst'], a: 'musst', why: '[[nicht müssen]] = ليس ضروريًا. أما [[nicht dürfen]] فتعني ممنوع.' }
    ]
  },

  // ===================== 8. Trennbare Verben =====================
  {
    n: 8,
    id: 'trennbare-verben',
    level: 'A1',
    group: 'Verben 1',
    de: 'Trennbare Verben',
    ar: 'الأفعال المنفصلة',
    blocks: [
      { p: 'كثير من الأفعال الألمانية تبدأ ببادئة (Präfix) تغيّر معنى الفعل: [[stehen]] (يقف) ← [[aufstehen]] (يستيقظ وينهض)، [[kaufen]] (يشتري) ← [[einkaufen]] (يتسوق). في الأفعال المنفصلة تنفصل البادئة عن الفعل عند التصريف وتذهب إلى **آخر الجملة**.' },
      { h: 'البادئات المنفصلة الشائعة' },
      { table: { head: ['البادئة', 'الفعل', 'المعنى', 'مثال'], rows: [
        ['{{an-}}', '[[anrufen]]', 'يتصل هاتفيًا', '[[Ich rufe meine Mutter an.]]'],
        ['{{auf-}}', '[[aufstehen]]', 'يستيقظ وينهض', '[[Er steht um sechs Uhr auf.]]'],
        ['{{aus-}}', '[[aussteigen]]', 'ينزل من وسيلة نقل', '[[Wir steigen am Marktplatz aus.]]'],
        ['{{ein-}}', '[[einkaufen]]', 'يتسوق', '[[Sie kauft im Supermarkt ein.]]'],
        ['{{mit-}}', '[[mitkommen]]', 'يأتي مع', '[[Kommst du mit?]]'],
        ['{{zu-}}', '[[zumachen]]', 'يغلق', '[[Mach bitte die Tür zu!]]'],
        ['{{fern-}}', '[[fernsehen]]', 'يشاهد التلفاز', '[[Die Kinder sehen am Abend fern.]]'],
        ['{{ab-}}', '[[abholen]]', 'يأخذ / يُقِلّ شخصًا من مكان', '[[Ich hole dich vom Bahnhof ab.]]'],
        ['{{vor-}}', '[[vorbereiten]]', 'يحضّر', '[[Er bereitet das Essen vor.]]'],
        ['{{zurück-}}', '[[zurückkommen]]', 'يعود', '[[Wann kommt ihr zurück?]]']
      ], search: true } },
      { h: 'القاعدة: البادئة إلى النهاية' },
      { table: { head: ['الموقع 1', 'الموقع 2 (الفعل)', 'الوسط', 'النهاية (البادئة)'], rows: [
        ['[[Ich]]', '[[stehe]]', '[[jeden Tag um sieben Uhr]]', '[[auf]]'],
        ['[[Am Samstag]]', '[[kaufen]]', '[[wir auf dem Markt]]', '[[ein]]'],
        ['[[Wann]]', '[[fängt]]', '[[der Kurs]]', '[[an]]'],
        ['', '[[Rufst]]', '[[du mich heute Abend]]', '[[an]]']
      ], search: false } },
      { note: 'إذا كان الفعل من أفعال تغيّر حرف العلة، يبقى التغيير كما هو: [[fernsehen]] ← [[er sieht fern]]، [[anfangen]] ← [[der Film fängt an]]، [[einladen]] ← [[sie lädt uns ein]].' },
      { h: 'مع الفعل الناقص: البادئة والفعل معًا' },
      { p: 'عندما نستخدم فعلًا ناقصًا، يأتي الفعل المنفصل بصيغة المصدر في النهاية، فتبقى البادئة **ملتصقة** بالفعل وتُكتب كلمة واحدة: [[Ich muss morgen früh aufstehen.]]' },
      { ex: [
        ['Ich rufe dich morgen an.', 'سأتصل بك غدًا.'],
        ['Kannst du mich morgen anrufen?', 'هل يمكنك أن تتصل بي غدًا؟'],
        ['Der Zug kommt um 14:30 Uhr an.', 'يصل القطار الساعة 14:30.'],
        ['Am Wochenende räume ich die Wohnung auf.', 'في عطلة نهاية الأسبوع أرتب الشقة.'],
        ['Ich möchte heute Abend nicht fernsehen.', 'لا أودّ مشاهدة التلفاز هذا المساء.'],
        ['Mein Mann holt die Kinder von der Schule ab.', 'زوجي يأخذ الأطفال من المدرسة.'],
        ['Wir müssen an der nächsten Haltestelle aussteigen.', 'يجب أن ننزل في المحطة القادمة.'],
        ['Kommst du heute Abend mit ins Kino?', 'هل تأتي معنا الليلة إلى السينما؟']
      ] },
      { h: 'النبر (Betonung)' },
      { p: 'في الأفعال المنفصلة يقع النبر دائمًا على البادئة: [[AN-rufen]], [[AUF-stehen]], [[EIN-kaufen]], [[FERN-sehen]]. هذه علامة تساعدك على التعرف على الفعل المنفصل عند السماع.' },
      { warn: 'خطأ شائع عند العرب: نسيان البادئة في آخر الجملة: [[Ich rufe meine Mutter.]] معناها "أنادي أمي" وليس "أتصل بأمي"! المعنى يتغير تمامًا. والخطأ الثاني: [[Ich anrufe dich.]] الصحيح [[Ich rufe dich an.]]' },
      { warn: 'انتبه: ليست كل البادئات منفصلة. البادئات [[be-]], [[ver-]], [[er-]], [[ent-]], [[ge-]], [[zer-]], [[emp-]], [[miss-]] لا تنفصل أبدًا: [[Ich verstehe dich.]]، [[Er bezahlt die Rechnung.]]' },
      { note: 'ملخص: الفعل المصرَّف في الموقع 2، البادئة في النهاية: [[Ich kaufe heute ein.]] مع الفعل الناقص: المصدر كاملًا في النهاية: [[Ich muss heute einkaufen.]] النبر على البادئة.' }
    ],
    ex: [
      { type: 'choice', q: 'Ich stehe jeden Morgen um halb sieben ___. (aufstehen)', opts: ['an', 'auf', 'aus'], a: 'auf', why: '[[aufstehen]]: الفعل [[stehe]] في الموقع 2 والبادئة [[auf]] في آخر الجملة.' },
      { type: 'input', q: 'Wann ___ der Film an? (anfangen)', a: ['fängt'], why: '[[anfangen]]: الجذع يتغير a ← ä مع [[er]]: [[fängt]]، والبادئة [[an]] في النهاية.' },
      { type: 'order', words: ['ich', 'dich', 'heute', 'an', 'rufe', 'Abend'], a: ['Ich rufe dich heute Abend an.', 'Heute Abend rufe ich dich an.'], ar: 'سأتصل بك هذا المساء.' },
      { type: 'order', words: ['muss', 'einkaufen', 'noch', 'ich', 'heute'], a: ['Ich muss heute noch einkaufen.', 'Heute muss ich noch einkaufen.', 'Ich muss noch heute einkaufen.'], ar: 'يجب أن أتسوق اليوم بعد.' },
      { type: 'choice', q: 'Ich kann dich morgen ___.', opts: ['abholen', 'holen ab', 'abhole'], a: 'abholen', why: 'مع الفعل الناقص يبقى الفعل المنفصل كاملًا ملتصقًا في النهاية: [[abholen]].' },
      { type: 'input', q: 'Meine Kinder ___ zu viel fern. (fernsehen)', a: ['sehen'], why: 'الفاعل جمع: [[sehen]]، والبادئة [[fern]] موجودة في النهاية.' },
      { type: 'input', q: 'Der Bus kommt. Wir ___ jetzt ein. (einsteigen)', a: ['steigen'], why: '[[einsteigen]] مع [[wir]]: [[steigen ... ein]].' },
      { type: 'choice', q: 'Ich ___ dich morgen vom Flughafen ab.', opts: ['hole', 'abhole', 'holst'], a: 'hole', why: '[[abholen]] مع [[ich]]: الفعل [[hole]] في الموقع 2 والبادئة [[ab]] في النهاية.' },
      { type: 'input', q: '___ du am Samstag zu meiner Party mit? (mitkommen)', a: ['Kommst', 'kommst'], why: '[[mitkommen]] مع [[du]] في سؤال: [[Kommst du ... mit?]]' },
      { type: 'choice', q: 'In "einkaufen" ist die Silbe ___ betont.', opts: ['ein', 'kau', 'fen'], a: 'ein', why: 'في الأفعال المنفصلة يقع النبر على البادئة: [[EIN-kaufen]].' },
      { type: 'order', words: ['Tür', 'bitte', 'die', 'zu', 'machst', 'du'], a: ['Machst du bitte die Tür zu?', 'Du machst bitte die Tür zu.'], ar: 'هل تغلق الباب من فضلك؟' }
    ]
  },

  // ===================== 9. Imperativ =====================
  {
    n: 9,
    id: 'imperativ',
    level: 'A1',
    group: 'Verben 1',
    de: 'Imperativ',
    ar: 'صيغة الأمر',
    blocks: [
      { p: 'صيغة الأمر (Imperativ) نستخدمها للطلب والتعليمات والنصيحة والدعوة: "تعالَ!"، "اجلسوا!"، "اكتب من فضلك". في الألمانية ثلاث صيغ حسب الشخص الذي نخاطبه: [[du]]، [[ihr]]، [[Sie]]. والفعل يأتي في **بداية الجملة**.' },
      { h: 'كيف نكوّن الأمر؟' },
      { table: { head: ['الصيغة', 'الطريقة', '[[kommen]]', '[[warten]]', '[[schreiben]]'], rows: [
        ['[[du]]', 'صيغة [[du]] بدون [[-st]] وبدون الضمير', '[[Komm!]]', '[[Warte!]]', '[[Schreib!]]'],
        ['[[ihr]]', 'صيغة [[ihr]] بدون الضمير', '[[Kommt!]]', '[[Wartet!]]', '[[Schreibt!]]'],
        ['[[Sie]]', 'صيغة [[Sie]] مع الضمير بعد الفعل', '[[Kommen Sie!]]', '[[Warten Sie!]]', '[[Schreiben Sie!]]']
      ], search: false } },
      { note: 'في صيغة [[du]] إذا كان الجذع ينتهي بـ [[-t]] أو [[-d]] أو بمجموعة صعبة اللفظ، نضيف [[-e]]: [[Warte!]], [[Antworte!]], [[Öffne!]]. ومع باقي الأفعال الشائع بدون [[-e]]: [[Komm!]], [[Mach!]], [[Geh!]]' },
      { h: 'الأفعال ذات تغيير حرف العلة' },
      { p: 'إذا كان الفعل يغيّر e إلى i أو ie، يبقى التغيير في أمر [[du]]: [[sprechen]] ← [[Sprich!]]، [[lesen]] ← [[Lies!]]. أما تغيير a إلى ä فـ**يختفي** في الأمر: [[fahren]] ← [[Fahr!]] (وليس [[Fähr!]]).' },
      { table: { head: ['المصدر', '[[du]] (مضارع)', 'أمر [[du]]', 'أمر [[ihr]]', 'أمر [[Sie]]'], rows: [
        ['[[sprechen]]', 'du spr{{i}}chst', '[[Sprich!]]', '[[Sprecht!]]', '[[Sprechen Sie!]]'],
        ['[[nehmen]]', 'du n{{imm}}st', '[[Nimm!]]', '[[Nehmt!]]', '[[Nehmen Sie!]]'],
        ['[[lesen]]', 'du l{{ie}}st', '[[Lies!]]', '[[Lest!]]', '[[Lesen Sie!]]'],
        ['[[essen]]', 'du {{i}}sst', '[[Iss!]]', '[[Esst!]]', '[[Essen Sie!]]'],
        ['[[fahren]]', 'du f{{ä}}hrst', '[[Fahr!]] ({{a}})', '[[Fahrt!]]', '[[Fahren Sie!]]'],
        ['[[schlafen]]', 'du schl{{ä}}fst', '[[Schlaf!]] ({{a}})', '[[Schlaft!]]', '[[Schlafen Sie!]]'],
        ['[[laufen]]', 'du l{{äu}}fst', '[[Lauf!]] ({{au}})', '[[Lauft!]]', '[[Laufen Sie!]]']
      ], search: false } },
      { h: 'الفعل sein' },
      { table: { head: ['', 'الأمر', 'مثال'], rows: [
        ['[[du]]', '[[Sei!]]', '[[Sei bitte pünktlich!]]'],
        ['[[ihr]]', '[[Seid!]]', '[[Seid leise, das Baby schläft!]]'],
        ['[[Sie]]', '[[Seien Sie!]]', '[[Seien Sie bitte vorsichtig!]]']
      ], search: false } },
      { h: 'الأفعال المنفصلة في الأمر' },
      { p: 'الفعل في البداية والبادئة في النهاية، كما في الجملة العادية: [[Steh auf!]]، [[Ruf mich an!]]، [[Macht das Licht aus!]]، [[Kaufen Sie bitte Milch ein!]]' },
      { h: 'bitte, mal, doch: لتليين الأمر' },
      { p: 'الأمر المباشر قد يبدو قاسيًا. الألمان يستخدمون كلمات صغيرة لجعله ألطف: [[bitte]] (من فضلك) تجعله مهذبًا. [[mal]] تجعله عفويًا وخفيفًا ("هيا، فقط"). [[doch]] تعني "لماذا لا" وتستخدم للتشجيع أو أحيانًا لإظهار نفاد الصبر. ويمكن الجمع بينها: [[Komm doch mal vorbei!]]' },
      { ex: [
        ['Komm bitte schnell, das Essen ist fertig!', 'تعالَ بسرعة من فضلك، الطعام جاهز!'],
        ['Sprich bitte etwas lauter!', 'تكلّم بصوت أعلى قليلًا من فضلك!'],
        ['Nimm doch noch ein Stück Kuchen!', 'خذ قطعة أخرى من الكعك!'],
        ['Fahr vorsichtig, es regnet stark.', 'قُد بحذر، المطر غزير.'],
        ['Kinder, macht bitte den Fernseher aus!', 'يا أولاد، أطفئوا التلفاز من فضلكم!'],
        ['Hör mal, ich habe eine Idee.', 'اسمع، عندي فكرة.'],
        ['Setzen Sie sich bitte!', 'تفضل بالجلوس!'],
        ['Sei nicht traurig, alles wird gut.', 'لا تحزن، كل شيء سيكون على ما يرام.']
      ] },
      { warn: 'خطأ شائع: إبقاء نهاية [[-st]] في أمر [[du]]: [[Kommst!]] أو [[Sprichst langsam!]] خطأ. الصحيح: [[Komm!]]، [[Sprich langsam!]]. وخطأ آخر: [[Fähr langsam!]] الصحيح [[Fahr langsam!]] لأن تغيير a إلى ä يختفي في الأمر.' },
      { warn: 'انتبه: مع الغرباء والموظفين لا تستخدم أمر [[du]] أبدًا. قل: [[Bitte helfen Sie mir!]] أو [[Warten Sie bitte einen Moment!]] مع [[Sie]] بعد الفعل.' },
      { note: 'ملخص: [[du]]: الجذع بدون [[-st]] وبدون ضمير ([[Mach!]]). [[ihr]]: صيغة ihr بدون ضمير ([[Macht!]]). [[Sie]]: الفعل + [[Sie]] ([[Machen Sie!]]). e ← i يبقى ([[Gib!]])، a ← ä يختفي ([[Schlaf!]]). [[sein]]: [[Sei! Seid! Seien Sie!]]' }
    ],
    ex: [
      { type: 'choice', q: '___ bitte langsam, ich verstehe dich nicht! (du)', opts: ['Sprech', 'Sprich', 'Sprichst'], a: 'Sprich', why: 'تغيير e ← i يبقى في أمر [[du]] بدون [[-st]]: [[Sprich!]]' },
      { type: 'choice', q: '___ vorsichtig, die Straße ist glatt! (du, fahren)', opts: ['Fähr', 'Fahr', 'Fährst'], a: 'Fahr', why: 'تغيير a ← ä يختفي في الأمر: [[Fahr!]]' },
      { type: 'input', q: '___ bitte ruhig, Kinder! (sein, ihr)', a: ['Seid', 'seid'], why: 'أمر [[sein]] مع [[ihr]]: [[Seid!]]' },
      { type: 'input', q: '___ Sie bitte Platz! (nehmen)', a: ['Nehmen', 'nehmen'], why: 'أمر [[Sie]]: المصدر + [[Sie]]، لا يتغير حرف العلة: [[Nehmen Sie Platz!]]' },
      { type: 'input', q: '___ doch mal das Buch, es ist super! (du, lesen)', a: ['Lies', 'lies'], why: '[[lesen]]: [[du liest]] ← أمر [[Lies!]] (يبقى ie).' },
      { type: 'choice', q: 'Herr Schmidt, ___ Sie bitte geduldig!', opts: ['seien', 'sind', 'seid'], a: 'seien', why: 'أمر [[sein]] مع [[Sie]] شاذ: [[Seien Sie!]]' },
      { type: 'order', words: ['mich', 'an', 'bitte', 'ruf', 'morgen'], a: ['Ruf mich bitte morgen an!', 'Ruf mich morgen bitte an!', 'Bitte ruf mich morgen an!'], ar: 'اتصل بي غدًا من فضلك!' },
      { type: 'input', q: '___ bitte einen Moment! (du, warten)', a: ['Warte', 'warte'], why: 'الجذع [[wart]] ينتهي بـ [[t]]، فنضيف [[-e]]: [[Warte!]]' },
      { type: 'choice', q: 'Ali und Sara, ___ eure Jacken mit!', opts: ['nimm', 'nehmt', 'nehmen'], a: 'nehmt', why: 'أمر [[ihr]] = صيغة [[ihr]] بدون ضمير: [[nehmt]].' },
      { type: 'input', q: '___ nicht so viel Schokolade! (du, essen)', a: ['Iss', 'iss'], why: '[[essen]]: [[du isst]] ← الأمر [[Iss!]]' },
      { type: 'order', words: ['Sie', 'aus', 'bitte', 'steigen', 'hier'], a: ['Steigen Sie bitte hier aus!', 'Steigen Sie hier bitte aus!', 'Bitte steigen Sie hier aus!'], ar: 'انزل هنا من فضلك!' },
      { type: 'choice', q: '___ mal, wie schön der Himmel ist! (du)', opts: ['Siehst', 'Sieh', 'Seh'], a: 'Sieh', why: '[[sehen]]: [[du siehst]] ← الأمر [[Sieh!]] (يبقى ie).' }
    ]
  }

);
