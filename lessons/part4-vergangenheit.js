window.LESSONS = window.LESSONS || [];
window.LESSONS.push(

  /* ================= 25: Präteritum von sein und haben ================= */
  {
    n: 25,
    id: 'praeteritum-sein-haben',
    level: 'A1',
    group: 'Verben 2: Vergangenheit',
    de: 'Präteritum von sein und haben',
    ar: 'الماضي البسيط من sein و haben',
    blocks: [
      { p: 'عندما نتكلم عن الماضي بالألمانية نستعمل في الغالب زمن [[Perfekt]]. لكن الفعلين [[sein]] (يكون) و[[haben]] (يملك) لهما وضع خاص: الألمان يستعملونهما في الماضي بصيغة **[[Präteritum]]** (الماضي البسيط) حتى في الكلام اليومي، لأنها أقصر وأسهل من [[ich bin gewesen]] أو [[ich habe gehabt]].' },
      { h: 'التصريف' },
      { table: {
        head: ['', 'sein', 'haben'],
        rows: [
          ['[[ich]]', 'war', 'hatt{{e}}'],
          ['[[du]]', 'war{{st}}', 'hatt{{est}}'],
          ['[[er / sie / es]]', 'war', 'hatt{{e}}'],
          ['[[wir]]', 'war{{en}}', 'hatt{{en}}'],
          ['[[ihr]]', 'war{{t}}', 'hatt{{et}}'],
          ['[[sie / Sie]]', 'war{{en}}', 'hatt{{en}}']
        ],
        search: false
      } },
      { note: 'لاحظ: صيغة [[ich]] وصيغة [[er / sie / es]] متطابقتان دائمًا في الـ[[Präteritum]]: [[ich war]] و[[er war]]، [[ich hatte]] و[[sie hatte]]. لا تضف أي نهاية مع [[ich]].' },
      { ex: [
        ['Gestern war ich den ganzen Tag zu Hause.', 'أمس كنت في البيت طوال اليوم.'],
        ['Warst du schon einmal in Leipzig?', 'هل سبق أن كنت في لايبزيغ؟'],
        ['Das Essen war sehr lecker.', 'كان الطعام لذيذًا جدًا.'],
        ['Wir waren am Samstag auf einer Hochzeit.', 'كنا يوم السبت في حفل زفاف.'],
        ['Ich hatte heute Morgen Kopfschmerzen.', 'كان عندي صداع صباح اليوم.'],
        ['Hattet ihr eine gute Reise?', 'هل كانت رحلتكم جيدة؟'],
        ['Meine Großeltern hatten einen kleinen Laden.', 'كان لدى جدي وجدتي دكان صغير.'],
        ['Letzten Sommer war es sehr heiß.', 'في الصيف الماضي كان الجو حارًا جدًا.']
      ] },
      { h: 'العبارة es gab (كان يوجد)' },
      { p: 'في الحاضر نقول [[es gibt]] بمعنى "يوجد". في الماضي نقول **[[es gab]]**. بعدها يأتي الاسم في حالة النصب [[Akkusativ]]، ولا يتغير الفعل مع المفرد أو الجمع: [[es gab einen Park]] و[[es gab viele Leute]].' },
      { ex: [
        ['Früher gab es hier einen Markt.', 'في الماضي كان هنا سوق.'],
        ['Auf der Party gab es leckere Kuchen.', 'في الحفلة كانت هناك كعكات لذيذة.'],
        ['Gestern gab es ein Problem mit dem Internet.', 'أمس كانت هناك مشكلة في الإنترنت.']
      ] },
      { warn: 'خطأ شائع: كثير من المتعلمين العرب يقولون [[es war viele Leute]] ترجمة لـ "كان هناك ناس كثيرون". الصحيح: [[Es gab viele Leute.]] أو [[Es waren viele Leute da.]] وكذلك لا تقل [[ich warst]]: النهاية [[st]] فقط مع [[du]].' },
      { warn: 'انتبه إلى التاءين في [[hatte]]: نكتب [[hatte]] و[[hatten]] بحرفي [[t]]، وليس [[hate]].' },
      { note: 'الخلاصة: [[sein]] و[[haben]] في الماضي = [[war]] و[[hatte]] في الكلام والكتابة. [[es gibt]] في الماضي = [[es gab]]. صيغة [[ich]] = صيغة [[er]].' }
    ],
    ex: [
      { type: 'choice', q: 'Gestern ___ ich krank.', opts: ['war', 'warst', 'waren'], a: 'war', why: 'مع [[ich]] لا نهاية: [[ich war]].' },
      { type: 'input', q: 'Wo ___ du am Wochenende? (sein)', a: ['warst'], why: 'مع [[du]] نضيف [[st]]: [[du warst]].' },
      { type: 'choice', q: 'Wir ___ leider keine Zeit.', opts: ['hatten', 'hattet', 'hatte'], a: 'hatten', why: 'مع [[wir]] النهاية [[en]]: [[wir hatten]].' },
      { type: 'input', q: 'Ihr ___ letzte Woche Urlaub, oder? (haben)', a: ['hattet'], why: 'مع [[ihr]] النهاية [[et]]: [[ihr hattet]].' },
      { type: 'choice', q: 'Früher ___ es in diesem Dorf eine Schule.', opts: ['gab', 'war', 'hatte'], a: 'gab', why: '"كان يوجد" = [[es gab]]، الماضي من [[es gibt]].' },
      { type: 'input', q: 'Meine Eltern ___ gestern im Theater. (sein)', a: ['waren'], why: '[[meine Eltern]] = [[sie]] جمع، إذن [[waren]].' },
      { type: 'order', words: ['war', 'das', 'Wetter', 'gestern', 'schön'], a: ['Das Wetter war gestern schön.', 'Gestern war das Wetter schön.'], ar: 'كان الطقس جميلًا أمس.' },
      { type: 'choice', q: '___ Sie gestern einen Termin beim Arzt?', opts: ['Hatten', 'Hattet', 'Hatte'], a: 'Hatten', why: '[[Sie]] للاحترام يأخذ صيغة الجمع: [[Hatten Sie]].' },
      { type: 'input', q: 'Als Kind ___ ich einen kleinen Hund. (haben)', a: ['hatte'], why: '[[ich hatte]] بدون نهاية إضافية.' },
      { type: 'order', words: ['ihr', 'wart', 'wo', 'gestern'], a: ['Wo wart ihr gestern?'], ar: 'أين كنتم أمس؟' },
      { type: 'choice', q: 'Mein Bruder ___ gestern Geburtstag.', opts: ['hatte', 'hattet', 'war'], a: 'hatte', why: 'بالألمانية نقول [[Geburtstag haben]]، والماضي مع [[er]] هو [[hatte]].' }
    ]
  },

  /* ================= 26: Perfekt mit haben ================= */
  {
    n: 26,
    id: 'perfekt-mit-haben',
    level: 'A1',
    group: 'Verben 2: Vergangenheit',
    de: 'Perfekt mit haben',
    ar: 'الماضي التام Perfekt مع haben',
    blocks: [
      { p: 'الـ[[Perfekt]] هو الزمن الأكثر استعمالًا للكلام عن الماضي في الحديث اليومي. يتكوّن من جزأين: فعل مساعد ([[haben]] أو [[sein]]) مصرَّف، و**اسم مفعول** [[Partizip II]] في آخر الجملة. في هذا الدرس نتعلم الحالة الأكثر شيوعًا: [[Perfekt]] مع [[haben]].' },
      { h: 'البناء: haben + Partizip II' },
      { table: {
        head: ['', 'haben', '...', 'Partizip II'],
        rows: [
          ['[[ich]]', 'hab{{e}}', 'gestern Tee', '{{ge}}trunken'],
          ['[[du]]', 'ha{{st}}', 'das Zimmer', '{{ge}}putz{{t}}'],
          ['[[er / sie / es]]', 'ha{{t}}', 'viel', '{{ge}}lern{{t}}'],
          ['[[wir]]', 'hab{{en}}', 'Pizza', '{{ge}}mach{{t}}'],
          ['[[ihr]]', 'hab{{t}}', 'lange', '{{ge}}wart{{et}}'],
          ['[[sie / Sie]]', 'hab{{en}}', 'ein Auto', '{{ge}}kauf{{t}}']
        ],
        search: false
      } },
      { h: 'Partizip II للأفعال المنتظمة: ge + جذر الفعل + t' },
      { p: 'نحذف [[en]] من المصدر فيبقى الجذر، ثم نضع [[ge]] قبله و[[t]] بعده: [[machen]] يصبح [[gemacht]]. إذا انتهى الجذر بـ [[t]] أو [[d]] نضيف [[et]] لتسهيل النطق: [[arbeiten]] يصبح [[gearbeitet]].' },
      { table: {
        head: ['Infinitiv', 'Partizip II', 'المعنى'],
        rows: [
          ['[[machen]]', '{{ge}}mach{{t}}', 'عمل، فعل'],
          ['[[kaufen]]', '{{ge}}kauf{{t}}', 'اشترى'],
          ['[[spielen]]', '{{ge}}spiel{{t}}', 'لعب'],
          ['[[lernen]]', '{{ge}}lern{{t}}', 'تعلّم'],
          ['[[kochen]]', '{{ge}}koch{{t}}', 'طبخ'],
          ['[[hören]]', '{{ge}}hör{{t}}', 'سمع'],
          ['[[fragen]]', '{{ge}}frag{{t}}', 'سأل'],
          ['[[sagen]]', '{{ge}}sag{{t}}', 'قال'],
          ['[[wohnen]]', '{{ge}}wohn{{t}}', 'سكن'],
          ['[[suchen]]', '{{ge}}such{{t}}', 'بحث'],
          ['[[arbeiten]]', '{{ge}}arbeit{{et}}', 'عمل، اشتغل'],
          ['[[warten]]', '{{ge}}wart{{et}}', 'انتظر'],
          ['[[reden]]', '{{ge}}red{{et}}', 'تكلّم']
        ],
        search: false
      } },
      { note: 'بعض الأفعال الشائعة غير منتظمة وتنتهي بـ [[en]]، مثل: [[essen]] : [[gegessen]]، [[trinken]] : [[getrunken]]، [[lesen]] : [[gelesen]]، [[sehen]] : [[gesehen]]، [[schreiben]] : [[geschrieben]]. سنتعلمها بالتفصيل في درس [[Partizip II]].' },
      { h: 'القوس الفعلي (Satzklammer)' },
      { p: 'الفعل المساعد [[haben]] يأخذ **المكان الثاني** في الجملة الخبرية، و[[Partizip II]] يذهب إلى **آخر الجملة**. كل باقي المعلومات تقع بينهما كأنها داخل قوس.' },
      { table: {
        head: ['المكان 1', 'المكان 2', 'الوسط', 'النهاية'],
        rows: [
          ['[[Ich]]', '[[habe]]', '[[gestern einen Film]]', '[[gesehen]]'],
          ['[[Gestern]]', '[[habe]]', '[[ich einen Film]]', '[[gesehen]]'],
          ['[[Meine Mutter]]', '[[hat]]', '[[am Abend Suppe]]', '[[gekocht]]']
        ],
        search: false
      } },
      { h: 'السؤال في الـ Perfekt' },
      { p: 'في سؤال نعم/لا يأتي [[haben]] في **المكان الأول**: [[Hast du schon gefrühstückt?]] وفي سؤال أداة الاستفهام تأتي الأداة أولًا ثم [[haben]]: [[Was hast du gekauft?]] وفي الحالتين يبقى [[Partizip II]] في النهاية.' },
      { ex: [
        ['Ich habe heute zwei Stunden Deutsch gelernt.', 'درست الألمانية اليوم ساعتين.'],
        ['Hast du schon gefrühstückt?', 'هل تناولت الفطور بعد؟'],
        ['Wir haben am Sonntag Fußball gespielt.', 'لعبنا كرة القدم يوم الأحد.'],
        ['Was habt ihr am Wochenende gemacht?', 'ماذا فعلتم في عطلة نهاية الأسبوع؟'],
        ['Sie hat lange auf den Bus gewartet.', 'انتظرت الحافلة طويلًا.'],
        ['Mein Nachbar hat mich nach dem Weg gefragt.', 'سألني جاري عن الطريق.'],
        ['Ich habe heute nicht gekocht.', 'لم أطبخ اليوم.'],
        ['Haben Sie lange eine Wohnung gesucht?', 'هل بحثت طويلًا عن شقة؟']
      ] },
      { warn: 'خطأ شائع عند العرب: وضع اسم المفعول مباشرة بعد [[haben]] كما في العربية "لقد اشتريت سيارة": [[Ich habe gekauft ein Auto.]] هذا خطأ. الصحيح: [[Ich habe ein Auto gekauft.]] اسم المفعول دائمًا في آخر الجملة.' },
      { warn: 'لا تنسَ تصريف [[haben]] حسب الفاعل: [[er hat]] وليس [[er haben]]، و[[du hast]] وليس [[du habe]]. أما [[Partizip II]] فلا يتغير أبدًا.' },
      { note: 'الخلاصة: [[haben]] مصرَّف في المكان 2 + [[Partizip II]] في النهاية. المنتظم: [[ge]] + جذر + [[t]]، ومع الجذر المنتهي بـ [[t]] أو [[d]]: [[ge]] + جذر + [[et]].' }
    ],
    ex: [
      { type: 'choice', q: 'Ich ___ gestern lange gearbeitet.', opts: ['habe', 'hat', 'bin'], a: 'habe', why: '[[arbeiten]] يأخذ [[haben]]، ومع [[ich]]: [[habe]].' },
      { type: 'input', q: 'Wir haben am Abend Musik ___. (hören)', a: ['gehört'], why: 'فعل منتظم: [[ge]] + [[hör]] + [[t]] = [[gehört]].' },
      { type: 'input', q: 'Hast du die Hausaufgaben schon ___? (machen)', a: ['gemacht'], why: '[[machen]] منتظم: [[gemacht]]، ويأتي في آخر السؤال.' },
      { type: 'choice', q: 'Sie hat eine halbe Stunde auf ihre Freundin ___.', opts: ['gewartet', 'gewartt', 'gewarten'], a: 'gewartet', why: 'الجذر [[wart]] ينتهي بـ [[t]]، لذلك نضيف [[et]]: [[gewartet]].' },
      { type: 'order', words: ['habe', 'ich', 'gekauft', 'Brot', 'heute'], a: ['Ich habe heute Brot gekauft.', 'Heute habe ich Brot gekauft.', 'Brot habe ich heute gekauft.'], ar: 'اشتريت خبزًا اليوم.' },
      { type: 'input', q: '___ ihr gestern Tennis gespielt? (haben)', a: ['Habt'], why: 'في سؤال نعم/لا يأتي الفعل المساعد أولًا، ومع [[ihr]]: [[habt]].' },
      { type: 'choice', q: 'Was ___ Sie im Urlaub gemacht?', opts: ['haben', 'habt', 'hat'], a: 'haben', why: '[[Sie]] للاحترام يأخذ [[haben]] مثل الجمع.' },
      { type: 'order', words: ['du', 'hast', 'gekocht', 'was'], a: ['Was hast du gekocht?'], ar: 'ماذا طبخت؟' },
      { type: 'input', q: 'Mein Vater ___ den ganzen Tag im Garten gearbeitet. (haben)', a: ['hat'], why: '[[mein Vater]] = [[er]]، إذن [[hat]].' },
      { type: 'choice', q: 'Der Lehrer hat mich etwas ___.', opts: ['gefragt', 'fragt', 'gefragen'], a: 'gefragt', why: '[[fragen]] منتظم: [[gefragt]] في آخر الجملة.' },
      { type: 'order', words: ['gestern', 'sie', 'hat', 'nicht', 'gelernt'], a: ['Sie hat gestern nicht gelernt.', 'Gestern hat sie nicht gelernt.'], ar: 'لم تدرس أمس.' }
    ]
  },

  /* ================= 27: Perfekt mit sein ================= */
  {
    n: 27,
    id: 'perfekt-mit-sein',
    level: 'A2',
    group: 'Verben 2: Vergangenheit',
    de: 'Perfekt mit sein',
    ar: 'الماضي التام Perfekt مع sein',
    blocks: [
      { p: 'أغلب الأفعال تكوّن الـ[[Perfekt]] مع [[haben]]، لكن مجموعة مهمة من الأفعال تستعمل **[[sein]]** كفعل مساعد. البناء نفسه: [[sein]] مصرَّف في المكان الثاني و[[Partizip II]] في النهاية: [[Ich bin nach Hause gegangen.]]' },
      { h: 'متى نستعمل sein؟' },
      { table: {
        head: ['القاعدة', 'أمثلة'],
        rows: [
          ['**حركة من مكان إلى مكان** (بدون مفعول به)', '[[gehen]]، [[kommen]]، [[fahren]]، [[fliegen]]، [[laufen]]، [[reisen]]'],
          ['**تغيّر في الحالة**', '[[aufstehen]]، [[einschlafen]]، [[aufwachen]]، [[werden]]، [[wachsen]]، [[sterben]]'],
          ['**أفعال خاصة**', '[[sein]]، [[bleiben]]، [[passieren]]، [[werden]]']
        ],
        search: false
      } },
      { h: 'تصريف sein كفعل مساعد' },
      { table: {
        head: ['', 'sein', '...', 'Partizip II'],
        rows: [
          ['[[ich]]', 'bin', 'nach Berlin', 'gefahren'],
          ['[[du]]', 'bist', 'spät', 'gekommen'],
          ['[[er / sie / es]]', 'ist', 'zu Hause', 'geblieben'],
          ['[[wir]]', 'sind', 'früh', 'aufgestanden'],
          ['[[ihr]]', 'seid', 'nach Paris', 'geflogen'],
          ['[[sie / Sie]]', 'sind', 'in den Park', 'gegangen']
        ],
        search: false
      } },
      { h: 'Partizip II غير المنتظم: ge + ... + en' },
      { p: 'أغلب أفعال [[sein]] أفعال غير منتظمة، واسم المفعول فيها ينتهي بـ [[en]]، وأحيانًا يتغير حرف العلة في الجذر: [[gehen]] : [[gegangen]]، [[fliegen]] : [[geflogen]]. هذه الأشكال يجب حفظها.' },
      { table: {
        head: ['Infinitiv', 'Partizip II', 'المعنى'],
        rows: [
          ['[[gehen]]', '{{ge}}g{{a}}ng{{en}}', 'ذهب مشيًا'],
          ['[[kommen]]', '{{ge}}komm{{en}}', 'جاء'],
          ['[[fahren]]', '{{ge}}fahr{{en}}', 'سافر بمركبة'],
          ['[[fliegen]]', '{{ge}}fl{{o}}g{{en}}', 'طار، سافر بالطائرة'],
          ['[[laufen]]', '{{ge}}lauf{{en}}', 'ركض، مشى'],
          ['[[schwimmen]]', '{{ge}}schw{{o}}mm{{en}}', 'سبح'],
          ['[[fallen]]', '{{ge}}fall{{en}}', 'وقع'],
          ['[[steigen]]', '{{ge}}st{{ie}}g{{en}}', 'صعد'],
          ['[[bleiben]]', '{{ge}}bl{{ie}}b{{en}}', 'بقي'],
          ['[[sein]]', '{{ge}}w{{e}}s{{en}}', 'كان'],
          ['[[werden]]', '{{ge}}w{{o}}rd{{en}}', 'أصبح'],
          ['[[sterben]]', '{{ge}}st{{o}}rb{{en}}', 'مات'],
          ['[[wachsen]]', '{{ge}}wachs{{en}}', 'نما، كبر'],
          ['[[aufstehen]]', 'auf{{ge}}st{{a}}nd{{en}}', 'نهض من النوم'],
          ['[[einschlafen]]', 'ein{{ge}}schlaf{{en}}', 'غفا، نام'],
          ['[[ankommen]]', 'an{{ge}}komm{{en}}', 'وصل'],
          ['[[umziehen]]', 'um{{ge}}z{{o}}g{{en}}', 'انتقل إلى سكن آخر'],
          ['[[reisen]]', '{{ge}}reis{{t}}', 'سافر (منتظم)'],
          ['[[wandern]]', '{{ge}}wander{{t}}', 'تنزّه سيرًا (منتظم)'],
          ['[[aufwachen]]', 'auf{{ge}}wach{{t}}', 'استيقظ (منتظم)'],
          ['[[passieren]]', 'passier{{t}}', 'حدث (بدون ge)']
        ],
        search: true
      } },
      { ex: [
        ['Ich bin heute mit dem Fahrrad zur Arbeit gefahren.', 'ذهبت اليوم إلى العمل بالدراجة.'],
        ['Wann bist du heute aufgestanden?', 'متى استيقظت ونهضت اليوم؟'],
        ['Unser Zug ist pünktlich angekommen.', 'وصل قطارنا في الموعد.'],
        ['Wir sind am Wochenende zu Hause geblieben.', 'بقينا في البيت في عطلة نهاية الأسبوع.'],
        ['Mein Cousin ist Ingenieur geworden.', 'أصبح ابن عمي مهندسًا.'],
        ['Was ist passiert?', 'ماذا حدث؟'],
        ['Seid ihr schon einmal in Ägypten gewesen?', 'هل سبق أن كنتم في مصر؟'],
        ['Das Baby ist sofort eingeschlafen.', 'نام الطفل فورًا.'],
        ['Meine Tante ist letztes Jahr nach Hamburg umgezogen.', 'انتقلت عمتي العام الماضي إلى هامبورغ.']
      ] },
      { warn: 'خطأ شائع جدًا: [[Ich habe nach Hause gegangen.]] أفعال الحركة لا تأخذ [[haben]]. الصحيح: [[Ich bin nach Hause gegangen.]] فكّر هكذا: هل تحرّك الشخص من مكان إلى آخر؟ إذن [[sein]].' },
      { warn: 'الفعل [[bleiben]] (بقي) لا يدل على حركة، ومع ذلك يأخذ [[sein]]: [[Ich bin zu Hause geblieben.]] وكذلك [[sein]] نفسه: [[Ich bin krank gewesen.]] لكن في الكلام نقول أبسط: [[Ich war krank.]]' },
      { note: 'إذا جاء مع فعل الحركة مفعول به مباشر (نصب) نستعمل [[haben]]: [[Ich bin nach Bonn gefahren.]] لكن [[Ich habe das Auto meines Vaters gefahren.]] (قدت سيارة أبي). في مستوى A2 يكفي أن تعرف هذه الحالة.' },
      { note: 'الخلاصة: حركة أو تغيّر حالة أو [[sein / bleiben / werden / passieren]] = [[sein]]. كل ما عدا ذلك تقريبًا = [[haben]]. احفظ كل فعل مع مساعده: [[gehen, ist gegangen]].' }
    ],
    ex: [
      { type: 'choice', q: 'Ich ___ gestern ins Kino gegangen.', opts: ['bin', 'habe', 'ist'], a: 'bin', why: '[[gehen]] فعل حركة، يأخذ [[sein]]، ومع [[ich]]: [[bin]].' },
      { type: 'input', q: 'Wann ___ du heute aufgestanden? (sein)', a: ['bist'], why: '[[aufstehen]] تغيّر حالة، ومع [[du]]: [[bist]].' },
      { type: 'choice', q: 'Wir sind mit dem Zug nach München ___.', opts: ['gefahren', 'gefahrt', 'fahren'], a: 'gefahren', why: '[[fahren]] غير منتظم: [[gefahren]] بالنهاية [[en]].' },
      { type: 'input', q: 'Was ist denn hier ___? (passieren)', a: ['passiert'], why: 'الأفعال المنتهية بـ [[ieren]] بدون [[ge]]: [[passiert]].' },
      { type: 'choice', q: 'Das Kind ___ in einem Jahr zehn Zentimeter gewachsen.', opts: ['ist', 'hat', 'sind'], a: 'ist', why: '[[wachsen]] تغيّر حالة، يأخذ [[sein]]، ومع [[das Kind]]: [[ist]].' },
      { type: 'input', q: 'Seid ihr lange in Wien ___? (bleiben)', a: ['geblieben'], why: '[[bleiben]] غير منتظم: [[geblieben]]، ويأخذ [[sein]].' },
      { type: 'order', words: ['ist', 'mein', 'Bruder', 'Arzt', 'geworden'], a: ['Mein Bruder ist Arzt geworden.', 'Arzt ist mein Bruder geworden.'], ar: 'أصبح أخي طبيبًا.' },
      { type: 'choice', q: 'Meine Schwester ___ letzten Monat nach Köln umgezogen.', opts: ['ist', 'hat', 'sind'], a: 'ist', why: '[[umziehen]] انتقال من مكان إلى مكان، يأخذ [[sein]].' },
      { type: 'input', q: 'Ich bin gestern vor dem Fernseher ___. (einschlafen)', a: ['eingeschlafen'], why: 'فعل منفصل: [[ein]] + [[ge]] + [[schlafen]] = [[eingeschlafen]].' },
      { type: 'order', words: ['seid', 'wann', 'ihr', 'angekommen'], a: ['Wann seid ihr angekommen?'], ar: 'متى وصلتم؟' },
      { type: 'choice', q: '___ du schon einmal in Marokko gewesen?', opts: ['Bist', 'Hast', 'Ist'], a: 'Bist', why: '[[sein]] يكوّن الـ[[Perfekt]] مع [[sein]]: [[Bist du ... gewesen?]]' }
    ]
  },

  /* ================= 28: Partizip II ================= */
  {
    n: 28,
    id: 'partizip-zwei',
    level: 'A2',
    group: 'Verben 2: Vergangenheit',
    de: 'Das Partizip II',
    ar: 'اسم المفعول Partizip II',
    blocks: [
      { p: 'لكي تتكلم بالـ[[Perfekt]] تحتاج إلى [[Partizip II]] لكل فعل. توجد ست مجموعات رئيسية. إذا عرفت إلى أي مجموعة ينتمي الفعل، تستطيع بناء اسم المفعول بشكل صحيح في أغلب الحالات.' },
      { h: 'نظرة عامة على المجموعات' },
      { table: {
        head: ['المجموعة', 'القاعدة', 'أمثلة'],
        rows: [
          ['1. أفعال منتظمة', '{{ge}} + جذر + {{t}}', '[[gemacht]]، [[gekauft]]، [[gearbeitet]]'],
          ['2. أفعال غير منتظمة', '{{ge}} + جذر (قد يتغير حرف العلة) + {{en}}', '[[gesehen]]، [[getrunken]]، [[geschrieben]]'],
          ['3. أفعال منفصلة', 'السابقة + {{ge}} + ...', '[[eingekauft]]، [[angerufen]]'],
          ['4. أفعال غير منفصلة', 'بدون {{ge}}', '[[besucht]]، [[verstanden]]'],
          ['5. أفعال تنتهي بـ ieren', 'بدون {{ge}} + {{t}}', '[[studiert]]، [[telefoniert]]'],
          ['6. أفعال مختلطة', '{{ge}} + جذر متغير + {{t}}', '[[gebracht]]، [[gedacht]]، [[gewusst]]']
        ],
        search: false
      } },
      { h: '1 و 2: المنتظم وغير المنتظم' },
      { p: 'المنتظم سهل: [[ge]] + الجذر + [[t]] (أو [[et]] بعد [[t]] و[[d]] وبعض الحالات مثل [[öffnen]] : [[geöffnet]]). أما غير المنتظم فينتهي بـ [[en]]، وكثيرًا ما يتغير حرف العلة. هذه قائمة بأهم الأفعال غير المنتظمة:' },
      { table: {
        head: ['Infinitiv', 'Partizip II', 'المعنى'],
        rows: [
          ['[[essen]]', 'ge{{g}}essen', 'أكل'],
          ['[[sehen]]', 'gesehen', 'رأى'],
          ['[[lesen]]', 'gelesen', 'قرأ'],
          ['[[geben]]', 'gegeben', 'أعطى'],
          ['[[schlafen]]', 'geschlafen', 'نام'],
          ['[[waschen]]', 'gewaschen', 'غسل'],
          ['[[tragen]]', 'getragen', 'حمل، لبس'],
          ['[[trinken]]', 'getr{{u}}nken', 'شرب'],
          ['[[finden]]', 'gef{{u}}nden', 'وجد'],
          ['[[singen]]', 'ges{{u}}ngen', 'غنّى'],
          ['[[schreiben]]', 'geschr{{ie}}ben', 'كتب'],
          ['[[nehmen]]', 'gen{{o}}mmen', 'أخذ'],
          ['[[sprechen]]', 'gespr{{o}}chen', 'تكلّم'],
          ['[[helfen]]', 'geh{{o}}lfen', 'ساعد'],
          ['[[treffen]]', 'getr{{o}}ffen', 'قابل'],
          ['[[sitzen]]', 'ges{{e}}ssen', 'جلس'],
          ['[[liegen]]', 'gel{{e}}gen', 'استلقى'],
          ['[[stehen]]', 'gest{{a}}nden', 'وقف'],
          ['[[gehen]]', 'geg{{a}}ngen', 'ذهب'],
          ['[[ziehen]]', 'gez{{o}}gen', 'سحب']
        ],
        search: true
      } },
      { h: '3: الأفعال المنفصلة' },
      { p: 'السابقة المنفصلة مثل [[ein]]، [[an]]، [[auf]]، [[mit]]، [[ab]]، [[aus]]، [[zu]]، [[fern]] تبقى في البداية، ويدخل [[ge]] **بين** السابقة والفعل: [[einkaufen]] : [[eingekauft]]، [[anrufen]] : [[angerufen]]. الكل يُكتب كلمة واحدة.' },
      { table: {
        head: ['Infinitiv', 'Partizip II'],
        rows: [
          ['[[einkaufen]]', 'ein{{ge}}kauft'],
          ['[[aufmachen]]', 'auf{{ge}}macht'],
          ['[[abholen]]', 'ab{{ge}}holt'],
          ['[[anrufen]]', 'an{{ge}}rufen'],
          ['[[mitbringen]]', 'mit{{ge}}bracht'],
          ['[[fernsehen]]', 'fern{{ge}}sehen']
        ],
        search: false
      } },
      { h: '4: الأفعال غير المنفصلة' },
      { p: 'إذا بدأ الفعل بإحدى السوابق [[be-]]، [[ver-]]، [[er-]]، [[ent-]]، [[emp-]]، [[zer-]]، [[ge-]]، [[miss-]] فلا نضيف [[ge]] أبدًا. نبني اسم المفعول كالمنتظم أو غير المنتظم، لكن بدون [[ge]].' },
      { table: {
        head: ['Infinitiv', 'Partizip II', 'المعنى'],
        rows: [
          ['[[besuchen]]', '{{be}}sucht', 'زار'],
          ['[[bezahlen]]', '{{be}}zahlt', 'دفع'],
          ['[[verstehen]]', '{{ver}}standen', 'فهم'],
          ['[[vergessen]]', '{{ver}}gessen', 'نسي'],
          ['[[erzählen]]', '{{er}}zählt', 'حكى'],
          ['[[entschuldigen]]', '{{ent}}schuldigt', 'اعتذر، عذر'],
          ['[[empfehlen]]', '{{emp}}fohlen', 'نصح'],
          ['[[zerstören]]', '{{zer}}stört', 'دمّر'],
          ['[[gehören]]', '{{ge}}hört', 'انتمى، كان ملكًا لـ'],
          ['[[gefallen]]', '{{ge}}fallen', 'أعجب'],
          ['[[missverstehen]]', '{{miss}}verstanden', 'أساء الفهم']
        ],
        search: false
      } },
      { h: '5: الأفعال المنتهية بـ ieren' },
      { p: 'هذه الأفعال غالبًا من أصل أجنبي، ولا تأخذ [[ge]]: [[studieren]] : [[studiert]]، [[telefonieren]] : [[telefoniert]]، [[reparieren]] : [[repariert]]، [[fotografieren]] : [[fotografiert]]، [[funktionieren]] : [[funktioniert]].' },
      { h: '6: الأفعال المختلطة' },
      { p: 'عدد قليل من الأفعال يتغير جذرها مثل غير المنتظم، لكنها تنتهي بـ [[t]] مثل المنتظم. احفظها كما هي:' },
      { table: {
        head: ['Infinitiv', 'Partizip II', 'المعنى'],
        rows: [
          ['[[bringen]]', 'ge{{brach}}t', 'أحضر'],
          ['[[denken]]', 'ge{{dach}}t', 'فكّر'],
          ['[[wissen]]', 'ge{{wuss}}t', 'عرف (معلومة)'],
          ['[[kennen]]', 'ge{{kann}}t', 'عرف (شخصًا أو مكانًا)'],
          ['[[nennen]]', 'ge{{nann}}t', 'سمّى'],
          ['[[rennen]]', 'ge{{rann}}t', 'ركض بسرعة']
        ],
        search: false
      } },
      { ex: [
        ['Ich habe am Samstag im Supermarkt eingekauft.', 'تسوّقت يوم السبت في السوبرماركت.'],
        ['Wir haben gestern unsere Großeltern besucht.', 'زرنا جدّينا أمس.'],
        ['Hast du die Aufgabe verstanden?', 'هل فهمت المهمة؟'],
        ['Mein Bruder hat Informatik studiert.', 'درس أخي علوم الحاسوب.'],
        ['Sie hat mir ein Geschenk mitgebracht.', 'أحضرت لي هدية.'],
        ['Das habe ich nicht gewusst.', 'لم أكن أعرف ذلك.'],
        ['Der Film hat mir sehr gut gefallen.', 'أعجبني الفيلم كثيرًا.'],
        ['Hast du heute schon deine Mutter angerufen?', 'هل اتصلت بأمك اليوم؟'],
        ['Ich habe den ganzen Abend an dich gedacht.', 'فكّرت فيك طوال المساء.']
      ] },
      { warn: 'أخطاء شائعة: [[gestudiert]] و[[gebesucht]] و[[geverstanden]] كلها خاطئة. الصحيح: [[studiert]]، [[besucht]]، [[verstanden]]. وكذلك [[geeinkauft]] خطأ، والصحيح [[eingekauft]]: الـ[[ge]] في الوسط.' },
      { warn: 'لا تخلط بين [[gewusst]] و[[gekannt]]: [[Ich habe die Antwort gewusst.]] (معلومة) لكن [[Ich habe den Mann gekannt.]] (شخص). وانتبه: [[gedacht]] من [[denken]] وليس [[gedenkt]].' },
      { note: 'نصيحة للحفظ: تعلّم كل فعل جديد بثلاث كلمات، مثل [[trinken, trank, getrunken]] أو على الأقل [[trinken, hat getrunken]]. بهذا تعرف اسم المفعول والفعل المساعد معًا.' },
      { note: 'الخلاصة: منتظم [[ge...t]]، غير منتظم [[ge...en]]، منفصل [[ein-ge-...]]، غير منفصل وأفعال [[ieren]] بدون [[ge]]، مختلط [[ge...t]] مع تغيّر الجذر.' }
    ],
    ex: [
      { type: 'input', q: 'Ich habe heute im Supermarkt ___. (einkaufen)', a: ['eingekauft'], why: 'فعل منفصل: [[ge]] بين [[ein]] و[[kauft]].' },
      { type: 'choice', q: 'Wir haben am Sonntag unsere Oma ___.', opts: ['besucht', 'gebesucht', 'besuchen'], a: 'besucht', why: 'السابقة [[be]] غير منفصلة، إذن بدون [[ge]].' },
      { type: 'input', q: 'Sie hat drei Jahre in Berlin ___. (studieren)', a: ['studiert'], why: 'الأفعال المنتهية بـ [[ieren]] بدون [[ge]].' },
      { type: 'choice', q: 'Hast du an meinen Geburtstag ___?', opts: ['gedacht', 'gedenkt', 'gedachten'], a: 'gedacht', why: '[[denken]] فعل مختلط: [[gedacht]].' },
      { type: 'input', q: 'Ich habe leider seinen Namen ___. (vergessen)', a: ['vergessen'], why: '[[ver]] غير منفصلة، والفعل غير منتظم، فاسم المفعول يشبه المصدر: [[vergessen]].' },
      { type: 'choice', q: 'Er hat mir frische Blumen ___.', opts: ['gebracht', 'gebringt', 'gebrungen'], a: 'gebracht', why: '[[bringen]] فعل مختلط: [[gebracht]].' },
      { type: 'input', q: 'Wer hat heute Morgen ___? (anrufen)', a: ['angerufen'], why: 'منفصل وغير منتظم: [[an]] + [[ge]] + [[rufen]].' },
      { type: 'choice', q: 'Das habe ich wirklich nicht ___.', opts: ['gewusst', 'gewisst', 'gewissen'], a: 'gewusst', why: '[[wissen]] فعل مختلط: [[gewusst]].' },
      { type: 'order', words: ['habe', 'ich', 'Rechnung', 'die', 'bezahlt'], a: ['Ich habe die Rechnung bezahlt.', 'Die Rechnung habe ich bezahlt.'], ar: 'دفعت الفاتورة.' },
      { type: 'input', q: 'Habt ihr das Fenster ___? (aufmachen)', a: ['aufgemacht'], why: 'منفصل ومنتظم: [[auf]] + [[ge]] + [[macht]].' },
      { type: 'choice', q: 'Wir haben im Restaurant Fisch ___.', opts: ['gegessen', 'geesst', 'gegesst'], a: 'gegessen', why: '[[essen]] غير منتظم وله شكل خاص: [[gegessen]].' },
      { type: 'input', q: 'Die Waschmaschine hat gestern nicht ___. (funktionieren)', a: ['funktioniert'], why: 'فعل ينتهي بـ [[ieren]]: بدون [[ge]].' }
    ]
  },

  /* ================= 29: Präteritum der Modalverben ================= */
  {
    n: 29,
    id: 'praeteritum-modalverben',
    level: 'A2',
    group: 'Verben 2: Vergangenheit',
    de: 'Präteritum der Modalverben',
    ar: 'الماضي البسيط للأفعال الناقصة',
    blocks: [
      { p: 'الأفعال الناقصة ([[können]]، [[müssen]]، [[wollen]]، [[dürfen]]، [[sollen]]، [[mögen]]) نستعملها في الماضي بصيغة **[[Präteritum]]** في الكلام والكتابة معًا، تمامًا مثل [[sein]] و[[haben]]. الـ[[Perfekt]] منها نادر وثقيل.' },
      { h: 'كيف نبنيها؟' },
      { p: 'نأخذ الجذر **بدون الـ Umlaut** ونضيف [[te]] ثم نهاية الشخص: [[können]] يصبح [[konnte]]، [[müssen]] يصبح [[musste]]. لاحظ أن [[mögen]] يصبح [[mochte]] بتغيير [[g]] إلى [[ch]].' },
      { table: {
        head: ['', 'können', 'müssen', 'dürfen', 'wollen', 'sollen', 'mögen'],
        rows: [
          ['[[ich]]', 'konn{{te}}', 'muss{{te}}', 'durf{{te}}', 'woll{{te}}', 'soll{{te}}', 'moch{{te}}'],
          ['[[du]]', 'konn{{test}}', 'muss{{test}}', 'durf{{test}}', 'woll{{test}}', 'soll{{test}}', 'moch{{test}}'],
          ['[[er / sie / es]]', 'konn{{te}}', 'muss{{te}}', 'durf{{te}}', 'woll{{te}}', 'soll{{te}}', 'moch{{te}}'],
          ['[[wir]]', 'konn{{ten}}', 'muss{{ten}}', 'durf{{ten}}', 'woll{{ten}}', 'soll{{ten}}', 'moch{{ten}}'],
          ['[[ihr]]', 'konn{{tet}}', 'muss{{tet}}', 'durf{{tet}}', 'woll{{tet}}', 'soll{{tet}}', 'moch{{tet}}'],
          ['[[sie / Sie]]', 'konn{{ten}}', 'muss{{ten}}', 'durf{{ten}}', 'woll{{ten}}', 'soll{{ten}}', 'moch{{ten}}']
        ],
        search: false
      } },
      { note: 'كما في [[war]] و[[hatte]]: صيغة [[ich]] وصيغة [[er / sie / es]] متطابقتان: [[ich konnte]] و[[er konnte]].' },
      { h: 'möchten في الماضي' },
      { p: 'الفعل [[möchten]] (أرغب، أودّ) ليس له [[Präteritum]] خاص به. للكلام عن رغبة في الماضي نستعمل **[[wollte]]**: اليوم [[Ich möchte einen Kaffee.]] وأمس [[Ich wollte einen Kaffee.]]' },
      { h: 'ترتيب الجملة' },
      { p: 'القاعدة نفسها كما في الحاضر: الفعل الناقص المصرَّف في المكان الثاني، والمصدر في آخر الجملة: [[Ich konnte gestern nicht kommen.]]' },
      { ex: [
        ['Ich konnte letzte Nacht nicht schlafen.', 'لم أستطع النوم الليلة الماضية.'],
        ['Wir mussten zwei Stunden im Stau warten.', 'اضطررنا أن ننتظر ساعتين في الزحام.'],
        ['Als Kind wollte ich Pilotin werden.', 'عندما كنت طفلة كنت أريد أن أصبح طيارة.'],
        ['Durftest du früher abends allein ausgehen?', 'هل كان مسموحًا لك في الماضي أن تخرج وحدك مساءً؟'],
        ['Du solltest doch Milch kaufen!', 'كان يجب عليك أن تشتري حليبًا!'],
        ['Früher mochte ich keinen Kaffee.', 'في الماضي لم أكن أحب القهوة.'],
        ['Mein Sohn wollte gestern unbedingt ins Schwimmbad.', 'ابني أراد أمس بشدة أن يذهب إلى المسبح.'],
        ['Konntet ihr die Adresse finden?', 'هل استطعتم إيجاد العنوان؟']
      ] },
      { warn: 'انتبه جدًا للـ Umlaut: [[ich konnte]] (استطعت، ماضٍ) يختلف عن [[ich könnte]] (أستطيع ربما، صيغة احتمال). وكذلك [[musste]] (اضطررت) غير [[müsste]] (ينبغي أن). في الماضي **لا** نكتب نقطتين على حرف العلة.' },
      { warn: 'خطأ شائع: [[Gestern ich musste arbeiten.]] الفعل المصرَّف يجب أن يكون في المكان الثاني: [[Gestern musste ich arbeiten.]] ولا تنسَ وضع المصدر في النهاية، وليس بعد الفعل الناقص مباشرة.' },
      { note: 'الخلاصة: جذر بدون Umlaut + [[te]] + نهاية. [[möchten]] في الماضي = [[wollte]]. نستعمل [[Präteritum]] للأفعال الناقصة في الكلام والكتابة.' }
    ],
    ex: [
      { type: 'choice', q: 'Gestern ___ ich nicht einschlafen.', opts: ['konnte', 'könnte', 'kann'], a: 'konnte', why: 'كلمة [[gestern]] تدل على الماضي، و[[Präteritum]] بدون Umlaut: [[konnte]].' },
      { type: 'input', q: 'Wir ___ am Samstag arbeiten. (müssen, Präteritum)', a: ['mussten'], why: 'مع [[wir]]: [[muss]] + [[ten]] = [[mussten]].' },
      { type: 'input', q: 'Als Kind ___ ich Polizist werden. (wollen, Präteritum)', a: ['wollte'], why: 'مع [[ich]]: [[wollte]] بدون نهاية إضافية.' },
      { type: 'choice', q: '___ du als Kind lange fernsehen?', opts: ['Durftest', 'Durfte', 'Dürftest'], a: 'Durftest', why: 'مع [[du]] النهاية [[test]]، وبدون Umlaut في الماضي.' },
      { type: 'input', q: 'Ihr ___ doch um acht Uhr hier sein! (sollen, Präteritum)', a: ['solltet'], why: 'مع [[ihr]] النهاية [[tet]]: [[solltet]].' },
      { type: 'choice', q: 'Meine Kinder ___ früher keinen Spinat.', opts: ['mochten', 'mochte', 'möchten'], a: 'mochten', why: '[[meine Kinder]] جمع، و[[mögen]] في الماضي: [[mochten]].' },
      { type: 'order', words: ['konnte', 'den', 'Bus', 'ich', 'nicht', 'finden'], a: ['Ich konnte den Bus nicht finden.', 'Den Bus konnte ich nicht finden.'], ar: 'لم أستطع إيجاد الحافلة.' },
      { type: 'choice', q: 'Gestern ___ ich Pizza essen, aber das Restaurant war zu. (möchten)', opts: ['wollte', 'möchtete', 'möchte'], a: 'wollte', why: '[[möchten]] ليس له ماضٍ خاص، نستعمل [[wollte]].' },
      { type: 'input', q: 'Er ___ nicht kommen, er war krank. (können, Präteritum)', a: ['konnte'], why: 'مع [[er]]: [[konnte]]، مثل صيغة [[ich]].' },
      { type: 'order', words: ['musstest', 'warum', 'du', 'früh', 'so', 'gehen'], a: ['Warum musstest du so früh gehen?'], ar: 'لماذا اضطررت أن تذهب مبكرًا هكذا؟' }
    ]
  },

  /* ================= 30: Zeitengebrauch ================= */
  {
    n: 30,
    id: 'zeitengebrauch-perfekt-praeteritum',
    level: 'A2',
    group: 'Verben 2: Vergangenheit',
    de: 'Zeitengebrauch: Perfekt oder Präteritum?',
    ar: 'استعمال الأزمنة: Perfekt أم Präteritum؟',
    blocks: [
      { p: 'في الألمانية زمنان أساسيان للماضي: [[Perfekt]] و[[Präteritum]]. المعنى تقريبًا واحد، والفرق الأكبر هو **في أي موقف** نستعمل كل واحد منهما: في الكلام أم في الكتابة.' },
      { h: 'القاعدة الأساسية' },
      { table: {
        head: ['الموقف', 'الزمن المفضّل', 'مثال'],
        rows: [
          ['الكلام اليومي، الرسائل القصيرة، البريد الشخصي', '[[Perfekt]]', '[[Ich habe gestern einen Kuchen gebacken.]]'],
          ['الروايات، القصص، الحكايات، الأخبار، التقارير', '[[Präteritum]]', '[[Die Frau öffnete die Tür und ging hinaus.]]'],
          ['[[sein]] و[[haben]] في كل المواقف', '[[Präteritum]]', '[[Ich war müde.]] [[Wir hatten Glück.]]'],
          ['الأفعال الناقصة في كل المواقف', '[[Präteritum]]', '[[Ich musste lange warten.]]'],
          ['[[es gibt]] في الماضي', '[[Präteritum]]', '[[Es gab keinen Platz mehr.]]']
        ],
        search: false
      } },
      { p: 'لذلك في محادثة عادية نخلط الزمنين بشكل طبيعي: [[Ich war gestern in der Stadt und habe ein Kleid gekauft.]] الجزء الأول [[Präteritum]] لأنه [[sein]]، والثاني [[Perfekt]] لأنه فعل عادي.' },
      { note: 'بعض الأفعال الشائعة الأخرى نسمعها كثيرًا بالـ[[Präteritum]] في الكلام أيضًا، مثل [[wissen]]: [[Ich wusste das nicht.]] لكن إذا لم تكن متأكدًا، استعمل [[Perfekt]] لكل الأفعال ما عدا [[sein]] و[[haben]] والأفعال الناقصة.' },
      { h: 'كلمات الزمن الماضي' },
      { table: {
        head: ['Ausdruck', 'المعنى'],
        rows: [
          ['[[gestern]]', 'أمس'],
          ['[[vorgestern]]', 'أول أمس'],
          ['[[gestern Abend]]', 'مساء أمس'],
          ['[[letzte Woche]]', 'الأسبوع الماضي'],
          ['[[letzten Monat]]', 'الشهر الماضي'],
          ['[[letztes Jahr]]', 'العام الماضي'],
          ['[[vor zwei Jahren]]', 'قبل سنتين'],
          ['[[vor einer Woche]]', 'قبل أسبوع'],
          ['[[vor einem Monat]]', 'قبل شهر'],
          ['[[früher]]', 'في الماضي، سابقًا'],
          ['[[damals]]', 'في ذلك الوقت'],
          ['[[neulich]]', 'مؤخرًا، قبل أيام'],
          ['[[im Jahr 2015]] / [[2015]]', 'في عام 2015']
        ],
        search: false
      } },
      { p: 'كلمة [[letzt-]] تأخذ نهاية حسب جنس الاسم: [[letzte Woche]] (مؤنث)، [[letzten Monat]] (مذكر)، [[letztes Jahr]] (محايد). وبعد [[vor]] بمعنى "قبل" يأتي الاسم في حالة الجر [[Dativ]]: [[vor einem Tag]]، [[vor einer Stunde]]، [[vor drei Tagen]] (لاحظ [[n]] في الجمع).' },
      { ex: [
        ['Was hast du gestern Abend gemacht?', 'ماذا فعلت مساء أمس؟'],
        ['Letzte Woche war ich krank und konnte nicht arbeiten.', 'الأسبوع الماضي كنت مريضًا ولم أستطع العمل.'],
        ['Vor fünf Jahren bin ich nach Deutschland gekommen.', 'قبل خمس سنوات جئت إلى ألمانيا.'],
        ['Damals gab es in unserem Dorf kein Internet.', 'في ذلك الوقت لم يكن هناك إنترنت في قريتنا.'],
        ['Letztes Jahr haben wir einen Deutschkurs gemacht.', 'في العام الماضي أخذنا دورة ألمانية.'],
        ['Früher hatte mein Opa eine Bäckerei.', 'في الماضي كان لجدي مخبز.'],
        ['Neulich habe ich eine alte Freundin getroffen.', 'قابلت مؤخرًا صديقة قديمة.'],
        ['Der König lebte in einem großen Schloss.', 'كان الملك يعيش في قصر كبير. (أسلوب الحكاية)']
      ] },
      { warn: 'المتعلمون العرب يترجمون "قبل" أحيانًا بـ [[bevor]] أو [[seit]]. للزمن الماضي نقول [[vor]]: [[vor zwei Jahren]] (قبل سنتين). أما [[seit zwei Jahren]] فمعناها "منذ سنتين" والحدث ما زال مستمرًا: [[Ich wohne seit zwei Jahren hier.]]' },
      { warn: 'لا تقل [[letzte Monat]] أو [[letzte Jahr]]. النهاية تتبع الجنس: [[der Monat]] : [[letzten Monat]]، [[das Jahr]] : [[letztes Jahr]]، [[die Woche]] : [[letzte Woche]].' },
      { note: 'الخلاصة: في الكلام [[Perfekt]]، إلا [[sein]] و[[haben]] والأفعال الناقصة و[[es gab]] فهي [[Präteritum]]. في القصص والنصوص المكتوبة [[Präteritum]]. "قبل مدة" = [[vor]] + [[Dativ]].' }
    ],
    ex: [
      { type: 'choice', q: 'Was hast du am Wochenende ___?', opts: ['gemacht', 'machtest', 'machte'], a: 'gemacht', why: 'مع [[hast]] نحتاج [[Partizip II]]: [[gemacht]]. وفي الكلام نفضّل [[Perfekt]].' },
      { type: 'input', q: 'Vor zwei Jahren ___ wir noch in Aleppo. (sein, Präteritum)', a: ['waren'], why: '[[sein]] نستعمله بالـ[[Präteritum]] حتى في الكلام، ومع [[wir]]: [[waren]].' },
      { type: 'choice', q: 'Ich bin ___ Woche nach Bonn gefahren.', opts: ['letzte', 'letzten', 'letztes'], a: 'letzte', why: '[[die Woche]] مؤنث، إذن [[letzte Woche]].' },
      { type: 'choice', q: 'Ich habe ___ einer Stunde gegessen.', opts: ['vor', 'seit', 'bevor'], a: 'vor', why: '"قبل ساعة" لحدث انتهى = [[vor einer Stunde]].' },
      { type: 'input', q: 'Früher ___ es in unserer Straße kein Kino. (geben, Präteritum)', a: ['gab'], why: 'الماضي من [[es gibt]] هو [[es gab]].' },
      { type: 'choice', q: 'Ich ___ gestern nicht kommen, ich war krank.', opts: ['konnte', 'kann', 'könnte'], a: 'konnte', why: 'الأفعال الناقصة في الماضي بالـ[[Präteritum]]، وبدون Umlaut.' },
      { type: 'choice', q: 'Bist du ___ Jahr in Urlaub gefahren?', opts: ['letztes', 'letzte', 'letzten'], a: 'letztes', why: '[[das Jahr]] محايد، إذن [[letztes Jahr]].' },
      { type: 'order', words: ['vor', 'ich', 'Jahren', 'bin', 'drei', 'gekommen', 'Deutschland', 'nach'], a: ['Ich bin vor drei Jahren nach Deutschland gekommen.', 'Vor drei Jahren bin ich nach Deutschland gekommen.'], ar: 'جئت إلى ألمانيا قبل ثلاث سنوات.' },
      { type: 'input', q: 'Ich habe ___ Monat eine neue Wohnung gefunden. (letzt-)', a: ['letzten'], why: '[[der Monat]] مذكر، وفي هذا التعبير: [[letzten Monat]].' },
      { type: 'choice', q: 'Im Märchen: Die alte Frau ___ langsam die Tür.', opts: ['öffnete', 'öffnet', 'geöffnet'], a: 'öffnete', why: 'في الحكايات والقصص المكتوبة نستعمل [[Präteritum]]: [[öffnete]].' },
      { type: 'order', words: ['gestern', 'was', 'ihr', 'habt', 'gemacht', 'Abend'], a: ['Was habt ihr gestern Abend gemacht?'], ar: 'ماذا فعلتم مساء أمس؟' }
    ]
  },

  /* ================= 31: Reflexive und reziproke Verben ================= */
  {
    n: 31,
    id: 'reflexive-verben',
    level: 'A2',
    group: 'Verben 2: Vergangenheit',
    de: 'Reflexive und reziproke Verben',
    ar: 'الأفعال الانعكاسية والتبادلية',
    blocks: [
      { p: 'الفعل الانعكاسي هو فعل يعود فيه الحدث على الفاعل نفسه، مثل "اغتسل" أي "غسل نفسه". في الألمانية نحتاج إلى **ضمير انعكاسي** مثل [[mich]] أو [[sich]]: [[Ich wasche mich.]] بعض الأفعال تأتي دائمًا مع هذا الضمير حتى لو لم يكن له معنى واضح بالعربية، مثل [[sich freuen]] (فرح).' },
      { h: 'الضمائر الانعكاسية' },
      { table: {
        head: ['', 'Akkusativ', 'Dativ'],
        rows: [
          ['[[ich]]', '{{mich}}', '{{mir}}'],
          ['[[du]]', '{{dich}}', '{{dir}}'],
          ['[[er / sie / es]]', '{{sich}}', '{{sich}}'],
          ['[[wir]]', '{{uns}}', '{{uns}}'],
          ['[[ihr]]', '{{euch}}', '{{euch}}'],
          ['[[sie / Sie]]', '{{sich}}', '{{sich}}']
        ],
        search: false
      } },
      { note: 'الضمير [[sich]] يُستعمل فقط مع الغائب [[er]]، [[sie]]، [[es]]، [[sie]] الجمع، و[[Sie]] للاحترام. ولا يُكتب [[sich]] بحرف كبير حتى مع [[Sie]]: [[Setzen Sie sich bitte!]]' },
      { h: 'أفعال انعكاسية مهمة' },
      { table: {
        head: ['Verb', 'المعنى', 'Beispiel'],
        rows: [
          ['[[sich waschen]]', 'اغتسل', '[[Ich wasche mich jeden Morgen.]]'],
          ['[[sich freuen auf]]', 'تطلّع بفرح إلى (المستقبل)', '[[Wir freuen uns auf die Ferien.]]'],
          ['[[sich freuen über]]', 'فرح بـ (الحاضر أو الماضي)', '[[Sie freut sich über die Blumen.]]'],
          ['[[sich setzen]]', 'جلس', '[[Setz dich doch!]]'],
          ['[[sich treffen mit]]', 'التقى بـ', '[[Ich treffe mich heute mit Samir.]]'],
          ['[[sich beeilen]]', 'أسرع', '[[Beeil dich, der Bus kommt!]]'],
          ['[[sich ausruhen]]', 'استراح', '[[Ich ruhe mich am Sonntag aus.]]'],
          ['[[sich anziehen]]', 'لبس ثيابه', '[[Die Kinder ziehen sich an.]]'],
          ['[[sich interessieren für]]', 'اهتمّ بـ', '[[Interessierst du dich für Sport?]]'],
          ['[[sich fühlen]]', 'شعر', '[[Ich fühle mich heute nicht gut.]]'],
          ['[[sich erinnern an]]', 'تذكّر', '[[Erinnerst du dich an mich?]]'],
          ['[[sich ärgern über]]', 'انزعج من', '[[Er ärgert sich über den Lärm.]]'],
          ['[[sich vorstellen]]', 'عرّف بنفسه', '[[Darf ich mich vorstellen?]]']
        ],
        search: true
      } },
      { h: 'مكان الضمير في الجملة' },
      { p: 'يأتي الضمير الانعكاسي عادة **بعد الفعل المصرَّف مباشرة**: [[Ich freue mich.]] وإذا كان الفاعل ضميرًا وجاء بعد الفعل، يأتي الضمير الانعكاسي بعده: [[Morgen treffe ich mich mit Lina.]] وفي الـ[[Perfekt]] نستعمل [[haben]]: [[Ich habe mich sehr gefreut.]]' },
      { h: 'الضمير في Dativ: ich wasche mir die Hände' },
      { p: 'إذا كان في الجملة **مفعول به آخر** في حالة النصب (مثل جزء من الجسم أو ملابس)، يصبح الضمير الانعكاسي في حالة **[[Dativ]]**. الفرق يظهر فقط مع [[ich]] و[[du]]: [[Ich wasche mich.]] لكن [[Ich wasche mir die Hände.]]' },
      { table: {
        head: ['بدون مفعول آخر (Akkusativ)', 'مع مفعول آخر (Dativ)'],
        rows: [
          ['[[Ich wasche mich.]]', '[[Ich wasche mir die Haare.]]'],
          ['[[Du ziehst dich an.]]', '[[Du ziehst dir die Jacke an.]]'],
          ['[[Ich kämme mich.]]', '[[Ich putze mir die Zähne.]]']
        ],
        search: false
      } },
      { h: 'الأفعال التبادلية (reziprok)' },
      { p: 'بعض الأفعال مع فاعل جمع ([[wir]]، [[ihr]]، [[sie]]) تعبّر عن فعل متبادل، أي "بعضهم بعضًا": [[Wir kennen uns seit zehn Jahren.]] (نعرف بعضنا منذ عشر سنوات). من هذه الأفعال: [[sich kennen]]، [[sich lieben]]، [[sich treffen]]، [[sich sehen]]، [[sich streiten]]، [[sich verstehen]]، [[sich helfen]].' },
      { ex: [
        ['Ich freue mich sehr auf deinen Besuch.', 'أنا متشوق جدًا لزيارتك.'],
        ['Setzen Sie sich bitte!', 'تفضل بالجلوس من فضلك!'],
        ['Wir treffen uns um sieben vor dem Kino.', 'نلتقي في السابعة أمام السينما.'],
        ['Ich habe mich über deine Nachricht gefreut.', 'فرحت برسالتك.'],
        ['Kannst du dich an seinen Namen erinnern?', 'هل تستطيع أن تتذكر اسمه؟'],
        ['Wasch dir bitte die Hände vor dem Essen!', 'اغسل يديك قبل الأكل من فضلك!'],
        ['Mein Vater rasiert sich jeden Morgen.', 'يحلق أبي ذقنه كل صباح.'],
        ['Nadia und Karim lieben sich sehr.', 'نادية وكريم يحبان بعضهما كثيرًا.'],
        ['Meine Geschwister streiten sich oft.', 'إخوتي يتشاجرون كثيرًا.'],
        ['Wir haben uns im Deutschkurs kennengelernt.', 'تعارفنا في دورة اللغة الألمانية.']
      ] },
      { warn: 'خطأ شائع: نسيان الضمير لأن الفعل بالعربية لا يحتاجه: [[Ich freue auf das Wochenende.]] خطأ. الصحيح: [[Ich freue mich auf das Wochenende.]] احفظ دائمًا الفعل مع [[sich]].' },
      { warn: 'خطأ آخر: استعمال [[sich]] مع كل الأشخاص: [[Ich wasche sich.]] خطأ. الضمير يتغير مع الفاعل: [[ich wasche mich]]، [[du wäschst dich]]، [[wir waschen uns]]. وبالعربية نقول "يدي" لكن بالألمانية نستعمل أداة التعريف مع الضمير: [[Ich wasche mir die Hände.]] وليس [[Ich wasche meine Hände.]] في الأسلوب المعتاد.' },
      { note: 'بعض الأفعال تكون انعكاسية أو عادية حسب المعنى: [[Ich wasche das Auto.]] (أغسل السيارة) و[[Ich wasche mich.]] (أغتسل). إذا كان الفعل يقع على شخص أو شيء آخر، لا نحتاج إلى ضمير انعكاسي.' },
      { note: 'الخلاصة: الضمائر [[mich, dich, sich, uns, euch, sich]]. مع مفعول آخر: [[mir, dir]]. الـ[[Perfekt]] مع [[haben]]. الأفعال التبادلية مع الجمع بمعنى "بعضهم بعضًا".' }
    ],
    ex: [
      { type: 'choice', q: 'Ich freue ___ auf das Wochenende.', opts: ['mich', 'mir', 'sich'], a: 'mich', why: 'مع [[ich]] وبدون مفعول آخر: [[mich]].' },
      { type: 'input', q: 'Setz ___ bitte, das Essen ist fertig! (du)', a: ['dich'], why: 'الأمر لـ [[du]] بدون مفعول آخر: [[dich]].' },
      { type: 'choice', q: 'Wir treffen ___ morgen um zehn Uhr.', opts: ['uns', 'euch', 'sich'], a: 'uns', why: 'مع [[wir]] الضمير الانعكاسي [[uns]].' },
      { type: 'input', q: 'Vor dem Essen wasche ich ___ die Hände.', a: ['mir'], why: 'يوجد مفعول آخر [[die Hände]]، إذن [[Dativ]]: [[mir]].' },
      { type: 'choice', q: 'Habt ihr ___ schon angezogen?', opts: ['euch', 'sich', 'uns'], a: 'euch', why: 'مع [[ihr]] الضمير [[euch]].' },
      { type: 'input', q: 'Mein Bruder putzt ___ jeden Abend die Zähne.', a: ['sich'], why: 'مع [[er]] الضمير هو [[sich]] في النصب والجر.' },
      { type: 'choice', q: 'Ali und Lina kennen ___ seit der Schule.', opts: ['sich', 'uns', 'ihnen'], a: 'sich', why: 'فعل تبادلي مع فاعل جمع غائب: [[sich]] (بعضهما بعضًا).' },
      { type: 'order', words: ['freue', 'mich', 'ich', 'sehr', 'Geschenk', 'über', 'das'], a: ['Ich freue mich sehr über das Geschenk.', 'Über das Geschenk freue ich mich sehr.'], ar: 'أنا فرح جدًا بالهدية.' },
      { type: 'choice', q: 'Du musst ___ beeilen, der Zug fährt gleich ab.', opts: ['dich', 'dir', 'sich'], a: 'dich', why: '[[sich beeilen]] بدون مفعول آخر، ومع [[du]]: [[dich]].' },
      { type: 'input', q: 'Zieh ___ die Jacke an, es ist kalt! (du)', a: ['dir'], why: 'يوجد مفعول آخر [[die Jacke]]، إذن [[Dativ]]: [[dir]].' },
      { type: 'order', words: ['haben', 'uns', 'wir', 'gestern', 'getroffen', 'im', 'Park'], a: ['Wir haben uns gestern im Park getroffen.', 'Gestern haben wir uns im Park getroffen.', 'Im Park haben wir uns gestern getroffen.'], ar: 'التقينا أمس في الحديقة.' },
      { type: 'choice', q: 'Die zwei Brüder streiten ___ fast jeden Tag.', opts: ['sich', 'ihnen', 'uns'], a: 'sich', why: 'فعل تبادلي مع [[sie]] جمع: [[sich streiten]].' }
    ]
  }

);
