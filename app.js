/* أبطال الحروف - بيانات المحتوى + أدوات اللغة (تعمل في المتصفح وفي Node) */
(function (root) {
  'use strict';

  var VOWELS = /[\u064B-\u0650]/;           // فتحة ضمة كسرة وتنوين
  var DIAC = /[\u064B-\u065F\u0670\u0640]/;  // كل التشكيل والتطويل

  // الحروف: [الحرف, الاسم, الكلمة, الصورة]
  var LETTERS = [
    ['ا', 'أَلِف', 'أَرْنَب', '🐰'], ['ب', 'بَاء', 'بَطَّة', '🦆'], ['ت', 'تَاء', 'تُفَّاح', '🍎'],
    ['ث', 'ثَاء', 'ثَعْلَب', '🦊'], ['ج', 'جِيم', 'جَمَل', '🐪'], ['ح', 'حَاء', 'حِصَان', '🐴'],
    ['خ', 'خَاء', 'خَرُوف', '🐑'], ['د', 'دَال', 'دُبّ', '🐻'], ['ذ', 'ذَال', 'ذُرَة', '🌽'],
    ['ر', 'رَاء', 'رِيشَة', '🪶'], ['ز', 'زَاي', 'زَهْرَة', '🌸'], ['س', 'سِين', 'سَمَكَة', '🐟'],
    ['ش', 'شِين', 'شَمْس', '☀️'], ['ص', 'صَاد', 'صَقْر', '🦅'], ['ض', 'ضَاد', 'ضِفْدَع', '🐸'],
    ['ط', 'طَاء', 'طَائِرَة', '✈️'], ['ظ', 'ظَاء', 'ظَرْف', '✉️'], ['ع', 'عَيْن', 'عُصْفُور', '🐦'],
    ['غ', 'غَيْن', 'غَيْمَة', '☁️'], ['ف', 'فَاء', 'فِيل', '🐘'], ['ق', 'قَاف', 'قِطَّة', '🐱'],
    ['ك', 'كَاف', 'كِتَاب', '📖'], ['ل', 'لَام', 'لَيْمُون', '🍋'], ['م', 'مِيم', 'مَوْزَة', '🍌'],
    ['ن', 'نُون', 'نَجْمَة', '⭐'], ['هـ', 'هَاء', 'هِلَال', '🌙'], ['و', 'وَاو', 'وَرْدَة', '🌹'],
    ['ي', 'يَاء', 'يَد', '✋']
  ];

  var WORDS = [
    ['مَدْرَسَة', '🏫'], ['حَدِيقَة', '🌳'], ['مَكْتَبَة', '📚'], ['سَيَّارَة', '🚗'],
    ['بُرْتُقَالَة', '🍊'], ['شَجَرَة', '🌲'], ['فَرَاشَة', '🦋'], ['قَمَر', '🌙'],
    ['كُرَة', '⚽'], ['دَرَّاجَة', '🚲'], ['طَاوِلَة', '🍽️'], ['نَافِذَة', '🪟'],
    ['مِظَلَّة', '☂️'], ['سَفِينَة', '⛵'], ['زَرَافَة', '🦒'], ['حَاسُوب', '💻']
  ];

  var SENTENCES = [
    ['أَنَا أُحِبُّ القِرَاءَة', '📖'], ['الشَّمْسُ جَمِيلَة', '☀️'], ['القِطَّةُ تَشْرَبُ الحَلِيب', '🐱'],
    ['ذَهَبَ الوَلَدُ إِلَى المَدْرَسَة', '🎒'], ['الطَّائِرُ يَطِيرُ فِي السَّمَاء', '🕊️'], ['أُحِبُّ أُمِّي وَأَبِي', '🤍'],
    ['العُصْفُورُ يُغَرِّدُ عَلَى الشَّجَرَة', '🐦'], ['نَلْعَبُ مَعًا فِي الحَدِيقَة', '🛝'], ['السَّمَكَةُ تَسْبَحُ فِي البَحْر', '🐠'],
    ['القَمَرُ يُضِيءُ اللَّيْل', '🌙'], ['أَنَا أَكْتُبُ بِالقَلَم', '✏️'], ['الفِيلُ كَبِيرٌ وَقَوِيّ', '🐘'],
    ['يَنْمُو الزَّهْرُ فِي الرَّبِيع', '🌷'], ['أَرْسُمُ بَيْتًا جَمِيلًا', '🏠'], ['الكِتَابُ صَدِيقِي', '📘'],
    ['أَنَا بَطَلُ القِرَاءَة', '🦸']
  ];

  var PHRASES2 = [
    'سَمَاءٌ زَرْقَاء','وَرْدَةٌ حَمْرَاء','قِطَّةٌ صَغِيرَة','كِتَابٌ جَدِيد',
    'بَيْتٌ كَبِير','شَمْسٌ سَاطِعَة','قَمَرٌ مُنِير','وَلَدٌ نَشِيط',
    'بِنْتٌ لَطِيفَة','مَاءٌ بَارِد','حَدِيقَةٌ جَمِيلَة','طَائِرٌ صَغِير',
    'سَيَّارَةٌ سَرِيعَة','شَجَرَةٌ عَالِيَة','تُفَّاحَةٌ حُلْوَة','نَهْرٌ طَوِيل'
  ];
  var LONG = [
    'ذَهَبَ أَحْمَدُ مَعَ أَبِيهِ إِلَى الحَدِيقَةِ الكَبِيرَة',
    'تُحِبُّ سَارَةُ أَنْ تَقْرَأَ قِصَّةً جَمِيلَةً كُلَّ لَيْلَة',
    'يَلْعَبُ الأَطْفَالُ كُرَةَ القَدَمِ فِي السَّاحَةِ بَعْدَ المَدْرَسَة',
    'فِي الصَّبَاحِ تُشْرِقُ الشَّمْسُ وَتَسْتَيْقِظُ الطُّيُورُ',
    'اشْتَرَتْ أُمِّي تُفَّاحًا أَحْمَرَ وَبُرْتُقَالًا حُلْوًا مِنَ السُّوق',
    'يَسْبَحُ الدُّلْفِينُ الذَّكِيُّ فِي المَاءِ الأَزْرَقِ مَعَ أَصْدِقَائِهِ',
    'نَرْسُمُ لَوْحَةً جَمِيلَةً بِأَلْوَانٍ زَاهِيَةٍ فِي حِصَّةِ الفَنّ',
    'يُسَاعِدُ الوَلَدُ جَدَّهُ فِي سَقْيِ الأَشْجَارِ كُلَّ صَبَاح',
    'تَطِيرُ الطَّائِرَةُ عَالِيًا فَوْقَ الغُيُومِ البَيْضَاء',
    'نُحَافِظُ عَلَى نَظَافَةِ المَدْرَسَةِ وَنُسَاعِدُ بَعْضَنَا',
    'أُحِبُّ أَنْ أَتَعَلَّمَ كُلَّ يَوْمٍ شَيْئًا جَدِيدًا',
    'يَقِفُ القَمَرُ فِي السَّمَاءِ وَحَوْلَهُ نُجُومٌ كَثِيرَة'
  ];
  var STORIES = [
    'اسْتَيْقَظَ سَالِمٌ مُبَكِّرًا وَلَبِسَ مَلَابِسَهُ وَذَهَبَ إِلَى المَدْرَسَة',
    'رَأَيْتُ قِطَّةً صَغِيرَةً فِي الحَدِيقَة فَأَعْطَيْتُهَا الحَلِيبَ وَفَرِحَتْ كَثِيرًا',
    'نَزَلَ المَطَرُ فِي الصَّبَاح فَفَتَحَتْ لَيْلَى مِظَلَّتَهَا وَمَشَتْ بِسُرُور',
    'زَرَعَ جَدِّي شَجَرَةً فِي البَيْت وَسَقَاهَا كُلَّ يَوْمٍ حَتَّى كَبُرَتْ',
    'قَرَأَتْ مَرْيَمُ كِتَابًا عَنِ الفَضَاءِ وَحَلُمَتْ أَنْ تَصِيرَ رَائِدَةَ فَضَاء',
    'ذَهَبْنَا إِلَى البَحْرِ مَعَ العَائِلَةِ وَبَنَيْنَا قَلْعَةً مِنَ الرَّمْلِ'
  ];

  // عبارات تشجيع وتوجيه (تُسجَّل صوتيًا)
  var PHRASES = {
    welcome: 'أَهْلًا يَا بَطَل! أَنَا مُسَاعِدَتُكَ بِالذَّكَاءِ الاِصْطِنَاعِيّ، هَيَّا نَقْرَأ مَعًا',
    great1: 'أَحْسَنْت! قِرَاءَةٌ رَائِعَة',
    great2: 'مُمْتَاز يَا بَطَل!',
    great3: 'مَا شَاءَ الله! أَنْتَ مُبْدِع',
    retry1: 'قَرِيب جِدًّا! نُجَرِّب مَرَّةً ثَانِيَة',
    retry2: 'لَا بَأْس، اِسْمَع الكَلِمَة ثُمَّ أَعِد',
    together: 'هَيَّا نَقْرَأ مَعًا، اِسْمَعْنِي ثُمَّ كَرِّر',
    listen: 'اِسْمَع جَيِّدًا',
    yourTurn: 'دَوْرُك الآن، اِضْغَط عَلَى المِيكْرُوفُون وَاقْرَأ',
    levelDone: 'فُزْتَ بِالمُسْتَوَى! البَوَّابَةُ تُفْتَح',
    worldDone: 'أَنْهَيْتَ العَالَم! أَنْتَ بَطَلٌ حَقِيقِيّ',
    pick: 'اِسْمَع، ثُمَّ اخْتَر الكَلِمَةَ الصَّحِيحَة',
    build: 'رَكِّبِ الكَلِمَةَ مِنْ مَقَاطِعِهَا',
    order: 'رَتِّبِ الكَلِمَاتِ لِتَصِيرَ جُمْلَةً',
    hunt: 'اِصْطَدِ الحَرْفَ المَطْلُوب',
    tryAgain: 'قَرِيب، اِسْمَع وَجَرِّب مَرَّةً أُخْرَى',
    mapIntro: 'اِخْتَر مُسْتَوًى مِنَ الخَرِيطَة، وَأَنَا مَعَكَ فِي كُلِّ خُطْوَة',
    gateIntro: 'اِسْمَعْنِي أَوَّلًا، ثُمَّ اِقْرَأ أَنْتَ',
    micHelp: 'لَمْ أَسْمَعْكَ جَيِّدًا. قَرِّبِ الهَاتِفَ مِنْ فَمِكَ وَجَرِّب مَرَّةً أُخْرَى',
    micDenied: 'أَحْتَاجُ إِذْنَ المِيكْرُوفُون. اِضْغَطْ عَلَى القُفْلِ بِجَانِبِ العُنْوَانِ وَاخْتَرْ السَّمَاح',
    tilesMode: 'لَا مُشْكِلَة! سَنَلْعَبُ بِالضَّغْطِ عَلَى الكَلِمَات',
    gameDone: 'أَحْسَنْتَ! أَنْهَيْتَ اللُّعْبَة',
    allDone: 'أَنْتَ بَطَلُ الحُرُوفِ الحَقِيقِيّ!',
    soundTest: 'هَلْ تَسْمَعُنِي؟ أَنَا مُسَاعِدَتُكَ بِالذَّكَاءِ الاِصْطِنَاعِيّ'
  };


  var CHARACTERS = [
    { id: 'h1', name: 'سُلطان', img: 'heroes/h1.jpg', voice: 'ar-KW-FahedNeural', pitch: '+0Hz' },
    { id: 'h2', name: 'نورة', img: 'heroes/h2.jpg', voice: 'ar-KW-NouraNeural', pitch: '+0Hz' },
    { id: 'h3', name: 'رائدة', img: 'heroes/h3.jpg', voice: 'ar-SA-ZariyahNeural', pitch: '+0Hz' },
    { id: 'h4', name: 'روبو', img: 'heroes/h4.jpg', voice: 'ar-SA-HamedNeural', pitch: '+0Hz' },
    { id: 'h5', name: 'الفارس', img: 'heroes/h5.jpg', voice: 'ar-AE-HamdanNeural', pitch: '+0Hz' },
    { id: 'h6', name: 'ساحرة', img: 'heroes/h6.jpg', voice: 'ar-AE-FatimaNeural', pitch: '+0Hz' },
    { id: 'h7', name: 'أسدوه', img: 'heroes/h7.jpg', voice: 'ar-EG-ShakirNeural', pitch: '+0Hz' },
    { id: 'h8', name: 'ثعلوب', img: 'heroes/h8.jpg', voice: 'ar-EG-SalmaNeural', pitch: '+0Hz' }
  ];

  /* ---------- أدوات اللغة ---------- */

  // تقسيم الكلمة المشكولة إلى حروف (حرف + تشكيله)
  function clusters(word) {
    var out = [], i, ch;
    for (i = 0; i < word.length; i++) {
      ch = word[i];
      if (DIAC.test(ch) && out.length) { out[out.length - 1].d += ch; }
      else out.push({ b: ch, d: '' });
    }
    return out;
  }

  // تقسيم إلى مقاطع: كل حرف متحرك يبدأ مقطعًا، والساكن وحروف المد تلتصق بما قبلها
  function syllabify(word) {
    var cl = clusters(word), syl = [], cur = null;
    cl.forEach(function (c, idx) {
      c.i = idx;
      var vowel = VOWELS.test(c.d);
      if (vowel || !cur) { cur = []; syl.push(cur); }
      cur.push(c);
    });
    return syl.map(function (s) { return s.map(function (c) { return c.b + c.d; }).join(''); });
  }

  // تطبيع للمقارنة: حذف التشكيل وتوحيد الألف والياء والتاء المربوطة
  function norm(s) {
    return String(s || '')
      .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
      .replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
      .replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/ء/g, '')
      .replace(/[^\u0621-\u064A\s]/g, ' ').replace(/\s+/g, ' ').trim();
  }

  // مسافة التحرير + محاذاة الحروف (لتحديد الحرف الذي تعثّر فيه الطفل)
  function align(a, b) {
    var n = a.length, m = b.length, d = [], i, j;
    for (i = 0; i <= n; i++) { d[i] = [i]; }
    for (j = 1; j <= m; j++) d[0][j] = j;
    for (i = 1; i <= n; i++) for (j = 1; j <= m; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    var ops = [], x = n, y = m; // a = الهدف ، b = ما سُمع
    while (x > 0 || y > 0) {
      if (x > 0 && y > 0 && d[x][y] === d[x - 1][y - 1] + (a[x - 1] === b[y - 1] ? 0 : 1)) {
        ops.unshift({ t: a[x - 1] === b[y - 1] ? 'ok' : 'sub', a: a[x - 1], b: b[y - 1], ai: x - 1 }); x--; y--;
      } else if (x > 0 && d[x][y] === d[x - 1][y] + 1) { ops.unshift({ t: 'del', a: a[x - 1], ai: x - 1 }); x--; }
      else { ops.unshift({ t: 'ins', b: b[y - 1] }); y--; }
    }
    return { dist: d[n][m], ops: ops };
  }

  function similarity(a, b) {
    if (!a.length && !b.length) return 1;
    return 1 - align(a, b).dist / Math.max(a.length, b.length);
  }

  var api = {
    LETTERS: LETTERS, WORDS: WORDS, SENTENCES: SENTENCES, PHRASES2: PHRASES2, LONG: LONG, STORIES: STORIES, PHRASES: PHRASES, CHARACTERS: CHARACTERS,
    clusters: clusters, syllabify: syllabify, norm: norm, align: align, similarity: similarity
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.HD = api;
})(typeof window !== 'undefined' ? window : globalThis);

/* شخصيات الأبطال (SVG) + دمج صورة الطفل على جسم البطل */
(function (root) {
  'use strict';
  var uid = 0;

  function eyes(big, dark) {
    var r = big ? 13 : 9, p = big ? 7 : 5.5;
    return '<g><circle cx="45" cy="56" r="' + r + '" fill="#fff"/><circle cx="75" cy="56" r="' + r + '" fill="#fff"/>' +
      '<circle cx="46" cy="57" r="' + p + '" fill="' + (dark || '#1b1330') + '"/><circle cx="74" cy="57" r="' + p + '" fill="' + (dark || '#1b1330') + '"/>' +
      '<circle cx="48.5" cy="54" r="2.2" fill="#fff"/><circle cx="76.5" cy="54" r="2.2" fill="#fff"/></g>';
  }
  var mouth = '<path d="M50 76 Q60 87 70 76" stroke="#3b1d2f" stroke-width="3.5" fill="#ff7a8a" stroke-linecap="round"/>';
  var cheeks = '<circle cx="34" cy="72" r="6" fill="#ff7aa8" opacity=".5"/><circle cx="86" cy="72" r="6" fill="#ff7aa8" opacity=".5"/>';
  var nose = '<ellipse cx="60" cy="68" rx="5" ry="3.6" fill="#3b1d2f"/>';

  function head(ch) {
    var a = ch.c1, b = ch.c2, t = ch.id, s = '';
    var face = '<circle cx="60" cy="60" r="38" fill="' + a + '" stroke="' + b + '" stroke-width="3"/>';
    if (t === 'cat') {
      s = '<path d="M26 40 L30 8 L54 28Z" fill="' + a + '" stroke="' + b + '" stroke-width="3" stroke-linejoin="round"/><path d="M94 40 L90 8 L66 28Z" fill="' + a + '" stroke="' + b + '" stroke-width="3" stroke-linejoin="round"/><path d="M32 30 L33 17 L45 27Z" fill="#ff9bb8"/><path d="M88 30 L87 17 L75 27Z" fill="#ff9bb8"/>' + face +
        eyes() + nose + mouth + cheeks + '<g stroke="#fff" stroke-width="2" opacity=".85"><path d="M18 66 L36 70M18 76 L36 74M102 66 L84 70M102 76 L84 74"/></g>' +
        '<path d="M52 24 q8 8 16 0" stroke="' + b + '" stroke-width="3" fill="none"/>';
    } else if (t === 'lion') {
      s = '<circle cx="60" cy="60" r="52" fill="' + b + '"/>' + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (i) { var an = i * 36 * Math.PI / 180; return '<circle cx="' + (60 + Math.cos(an) * 46).toFixed(1) + '" cy="' + (60 + Math.sin(an) * 46).toFixed(1) + '" r="13" fill="' + b + '" stroke="#b87310" stroke-width="2"/>'; }).join('') +
        '<circle cx="28" cy="28" r="10" fill="' + a + '" stroke="#b87310" stroke-width="3"/><circle cx="92" cy="28" r="10" fill="' + a + '" stroke="#b87310" stroke-width="3"/>' + face + eyes() + '<ellipse cx="60" cy="74" rx="14" ry="10" fill="#fff3d1"/>' + nose + mouth + cheeks;
    } else if (t === 'bear') {
      s = '<circle cx="30" cy="30" r="15" fill="' + a + '" stroke="' + b + '" stroke-width="3"/><circle cx="90" cy="30" r="15" fill="' + a + '" stroke="' + b + '" stroke-width="3"/><circle cx="30" cy="30" r="7" fill="#e9b894"/><circle cx="90" cy="30" r="7" fill="#e9b894"/>' + face + '<ellipse cx="60" cy="72" rx="16" ry="12" fill="#e9c9a6"/>' + eyes() + nose + mouth + cheeks;
    } else if (t === 'bunny') {
      s = '<ellipse cx="42" cy="18" rx="10" ry="26" fill="' + a + '" stroke="' + b + '" stroke-width="3"/><ellipse cx="78" cy="18" rx="10" ry="26" fill="' + a + '" stroke="' + b + '" stroke-width="3"/><ellipse cx="42" cy="20" rx="4.5" ry="19" fill="#ffb3d1"/><ellipse cx="78" cy="20" rx="4.5" ry="19" fill="#ffb3d1"/>' + face + eyes() + '<ellipse cx="60" cy="68" rx="4.5" ry="3.4" fill="#ff7aa8"/>' + mouth + cheeks + '<rect x="55" y="80" width="4.6" height="8" rx="2" fill="#fff" stroke="#bbb"/><rect x="60.5" y="80" width="4.6" height="8" rx="2" fill="#fff" stroke="#bbb"/>';
    } else if (t === 'owl') {
      s = '<path d="M26 44 L22 12 L48 28Z" fill="' + b + '"/><path d="M94 44 L98 12 L72 28Z" fill="' + b + '"/>' + face + '<circle cx="45" cy="56" r="17" fill="#fff3d1" stroke="' + b + '" stroke-width="2"/><circle cx="75" cy="56" r="17" fill="#fff3d1" stroke="' + b + '" stroke-width="2"/><circle cx="46" cy="57" r="9" fill="#1b1330"/><circle cx="74" cy="57" r="9" fill="#1b1330"/><circle cx="49" cy="53" r="3" fill="#fff"/><circle cx="77" cy="53" r="3" fill="#fff"/><path d="M54 70 L66 70 L60 82Z" fill="#ffb02e" stroke="#c97f00" stroke-width="2" stroke-linejoin="round"/>' + cheeks;
    } else if (t === 'robot') {
      s = '<line x1="60" y1="6" x2="60" y2="22" stroke="#9fb4e6" stroke-width="4"/><circle cx="60" cy="6" r="6" fill="#ff4fa3"/><rect x="20" y="22" width="80" height="72" rx="22" fill="' + a + '" stroke="' + b + '" stroke-width="3"/><rect x="12" y="48" width="9" height="24" rx="4" fill="' + b + '"/><rect x="99" y="48" width="9" height="24" rx="4" fill="' + b + '"/><rect x="30" y="38" width="60" height="34" rx="14" fill="#0e1430"/><circle cx="46" cy="55" r="8" fill="#22d3ff"/><circle cx="74" cy="55" r="8" fill="#22d3ff"/><circle cx="48" cy="52" r="2.5" fill="#fff"/><circle cx="76" cy="52" r="2.5" fill="#fff"/><path d="M46 82 Q60 92 74 82" stroke="#0e1430" stroke-width="4" fill="none" stroke-linecap="round"/>';
    } else if (t === 'fox') {
      s = '<path d="M22 46 L26 6 L56 30Z" fill="' + a + '" stroke="' + b + '" stroke-width="3" stroke-linejoin="round"/><path d="M98 46 L94 6 L64 30Z" fill="' + a + '" stroke="' + b + '" stroke-width="3" stroke-linejoin="round"/><path d="M29 32 L30 15 L45 28Z" fill="#2a1a12"/><path d="M91 32 L90 15 L75 28Z" fill="#2a1a12"/>' + face + '<path d="M22 66 Q44 66 60 94 Q76 66 98 66 Q96 86 60 98 Q24 86 22 66Z" fill="#fff6ea"/>' + eyes() + '<ellipse cx="60" cy="86" rx="5" ry="3.6" fill="#2a1a12"/>' + '<path d="M54 91 Q60 96 66 91" stroke="#3b1d2f" stroke-width="3" fill="none" stroke-linecap="round"/>' + cheeks;
    } else { // panda
      s = '<circle cx="28" cy="28" r="14" fill="#2a2a33"/><circle cx="92" cy="28" r="14" fill="#2a2a33"/>' + face + '<ellipse cx="44" cy="57" rx="13" ry="16" fill="#2a2a33" transform="rotate(20 44 57)"/><ellipse cx="76" cy="57" rx="13" ry="16" fill="#2a2a33" transform="rotate(-20 76 57)"/><circle cx="45" cy="56" r="6" fill="#fff"/><circle cx="75" cy="56" r="6" fill="#fff"/><circle cx="46" cy="57" r="3.4" fill="#111"/><circle cx="74" cy="57" r="3.4" fill="#111"/>' + nose + mouth + cheeks;
    }
    return s;
  }

  function body(ch, forPhoto) {
    var id = 'g' + (++uid);
    return '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2060"/><stop offset="1" stop-color="#150f38"/></linearGradient></defs>' +
      '<path d="M22 100 Q4 124 8 148 L112 148 Q116 124 98 100Z" fill="' + ch.cape + '" opacity=".95"/>' +
      '<rect x="32" y="96" width="56" height="50" rx="22" fill="url(#' + id + ')" stroke="#ffcf4a" stroke-width="2.5"/>' +
      '<path d="M60 108 l5 10 11 1.6 -8 7.6 2 11 -10 -5.4 -10 5.4 2 -11 -8 -7.6 11 -1.6Z" fill="#ffcf4a"/>' +
      '<rect x="40" y="94" width="40" height="8" rx="4" fill="' + ch.cape + '"/>';
  }

  // شخصية كاملة: viewBox 120x150
  function charSVG(ch, cls) {
    return '<svg class="' + (cls || '') + '" viewBox="0 0 120 150" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' + body(ch) +
      '<g transform="translate(0,-6)">' + head(ch) + '</g></svg>';
  }

  // صورة الطفل على جسم البطل + قناع بطل وشريط رأس
  function photoSVG(dataUrl, cape) {
    var id = 'p' + (++uid), ch = { cape: cape || '#ff4fa3' };
    return '<svg viewBox="0 0 120 150" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' + body(ch) +
      '<defs><clipPath id="' + id + '"><circle cx="60" cy="56" r="36"/></clipPath></defs>' +
      '<circle cx="60" cy="56" r="40" fill="#ffcf4a"/>' +
      '<image href="' + dataUrl + '" x="22" y="18" width="76" height="76" preserveAspectRatio="xMidYMid slice" clip-path="url(#' + id + ')"/>' +
      '<circle cx="60" cy="56" r="36" fill="none" stroke="#fff" stroke-width="2.5"/>' +
      '<path d="M22 40 Q60 22 98 40 L98 48 Q60 32 22 48Z" fill="' + ch.cape + '" stroke="#fff" stroke-width="1.5"/>' +
      '<path d="M60 26 l3 6 7 1 -5 5 1.5 7 -6.5 -3.5 -6.5 3.5 1.5 -7 -5 -5 7 -1Z" fill="#ffcf4a" transform="translate(0,-10) scale(1)"/></svg>';
  }

  // دمج الصورة: تصغير وقص مربع إلى 240px
  function processPhoto(file) {
    return new Promise(function (res, rej) {
      var fr = new FileReader();
      fr.onerror = function () { rej(new Error('read')); };
      fr.onload = function () {
        var img = new Image();
        img.onerror = function () { rej(new Error('img')); };
        img.onload = function () {
          var c = document.createElement('canvas'), n = 240, s = Math.min(img.width, img.height);
          c.width = c.height = n;
          c.getContext('2d').drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, 0, 0, n, n);
          res(c.toDataURL('image/jpeg', 0.82));
        };
        img.src = fr.result;
      };
      fr.readAsDataURL(file);
    });
  }

  root.AV = {
    charSVG: function (c) { return '<img src="' + c.img + '" alt="' + c.name + '" decoding="async">'; },
    photoSVG: function (p) { return '<img src="' + p + '" alt="">'; },
    processPhoto: processPhoto
  };
})(window);

/* أبطال الحروف - اللعبة */
(function () {
  'use strict';
  var HD = window.HD, AV = window.AV;
  var DEMO = /[?&]demo=1/.test(location.search);
  var $app = document.getElementById('app');
  var INAPP = /FBAN|FBAV|Instagram|WhatsApp|Snapchat|MicroMessenger|TikTok|; wv\)|GSA\//i.test(navigator.userAgent);
  var SR = INAPP ? undefined : (window.SpeechRecognition || window.webkitSpeechRecognition);

  /* ============ التخزين ============ */
  var KEY = 'huroof-v1';
  function fresh() { return { v: 1, started: false, name: '', charId: 'h1', photo: null, points: 0, levels: {}, stats: { l: {}, w: {}, c: {} }, sessions: 0, streak: 0, lastDay: '', set: { sound: true, color: true, mode: 'auto' } }; }
  var S = (function () { try { var s = JSON.parse(localStorage.getItem(KEY)); if (s && s.v === 1) { var f = fresh(); for (var k in f) if (!(k in s)) s[k] = f[k]; return s; } } catch (e) { } return fresh(); })();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } }
  function esc(t) { return String(t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function rnd(a) { return a[Math.floor(Math.random() * a.length)]; }
  function charOf(id) { return HD.CHARACTERS.filter(function (c) { return c.id === id; })[0] || HD.CHARACTERS[0]; }
  function avatarHTML() { var c = charOf(S.charId); return S.photo ? AV.photoSVG(S.photo) : AV.charSVG(c); }
  function ticker() { var t = '★ LETTER HEROES ★ READ SYLLABLE BY SYLLABLE ★ AI LISTENS ★ NO FAILURE, ONLY RETRY ★ '; return '<div class="ticker"><span>' + t + t + '</span></div>'; }

  /* ============ المستويات ============ */
  var WORLDS = [
    { id: 1, name: 'حروف ودودة', em: '🔤', desc: 'تعرّف على الحروف وأصواتها' },
    { id: 2, name: 'كلمات سحرية', em: '✨', desc: 'اقرأ كلمة واحدة مقطعًا مقطعًا' },
    { id: 3, name: 'عبارات قصيرة', em: '🪄', desc: 'كلمتان معًا: اسم وصفته' },
    { id: 4, name: 'جمل طائرة', em: '🚀', desc: 'جمل قصيرة من ثلاث إلى خمس كلمات' },
    { id: 5, name: 'جمل طويلة', em: '🏰', desc: 'جمل أطول بتفاصيل أكثر' },
    { id: 6, name: 'حكايات صغيرة', em: '📖', desc: 'جملتان متصلتان كأنها حكاية' }
  ];
  var LEVELS = [];
  (function () {
    var n = 0, i;
    function add(w, arr) { LEVELS.push({ id: 'L' + (++n), w: w, items: arr }); }
    function sent(t) { return { kind: 'sentence', text: t, emoji: '' }; }
    for (i = 0; i < 7; i++) add(1, HD.LETTERS.slice(i * 4, i * 4 + 4).map(function (l) { return { kind: 'letter', text: l[2], letter: l[0], name: l[1], emoji: l[3] }; }));
    for (i = 0; i < 4; i++) add(2, HD.WORDS.slice(i * 4, i * 4 + 4).map(function (w) { return { kind: 'word', text: w[0], emoji: w[1] }; }));
    for (i = 0; i < 4; i++) add(3, HD.PHRASES2.slice(i * 4, i * 4 + 4).map(sent));
    var ss = HD.SENTENCES.slice().sort(function (a, b) { return a[0].split(' ').length - b[0].split(' ').length; });
    for (i = 0; i < 4; i++) add(4, ss.slice(i * 4, i * 4 + 4).map(function (x) { return { kind: 'sentence', text: x[0], emoji: x[1] }; }));
    var lg = HD.LONG.slice().sort(function (a, b) { return a.split(' ').length - b.split(' ').length; });
    for (i = 0; i < 3; i++) add(5, lg.slice(i * 4, i * 4 + 4).map(sent));
    for (i = 0; i < 3; i++) add(6, HD.STORIES.slice(i * 2, i * 2 + 2).map(sent));
    LEVELS.forEach(function (l, idx) { l.n = idx + 1; });
  })();
  function lvDone(l) { return !!S.levels[l.id]; }
  function lvOpen(idx) { return idx === 0 || lvDone(LEVELS[idx - 1]); }
  function curIdx() { for (var i = 0; i < LEVELS.length; i++) if (!lvDone(LEVELS[i])) return i; return -1; }

  /* ============ الصوت ============ */
  var A = { idx: null, buf: null, urls: {}, cur: null, ready: null, vid: null, el: null, unlocked: false, suzi: null, lastWarn: 0 };
  var SZ = { map: null };
  A.suzi = fetch('suzi.json').then(function (r) { return r.json(); }).then(function (m) {
    SZ.map = m;
    // تسخين الكاش: كل مقاطع الواجهة والحروف وأول الكلمات تُحمَّل مسبقًا حتى لا يتأخر الصوت
    var seen = {}, n = 0;
    Object.keys(m).forEach(function (k) { var f = m[k]; if (seen[f]) return; seen[f] = 1; var i = parseInt(f.slice(1), 10);
      if (f.indexOf('ui') === 0 || f.charAt(0) === 'l' || (f.charAt(0) === 'w' && i <= 60) || (f.charAt(0) === 't' && i <= 6)) {
        setTimeout(function () { fetch('audio/suzi/' + f).catch(function () { }); }, 40 * (n++ % 60) + 200); } });
  }).catch(function () { });
  function loadVoice() {
    if (A.vid) return; A.vid = 'h2';
    A.ready = Promise.all([
      fetch('audio-h2.json').then(function (r) { return r.json(); }),
      fetch('audio-h2.pack').then(function (r) { return r.arrayBuffer(); })
    ]).then(function (x) { A.idx = x[0]; A.buf = x[1]; }).catch(function () { });
  }
  function clipURL(key) {
    if (!A.idx || !A.idx[key]) return null;
    if (!A.urls[key]) { var o = A.idx[key]; A.urls[key] = URL.createObjectURL(new Blob([A.buf.slice(o[0], o[0] + o[1])], { type: 'audio/mpeg' })); }
    return A.urls[key];
  }
  function getEl() { if (!A.el) { A.el = new Audio(); A.el.preload = 'auto'; A.el.setAttribute('playsinline', ''); } return A.el; }
  function unlockAudio() {
    if (A.unlocked || A.cur) return; A.unlocked = true;
    try { var e = getEl(); e.src = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAESsAACJWAAACABAAZGF0YQAAAAA='; var p = e.play(); if (p && p.catch) p.catch(function (err) { if (err && err.name === 'NotAllowedError') A.unlocked = false; }); } catch (x) { A.unlocked = false; }
    ac();
  }
  ['pointerdown', 'touchstart', 'click', 'keydown'].forEach(function (ev) { document.addEventListener(ev, unlockAudio, { passive: true }); });
  function soundBlocked() {
    if (Date.now() - A.lastWarn < 8000) return; A.lastWarn = Date.now();
    toast('الصوت محجوب. اضغط 🔊 مرة واحدة، وتأكد أن صوت الجهاز مرفوع وأن وضع الصامت مغلق.', 4500);
  }
  function speak(text, done) { setTimeout(done, 600); }
  function stopAudio() {
    try { if (A.el) { A.el.onended = null; A.el.onerror = null; A.el.pause(); } } catch (e) { }
    A.cur = null;
  }
  function play(key, text) {
    return new Promise(function (res) {
      if (!S.set.sound || key.indexOf('s:') === 0) { setTimeout(res, S.set.sound ? 60 : 420); return; }
      var done = false, tm, el = getEl(), list = [], k = 0;
      function fin() { if (!done) { done = true; clearTimeout(tm); el.onended = null; el.onerror = null; res(); } }
      function next() {
        if (done) return;
        var url = list[k++]; if (!url) return fin();
        el.onended = fin; el.onerror = next; el.src = url; A.cur = el;
        var p; try { p = el.play(); } catch (e) { return next(); }
        if (p && p.catch) p.catch(function (err) { if (err && err.name === 'NotAllowedError') { soundBlocked(); fin(); } else next(); });
      }
      tm = setTimeout(fin, 14000);
      // الملف الأساسي: لا ننتظر الحزمة المؤقتة أبدًا إلا إن لم يوجد مقطع للمفتاح
      Promise.race([A.suzi, wait(1500)]).then(function () {
        if (done) return;
        if (SZ.map && SZ.map[key]) { list.push('audio/suzi/' + SZ.map[key]); next(); return; }
        loadVoice();
        Promise.race([A.ready, wait(3000)]).then(function () {
          if (done) return;
          var u = clipURL(key); if (u) list.push(u);
          next();
        });
      });
    });
  }
  /* مؤثرات صوتية مصنّعة (WebAudio) */
  var AC = null;
  function ac() { try { if (!AC) AC = new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); } catch (e) { } return AC; }
  function tone(f, t0, d, type, v) {
    var c = ac(); if (!c || !S.set.sound) return;
    var o = c.createOscillator(), g = c.createGain(); o.type = type || 'sine'; o.frequency.value = f;
    g.gain.setValueAtTime(0, c.currentTime + t0); g.gain.linearRampToValueAtTime(v || .12, c.currentTime + t0 + .02);
    g.gain.exponentialRampToValueAtTime(.0001, c.currentTime + t0 + d);
    o.connect(g); g.connect(c.destination); o.start(c.currentTime + t0); o.stop(c.currentTime + t0 + d + .05);
  }
  var SFX = {
    tap: function () { tone(660, 0, .08, 'triangle', .08); },
    win: function () { [523, 659, 784, 1047].forEach(function (f, i) { tone(f, i * .09, .35, 'triangle', .13); }); },
    star: function () { tone(1318, 0, .25, 'sine', .1); tone(1760, .08, .3, 'sine', .08); },
    soft: function () { tone(392, 0, .3, 'sine', .09); tone(330, .16, .4, 'sine', .08); },
    fan: function () { [523, 659, 784, 659, 784, 1047, 1319].forEach(function (f, i) { tone(f, i * .1, .45, 'triangle', .13); }); }
  };

  /* ============ تأثيرات بصرية ============ */
  var fx = document.getElementById('fx'), fctx = fx.getContext('2d'), parts = [], fxOn = false;
  function fit(c) { c.width = innerWidth * Math.min(devicePixelRatio || 1, 2); c.height = innerHeight * Math.min(devicePixelRatio || 1, 2); }
  function confetti(n) {
    fit(fx); var k = fx.width / innerWidth, cols = ['#ffcf4a', '#ff4fa3', '#22d3ff', '#2ee6a6', '#8b5cf6', '#fff'];
    for (var i = 0; i < (n || 110); i++) parts.push({ x: innerWidth / 2 * k, y: innerHeight * .35 * k, vx: (Math.random() - .5) * 16 * k, vy: (-Math.random() * 14 - 4) * k, s: (4 + Math.random() * 7) * k, r: Math.random() * 6, vr: (Math.random() - .5) * .3, c: rnd(cols), l: 110 + Math.random() * 50 });
    if (!fxOn) { fxOn = true; requestAnimationFrame(stepFx); }
  }
  function stepFx() {
    fctx.clearRect(0, 0, fx.width, fx.height);
    parts = parts.filter(function (p) { return p.l > 0; });
    parts.forEach(function (p) {
      p.vy += .42 * (fx.width / innerWidth); p.x += p.vx; p.y += p.vy; p.r += p.vr; p.l--;
      fctx.save(); fctx.translate(p.x, p.y); fctx.rotate(p.r); fctx.globalAlpha = Math.min(1, p.l / 30); fctx.fillStyle = p.c; fctx.fillRect(-p.s / 2, -p.s / 3, p.s, p.s * .6); fctx.restore();
    });
    if (parts.length) requestAnimationFrame(stepFx); else { fxOn = false; fctx.clearRect(0, 0, fx.width, fx.height); }
  }
  // خلفية النجوم
  (function () {
    var c = document.getElementById('bg'), x = c.getContext('2d'), st = [], reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
    function init() { fit(c); st = []; for (var i = 0; i < 70; i++) st.push({ x: Math.random(), y: Math.random(), z: .3 + Math.random() * .9, p: Math.random() * 6 }); }
    function draw(t) {
      x.clearRect(0, 0, c.width, c.height);
      st.forEach(function (s) {
        var a = .25 + .6 * Math.abs(Math.sin(t / 1400 * s.z + s.p));
        x.globalAlpha = a; x.fillStyle = s.z > .9 ? '#ffcf4a' : s.z > .6 ? '#ff9bcb' : '#9bdcff';
        x.beginPath(); x.arc(s.x * c.width, ((s.y + (reduce ? 0 : t / 90000 * s.z)) % 1) * c.height, 1.2 * s.z * (c.width / innerWidth), 0, 7); x.fill();
      });
      if (!document.hidden && !reduce) requestAnimationFrame(draw);
    }
    init(); requestAnimationFrame(draw); addEventListener('resize', init);
    document.addEventListener('visibilitychange', function () { if (!document.hidden) requestAnimationFrame(draw); });
  })();
  // إمالة ثلاثية الأبعاد
  document.addEventListener('pointermove', function (e) {
    var t = e.target.closest && e.target.closest('.tilt'); if (!t || e.pointerType === 'touch') return;
    var r = t.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
    t.style.transform = 'perspective(900px) rotateY(' + (px * 8) + 'deg) rotateX(' + (-py * 8) + 'deg)';
  });
  document.addEventListener('pointerout', function (e) { var t = e.target.closest && e.target.closest('.tilt'); if (t) t.style.transform = ''; });

  function toast(msg, ms) {
    var d = document.createElement('div'); d.className = 'toast'; d.textContent = msg; document.body.appendChild(d);
    setTimeout(function () { d.remove(); }, ms || 2600);
  }
  function modal(html, opts) {
    var m = document.createElement('div'); m.className = 'modal'; m.innerHTML = '<div class="card glass rise">' + html + '</div>';
    document.body.appendChild(m);
    m.addEventListener('click', function (e) { if (e.target === m && !(opts && opts.sticky)) m.remove(); });
    m.close = function () { m.remove(); };
    return m;
  }

  /* ============ الشاشات ============ */
  var view = '';
  function go(v, a) { view = v; stopAudio(); abortMic(); document.querySelectorAll('.modal,.gate-open').forEach(function (e) { e.remove(); }); window.scrollTo(0, 0); ({ start: renderStart, map: renderMap, play: renderGate, report: renderReport, game: renderGame })[v](a); }

  function topbar(back) {
    return '<div class="top glass">' + (back ? '<button class="icon-btn" id="bk" aria-label="رجوع">➜</button>' : '') +
      '<div class="av">' + avatarHTML() + '</div><div class="who"><b>' + esc(S.name || 'بطل') + '</b><small>🔥 ' + S.streak + ' يوم متتالي</small></div>' +
      '<span class="pill">⭐ <span id="pts">' + S.points + '</span></span>' +
      '<button class="icon-btn" id="rp" aria-label="تقرير">📊</button><button class="icon-btn" id="st" aria-label="الإعدادات">⚙️</button></div>';
  }
  function wireTop(onBack) {
    var b = document.getElementById('bk'); if (b) b.onclick = onBack;
    document.getElementById('st').onclick = openSettings;
    document.getElementById('rp').onclick = function () { go('report'); };
  }

  /* ---- البداية ---- */
  var draft = null;
  function renderStart() {
    draft = draft || { charId: S.charId, photo: S.photo, name: S.name };
    var ch = charOf(draft.charId);
    $app.innerHTML = ticker() + '<div class="start rise">' +
      '<div class="sticker">LETTER HEROES</div><div class="logo">أبطال <span class="hl">الحروف</span><small>مغامرة القراءة بالمقاطع · بالذكاء الاصطناعي</small></div>' +
      '<div class="hero-stage" id="hs">' + (draft.photo ? AV.photoSVG(draft.photo) : AV.charSVG(ch)) + '</div>' +
      '<div class="suzi-row"><img src="img/guide.jpg" alt="مساعدتك بالذكاء الاصطناعي"><div class="bubble">أهلًا يا بطل! أنا <b>مساعدتك بالذكاء الاصطناعي</b>، مرشدتك في المغامرة. اختر بطلك واكتب اسمك 🤍</div></div>' +
      '<div class="hint">اختر بطلك أو أضف صورتك (اختياري)</div>' +
      '<div class="chars" id="chars">' + HD.CHARACTERS.map(function (c) { return '<button class="char' + (c.id === draft.charId ? ' sel' : '') + '" data-id="' + c.id + '">' + AV.charSVG(c) + '<span>' + c.name + '</span></button>'; }).join('') + '</div>' +
      '<div class="row"><label class="photo-btn">📷 صورتي على البطل<input id="ph" type="file" accept="image/*" capture="user" hidden></label>' + (draft.photo ? '<button class="photo-btn" id="noph">إزالة الصورة</button>' : '') + '</div>' +
      '<div class="hint" style="max-width:420px">تُحفظ الصورة على جهازك فقط ولا تُرسَل لأي مكان.</div>' +
      '<input class="field" id="nm" maxlength="14" placeholder="اسم البطل" value="' + esc(draft.name || '') + '" autocomplete="off">' +
      '<button class="btn big" id="go">ابدأ المغامرة 🚀</button></div>';
    document.getElementById('chars').onclick = function (e) {
      var b = e.target.closest('.char'); if (!b) return; draft.name = document.getElementById('nm').value; draft.charId = b.dataset.id; SFX.tap(); renderStart();
    };
    document.getElementById('ph').onchange = function (e) {
      var f = e.target.files && e.target.files[0]; if (!f) return; draft.name = document.getElementById('nm').value;
      AV.processPhoto(f).then(function (d) { draft.photo = d; renderStart(); }).catch(function () { toast('تعذّر فتح الصورة، اختر بطلًا من الشخصيات'); });
    };
    var np = document.getElementById('noph'); if (np) np.onclick = function () { draft.name = document.getElementById('nm').value; draft.photo = null; renderStart(); };
    document.getElementById('go').onclick = function () {
      ac(); S.name = (document.getElementById('nm').value || '').trim() || 'بطل'; S.charId = draft.charId; S.photo = draft.photo; S.started = true; draft = null;
      var today = new Date().toDateString();
      if (S.lastDay !== today) { var y = new Date(Date.now() - 864e5).toDateString(); S.streak = S.lastDay === y ? S.streak + 1 : 1; S.lastDay = today; S.sessions++; }
      save(); loadVoice(); SFX.win(); play('n:' + HD.PHRASES.welcome, HD.PHRASES.welcome); go('map');
    };
  }

  /* ---- الخريطة ---- */
  function stars(n) { return '⭐'.repeat(n) + '☆'.repeat(3 - n); }
  function renderMap() {
    var ci = curIdx(), html = ticker() + topbar(false) + '<div class="hero-banner glass rise">' + avatarHTML() + '<div><span class="sticker y">LEVEL UP</span><h2>مرحبًا يا ' + esc(S.name || 'بطل') + '!</h2><p>' + LEVELS.filter(lvDone).length + ' من ' + LEVELS.length + ' مستوى · ' + S.points + ' نقطة</p><button class="btn ghost" id="sz" style="margin-top:8px;padding:6px 14px"><img src="img/guide.jpg" alt="" style="width:26px;height:26px;border-radius:8px;border:2px solid #111"> مساعدتك تتكلم 🔊</button></div></div>';
    WORLDS.forEach(function (w) {
      var ls = LEVELS.filter(function (l) { return l.w === w.id; }), done = ls.filter(lvDone).length;
      html += '<section class="world w' + w.id + ' glass rise"><div class="wt"><div class="wem">' + w.em + '</div><div style="flex:1"><h2>العالم ' + w.id + ': ' + w.name + '</h2><p>' + w.desc + '</p></div><span class="pill">' + done + '/' + ls.length + '</span></div><div class="bar"><i style="width:' + (done / ls.length * 100) + '%"></i></div></section>';
      html += '<div class="path" data-w="' + w.id + '">';
      ls.forEach(function (l, k) {
        var idx = l.n - 1, st = lvDone(l) ? 'done' : (lvOpen(idx) ? 'cur' : 'locked'), xs = [50, 24, 50, 76][k % 4];
        html += '<div class="node-row"><button class="node ' + st + '" data-i="' + idx + '" style="inset-inline-start:calc(' + xs + '% - 42px)" aria-label="المستوى ' + l.n + '">' +
          (st === 'locked' ? '🔒' : st === 'done' ? '✓' : l.n) + (idx === ci ? '<span class="me">' + avatarHTML() + '</span>' : '') +
          (st === 'done' ? '<span class="st">' + stars(S.levels[l.id].stars) + '</span>' : '') + '</button></div>';
      });
      html += '</div>';
    });
    html += '<section class="arcade glass rise"><span class="sticker g">MINI GAMES</span><h2>ساحة الألعاب</h2><div class="hint" style="color:#111">ألعاب بلا ميكروفون لتقوية القراءة، وتغذّي تقرير الذكاء الاصطناعي</div><div class="gl">' + GAMES.map(function (g) { return '<button class="gcard" data-g="' + g.id + '"><span class="ge">' + g.em + '</span><b>' + g.name + '</b><small>' + g.desc + '</small></button>'; }).join('') + '</div></section>';
    var weak = weakItems(4);
    html += '<div class="smart glass"><div class="em">🧠</div><div class="t"><h3 class="gold">تمرين البطل الذكي</h3><div class="hint">يحلّل الذكاء الاصطناعي الحروف والكلمات التي تعثّرت فيها، ويجهّز لك تمرينًا خاصًّا بك.</div></div><button class="btn pink" id="sm">' + (weak.length ? 'ابدأ تمريني' : 'العب مستوى أولًا') + '</button></div>';
    $app.innerHTML = html;
    wireTop(function () { });
    $app.querySelectorAll('.node').forEach(function (b) { b.onclick = function () { ac(); SFX.tap(); startLevel(LEVELS[+b.dataset.i]); }; });
    document.getElementById('sm').onclick = function () { ac(); var w = weakItems(4); if (!w.length) { toast('أنهِ مستوى واحدًا على الأقل ليتعرّف الذكاء الاصطناعي على أسلوبك'); return; } startLevel({ id: 'smart', smart: true, items: w, w: 0, n: 0 }); };
    var szb = document.getElementById('sz'); if (szb) szb.onclick = function () { unlockAudio(); stopAudio(); play('n:' + HD.PHRASES.mapIntro, HD.PHRASES.mapIntro); toast('مساعدتك الذكية: اختر مستوى من الخريطة وأنا معك'); };
    $app.querySelectorAll('.gcard').forEach(function (b) { b.onclick = function () { ac(); SFX.tap(); startGame(b.dataset.g); }; });
    requestAnimationFrame(drawTrails);
    var cur = $app.querySelector('.node.cur'); if (cur) setTimeout(function () { cur.scrollIntoView({ block: 'center', behavior: 'smooth' }); }, 150);
  }
  function drawTrails() {
    document.querySelectorAll('.path').forEach(function (p) {
      var old = p.querySelector('svg.trail'); if (old) old.remove();
      var pr = p.getBoundingClientRect(), pts = [].map.call(p.querySelectorAll('.node'), function (n) { var r = n.getBoundingClientRect(); return [r.left + r.width / 2 - pr.left, r.top + r.height / 2 - pr.top]; });
      if (pts.length < 2) return;
      var d = 'M' + pts[0][0] + ' ' + pts[0][1];
      for (var i = 1; i < pts.length; i++) { var a = pts[i - 1], b = pts[i], my = (a[1] + b[1]) / 2; d += ' C' + a[0] + ' ' + my + ' ' + b[0] + ' ' + my + ' ' + b[0] + ' ' + b[1]; }
      var s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('class', 'trail');
      s.innerHTML = '<path d="' + d + '" fill="none" stroke="#111" stroke-width="5" stroke-linecap="round" stroke-dasharray="2 14"/>';
      p.insertBefore(s, p.firstChild);
    });
  }
  addEventListener('resize', function () { if (view === 'map') drawTrails(); });

  /* ============ التقييم (الذكاء الاصطناعي المحلي) ============ */
  function wordPass(n, sim) { var L = n.length; return L <= 3 ? sim > .99 : L <= 5 ? sim >= .79 : sim >= .7; }
  function evaluate(item, heard) {
    var tw = item.text.split(' '), hn = HD.norm(heard).split(' ').filter(Boolean), cands = hn.slice(), i;
    for (i = 0; i < hn.length - 1; i++) cands.push(hn[i] + hn[i + 1]);
    var words = tw.map(function (w) {
      var n = HD.norm(w), best = 0, bh = '';
      cands.forEach(function (c) { var s = HD.similarity(n, c); if (s > best) { best = s; bh = c; } });
      var ok = wordPass(n, best), marks = [];
      if (!ok && bh) marks = markClusters(w, bh);
      return { w: w, ok: ok, sim: best, heard: bh, marks: marks };
    });
    var okc = words.filter(function (x) { return x.ok; }).length, need = words.length <= 3 ? words.length : Math.ceil(words.length * .75);
    var score = words.reduce(function (a, x) { return a + x.sim; }, 0) / words.length;
    return { pass: okc >= need, words: words, score: score, empty: !hn.length };
  }
  // يحدد أي حرف (حسب موضعه في الكلمة المشكولة) تعثّر فيه الطفل
  function markClusters(word, heardNorm) {
    var cl = HD.clusters(word), map = [], tn = '';
    cl.forEach(function (c, i) { var n = HD.norm(c.b).replace(/\s/g, ''); if (n) { map.push(i); tn += n[0]; } });
    var al = HD.align(tn, heardNorm), out = [];
    al.ops.forEach(function (o) { if ((o.t === 'sub' || o.t === 'del') && map[o.ai] != null) out.push({ ci: map[o.ai], a: o.a, b: o.b || '' }); });
    return out;
  }
  function record(item, ev, tilesErr) {
    var st = S.stats;
    ev.words.forEach(function (x) {
      var rec = st.w[x.w] = st.w[x.w] || { ok: 0, bad: 0 }; if (x.ok) rec.ok++; else rec.bad++;
      var flagged = {}; x.marks.forEach(function (m) { flagged[m.ci] = m; });
      HD.clusters(x.w).forEach(function (c, i) {
        var L = HD.norm(c.b).replace(/\s/g, ''); if (!L) return; L = L[0] === 'ه' && c.b === 'ة' ? 'ه' : L[0];
        var r = st.l[L] = st.l[L] || { ok: 0, bad: 0 };
        if (flagged[i]) { r.bad++; if (flagged[i].b) { var k = flagged[i].a + '>' + flagged[i].b; st.c[k] = (st.c[k] || 0) + 1; } } else r.ok++;
      });
    });
    save();
  }
  function weakItems(n) {
    var pool = [];
    LEVELS.forEach(function (l, idx) { if (lvDone(l) || (lvOpen(idx))) l.items.forEach(function (it) { pool.push(it); }); });
    var sc = pool.map(function (it) {
      var s = 0;
      it.text.split(' ').forEach(function (w) { var r = S.stats.w[w]; if (r) s += r.bad * 2 - r.ok * .3; HD.clusters(w).forEach(function (c) { var L = HD.norm(c.b)[0], x = S.stats.l[L]; if (x && x.bad) s += x.bad / (x.ok + x.bad) * 1.5; }); });
      return { it: it, s: s };
    }).filter(function (x) { return x.s > 0; }).sort(function (a, b) { return b.s - a.s; });
    return sc.slice(0, n).map(function (x) { return x.it; });
  }

  /* ============ الميكروفون ============ */
  var MIC = null;
  function abortMic() { if (MIC) { try { MIC.abort(); } catch (e) { } MIC = null; } }
  function listen(cb, maxMs, cont) {
    var rec = new SR(), finals = [], interim = '', silence, hard, startT, ended = false, started = false, err = null;
    rec.lang = 'ar-SA'; rec.continuous = !!cont; rec.interimResults = true; rec.maxAlternatives = 5;
    function stop() { try { rec.stop(); } catch (e) { } }
    function arm() { clearTimeout(silence); silence = setTimeout(stop, 2200); }
    function textNow() { var t = finals.map(function (a) { return a[0]; }).join(' '); return (t + ' ' + interim).trim(); }
    rec.onstart = function () { started = true; clearTimeout(startT); hard = setTimeout(function () { try { rec.abort(); } catch (e) { } }, maxMs || 14000); silence = setTimeout(stop, 7000); cb({ type: 'start' }); };
    rec.onspeechstart = arm;
    rec.onresult = function (e) {
      for (var i = e.resultIndex; i < e.results.length; i++) {
        var r = e.results[i];
        if (r.isFinal) { var al = []; for (var j = 0; j < r.length; j++) al.push(r[j].transcript); finals.push(al); interim = ''; } else interim = r[0].transcript;
      }
      cb({ type: 'text', text: textNow() }); arm();
    };
    rec.onerror = function (e) { err = e.error || 'error'; };
    rec.onend = function () {
      if (ended) return; ended = true; clearTimeout(silence); clearTimeout(hard); clearTimeout(startT);
      var cands = [], k, maxk = 0; finals.forEach(function (a) { maxk = Math.max(maxk, a.length); });
      for (k = 0; k < Math.max(1, maxk); k++) cands.push(finals.map(function (a) { return a[k] || a[0]; }).join(' '));
      if (interim) cands.push((finals.map(function (a) { return a[0]; }).join(' ') + ' ' + interim).trim());
      cb({ type: 'end', cands: cands.filter(Boolean), err: err, started: started });
    };
    startT = setTimeout(function () { if (!started) { err = err || 'timeout'; try { rec.abort(); } catch (e) { } setTimeout(function () { if (!ended) rec.onend(); }, 300); } }, 7000);
    try { rec.start(); } catch (e) { err = 'start-failed'; setTimeout(function () { rec.onend(); }, 0); }
    return { stop: stop, abort: function () { ended = true; clearTimeout(silence); clearTimeout(hard); clearTimeout(startT); try { rec.abort(); } catch (e) { } } };
  }
  function useMic() { return !!SR && (S.set.mode === 'mic' || (S.set.mode === 'auto' && !(G && G.forceTiles))); }

  /* ============ شاشة اللعب ============ */
  var G = null, TOK = 0;
  function startLevel(lv) {
    G = { lv: lv, i: 0, att: 0, noAudio: 0, res: [], pts: 0, forceTiles: false, done: false };
    go('play');
  }
  function item() { return G.lv.items[G.i]; }
  function readHTML(text, marks) {
    return text.split(' ').map(function (w, wi) {
      var syl = HD.syllabify(w), cl = HD.clusters(w), ci = 0, html = '';
      syl.forEach(function (sy, si) {
        var n = HD.clusters(sy).length;
        for (var k = 0; k < n; k++, ci++) {
          var c = cl[ci], m = marks && marks[wi] && marks[wi][ci];
          html += '<span class="c s' + (si % 2) + (m ? ' mark' : '') + '" data-w="' + wi + '" data-s="' + si + '">' + c.b + c.d + '</span>';
        }
      });
      return '<span class="w" data-w="' + wi + '">' + html + '</span>';
    }).join(' ');
  }
  function renderGate() {
    var it = item(), lv = G.lv, tiles = !useMic();
    var gems = lv.items.map(function (_, k) { return '<div class="gem' + (k < G.i ? ' done' : k === G.i ? ' on' : '') + '">' + (k < G.i ? '✓' : '🔒') + '</div>'; }).join('');
    var head = !it.emoji ? '' : it.kind === 'letter'
      ? '<div class="row" style="justify-content:center"><div class="pic">' + it.emoji + '</div><div><div class="bigletter">' + it.letter + '</div><div class="lname">' + it.name + '</div></div></div>'
      : '<div class="pic">' + it.emoji + '</div>';
    $app.innerHTML = '<div class="play rise">' + topbar(true) +
      '<div class="row" style="justify-content:space-between"><span class="pill">' + (lv.smart ? '🧠 تمرين البطل الذكي' : 'المستوى ' + lv.n) + '</span><div class="gates">' + gems + '</div></div>' +
      '<div class="stage glass tilt">' + head + '<div class="read ' + (S.set.color ? 'color ' : '') + (it.kind === 'sentence' ? (it.text.split(' ').length > 7 ? 'story' : 'long') : '') + '" id="rd">' + readHTML(it.text) + '</div>' +
      '<div class="coach"><div class="me suzi"><img src="img/guide.jpg" alt="مساعدتك بالذكاء الاصطناعي"></div><div class="bubble" id="bub">اضغط 🔊 واستمع، ثم اقرأ!</div></div><div class="heard" id="hd"></div></div>' +
      (tiles && SR === undefined ? '<div class="banner">متصفحك لا يدعم التعرّف على الصوت، فاللعب بالنقر على الكلمات. لتجربة الميكروفون افتح اللعبة في Chrome أو Safari.</div>' : '') +
      '<div id="ctl"></div></div>';
    wireTop(function () { var m = modal('<h2 class="gold">نكمل لاحقًا؟</h2><p>تقدّمك محفوظ.</p><div class="row" style="margin-top:12px"><button class="btn ghost" id="c1">أكمل اللعب</button><button class="btn pink" id="c2">الخريطة</button></div>'); m.querySelector('#c1').onclick = m.close; m.querySelector('#c2').onclick = function () { go('map'); }; });
    attemptUI();
    setTimeout(function () { sayItem(false); }, 350);
  }
  function coach(t) { var b = document.getElementById('bub'); if (b) b.textContent = t; }
  function setHeard(t) { var h = document.getElementById('hd'); if (h) h.textContent = t ? 'سمعتك: ' + t : ''; }

  function attemptUI() {
    var ctl = document.getElementById('ctl'); if (!ctl) return;
    var it = item(), mic = useMic();
    var lis = '<div class="smallctl"><button class="btn cyan" id="b-l" aria-label="استمع">🔊 استمع</button></div>' +
      '<div class="smallctl"><button class="btn ghost" id="b-s" aria-label="بالمقاطع">🐢 بالمقاطع</button></div>';
    if (mic) {
      ctl.innerHTML = '<div class="controls">' + lis + '<div><button class="mic" id="b-m" aria-label="اقرأ">🎤</button><div class="mic-lab" id="ml">اضغط واقرأ</div></div></div>' +
        '<div class="row" style="margin-top:12px"><button class="photo-btn" id="b-nm">لا أستطيع التحدث الآن؟ العب بالنقر</button>' + (DEMO ? '<button class="photo-btn" id="d-ok">[عرض] قراءة صحيحة</button><button class="photo-btn" id="d-bad">[عرض] تعثّر</button>' : '') + '</div>';
      document.getElementById('b-m').onclick = micToggle;
      document.getElementById('b-nm').onclick = function () { S.set.mode = 'tiles'; save(); toast('تمام! نلعب بالنقر على الكلمات'); attemptUI(); };
      if (DEMO) {
        document.getElementById('d-ok').onclick = function () { judge([it.text]); };
        document.getElementById('d-bad').onclick = function () { var w = it.text.split(' '); var x = HD.norm(w[0]); w[0] = x.slice(0, 1) + (x[1] === 'ز' ? 'ن' : 'ز') + x.slice(2); judge([w.join(' ')]); };
      }
    } else {
      ctl.innerHTML = '<div class="controls">' + lis + '</div><div id="tl"></div>' + (SR ? '<div class="row" style="margin-top:12px"><button class="photo-btn" id="b-mm">🎤 جرّب الميكروفون</button></div>' : '');
      var mm = document.getElementById('b-mm'); if (mm) mm.onclick = function () { S.set.mode = 'mic'; G.forceTiles = false; save(); attemptUI(); };
      buildTiles();
    }
    document.getElementById('b-l').onclick = function () { ac(); sayItem(false); };
    document.getElementById('b-s').onclick = function () { ac(); sayItem(true); };
  }

  async function sayItem(slow, onlyBad) {
    var tok = ++TOK; stopAudio();
    var it = item(), words = it.text.split(' '), rd = document.getElementById('rd'); if (!rd) return;
    function clr() { rd.querySelectorAll('.say').forEach(function (e) { e.classList.remove('say'); }); }
    if (!slow && !onlyBad) {
      rd.querySelectorAll('.w').forEach(function (e) { e.classList.add('say'); });
      await play('n:' + it.text, it.text); clr(); return;
    }
    for (var wi = 0; wi < words.length; wi++) {
      if (tok !== TOK) return;
      if (onlyBad && onlyBad.indexOf(wi) < 0) continue;
      var w = words[wi], wEl = rd.querySelector('.w[data-w="' + wi + '"]'); if (wEl) wEl.classList.add('say');
      var sy = HD.syllabify(w);
      if (slow || onlyBad) {
        var pr = play('n:' + w, w); await wait(250);
        var dur = (S.set.sound && A.cur && isFinite(A.cur.duration) && A.cur.duration > 0) ? A.cur.duration * 1000 - 250 : sy.length * 450, per = Math.max(240, dur / sy.length);
        for (var si = 0; si < sy.length; si++) {
          if (tok !== TOK) return;
          var cs = rd.querySelectorAll('.c[data-w="' + wi + '"][data-s="' + si + '"]'); cs.forEach(function (e) { e.classList.add('say'); });
          await wait(per); cs.forEach(function (e) { e.classList.remove('say'); });
        }
        await pr; if (wEl) wEl.classList.remove('say'); await wait(120);
        continue;
      }
      if (tok !== TOK) return;
      await play('n:' + w, w); if (wEl) wEl.classList.remove('say'); await wait(120);
    }
    if (tok === TOK && slow && words.length > 1) { rd.querySelectorAll('.w').forEach(function (e) { e.classList.add('say'); }); await play('n:' + it.text, it.text); clr(); }
    clr();
  }

  /* ---- القراءة بالميكروفون ---- */
  function micToggle() {
    ac(); var b = document.getElementById('b-m'), ml = document.getElementById('ml');
    if (MIC) { MIC.stop(); return; }
    TOK++; stopAudio();
    if (!SR) { S.set.mode = 'tiles'; attemptUI(); return; }
    setHeard(''); resetMarks();
    b.classList.add('on'); ml.textContent = 'أسمعك... اقرأ الآن'; coach('أنا أسمعك يا ' + S.name + '!');
    var nw = item().text.split(' ').length, mine = MIC = listen(function (e) {
      if (MIC !== mine && e.type !== 'end') return;
      if (e.type === 'text') setHeard(e.text);
      if (e.type === 'start') { SFX.tap(); }
      if (e.type === 'end') {
        if (MIC === mine) MIC = null; else if (G === null || view !== 'play') return;
        var bb = document.getElementById('b-m'); if (bb) { bb.classList.remove('on'); }
        var mm = document.getElementById('ml'); if (mm) mm.textContent = 'اضغط واقرأ';
        onMicEnd(e);
      }
    }, Math.min(40000, 14000 + 2200 * Math.max(0, nw - 5)), nw > 3);
  }
  function onMicEnd(e) {
    var err = e.err;
    if (err === 'not-allowed' || err === 'service-not-allowed') return permHelp();
    if (err === 'audio-capture') { switchTiles('لم نجد ميكروفونًا في جهازك، فلنلعب بالنقر على الكلمات.'); return; }
    if (err === 'network') { switchTiles('تحتاج خدمة التعرّف على الصوت إلى الإنترنت. نلعب بالنقر الآن، ويمكنك العودة للميكروفون لاحقًا.'); return; }
    if (err === 'language-not-supported') { switchTiles('جهازك لا يدعم التعرّف على العربية، فلنلعب بالنقر.'); return; }
    if (err && err !== 'no-speech' && err !== 'aborted' && err !== 'timeout') toast('مشكلة في الميكروفون (' + err + ')', 3500);
    if (!e.cands.length || err === 'no-speech' || err === 'timeout' || err === 'start-failed') {
      G.noAudio++; SFX.soft(); coach('ما سمعتك جيدًا، قرّب الجهاز واضغط 🎤 مرة ثانية'); play('n:' + HD.PHRASES.micHelp, HD.PHRASES.micHelp);
      if (G.noAudio >= 3) { var m = modal('<h2 class="gold">الصوت لا يصل 🎧</h2><p>جرّب مكانًا أهدأ وقرّب الجهاز من فمك. أو العب بالنقر على الكلمات وسنكمل المغامرة.</p><div class="row" style="margin-top:12px"><button class="btn ghost" id="a1">أجرّب مرة أخرى</button><button class="btn" id="a2">العب بالنقر</button></div>'); m.querySelector('#a1').onclick = function () { G.noAudio = 0; m.close(); }; m.querySelector('#a2').onclick = function () { m.close(); S.set.mode = 'tiles'; save(); attemptUI(); }; }
      return;
    }
    G.noAudio = 0; judge(e.cands);
  }
  function switchTiles(msg) { G.forceTiles = true; if (S.set.mode === 'mic') S.set.mode = 'auto'; save(); toast(msg, 4200); attemptUI(); }
  function permHelp() {
    var m = modal('<h2 class="gold">نحتاج إذن الميكروفون 🎤</h2><p>اضغط على القفل 🔒 بجانب عنوان الموقع واختر «السماح» للميكروفون، ثم جرّب مرة أخرى.</p><p>إذا فتحت اللعبة من تطبيق مثل واتساب فافتحها في Chrome أو Safari.</p><div class="row" style="margin-top:12px"><button class="btn ghost" id="p1">جرّب مرة أخرى</button><button class="btn" id="p2">العب بالنقر</button></div>');
    m.querySelector('#p1').onclick = m.close; m.querySelector('#p2').onclick = function () { m.close(); G.forceTiles = true; S.set.mode = 'tiles'; save(); attemptUI(); };
  }
  function resetMarks() { var rd = document.getElementById('rd'); if (!rd) return; rd.querySelectorAll('.mark').forEach(function (e) { e.classList.remove('mark'); }); rd.querySelectorAll('.bad,.ok').forEach(function (e) { e.classList.remove('bad', 'ok'); }); }

  function judge(cands) {
    var it = item(), best = null;
    cands.forEach(function (c) { var ev = evaluate(it, c); if (!best || ev.score > best.score) { best = ev; best.text = c; } });
    setHeard(best.text);
    record(it, best);
    if (best.pass) return success(best.words.every(function (w) { return w.ok; }) ? 0 : 1);
    G.att++; showMiss(best);
  }
  function showMiss(ev) {
    var rd = document.getElementById('rd'), bad = [];
    ev.words.forEach(function (x, wi) {
      var wEl = rd.querySelector('.w[data-w="' + wi + '"]');
      if (x.ok) { wEl.classList.add('ok'); return; }
      bad.push(wi); wEl.classList.add('bad');
      x.marks.forEach(function (m) { var c = rd.querySelectorAll('.c[data-w="' + wi + '"]')[m.ci]; if (c) c.classList.add('mark'); });
    });
    SFX.soft();
    if (G.att >= 3) { together(); return; }
    var msg = G.att === 1 ? HD.PHRASES.retry1 : HD.PHRASES.retry2;
    coach(msg + ' ✨'); (async function () { await play('n:' + msg, msg); await sayItem(true, bad); coach('جرّب مرة ثانية يا ' + S.name + ' 🎤'); })();
  }
  async function together() {
    var ctl = document.getElementById('ctl'); coach('هيا نقرأها معًا، اسمعني ثم كرّر 🤍');
    ctl.innerHTML = '<div class="row"><button class="btn cyan" id="t-l">🔊 اسمع مرة أخرى</button><button class="btn green" id="t-ok">قرأناها معًا ✔</button></div>';
    document.getElementById('t-l').onclick = function () { sayItem(true); }; document.getElementById('t-ok').onclick = function () { G.assisted = true; success(2, true); };
    await play('n:' + HD.PHRASES.together, HD.PHRASES.together); await sayItem(true);
  }

  /* ---- وضع النقر (بديل بلا ميكروفون) ---- */
  function buildTiles() {
    var it = item(), units = it.kind === 'sentence' ? it.text.split(' ') : HD.syllabify(it.text);
    if (units.length < 2 && it.kind !== 'sentence') units = HD.clusters(it.text).map(function (c) { return c.b + c.d; });
    var order = units.map(function (u, i) { return i; }), tries = 0;
    do { order.sort(function () { return Math.random() - .5; }); tries++; } while (tries < 8 && order.every(function (o, i) { return o === i; }));
    G.tl = { units: units, pos: 0, err: 0 };
    var box = document.getElementById('tl');
    box.innerHTML = '<div class="hint" style="text-align:center;margin-top:8px">رتّب ' + (it.kind === 'sentence' ? 'الكلمات' : 'المقاطع') + ' بالترتيب الصحيح بعد أن تسمعها</div><div class="slots" id="sl">' + units.map(function () { return '<div class="slot"></div>'; }).join('') + '</div><div class="tiles" id="ti">' + order.map(function (o) { return '<button class="tile" data-o="' + o + '">' + esc(units[o]) + '</button>'; }).join('') + '</div>';
    document.getElementById('ti').onclick = async function (e) {
      var b = e.target.closest('.tile'); if (!b || G.done) return; ac();
      var o = +b.dataset.o, T = G.tl;
      if (units[o] === units[T.pos]) {
        var slot = document.querySelectorAll('#sl .slot')[T.pos]; slot.textContent = units[o]; slot.classList.add('f'); b.classList.add('used'); T.pos++; SFX.tap();
        play((it.kind === 'sentence' ? 'n:' : 's:') + units[o], units[o]);
        if (T.pos === units.length) { await wait(500); record(it, { words: it.text.split(' ').map(function (w) { return { w: w, ok: true, marks: [] }; }) }); success(T.err === 0 ? 0 : T.err <= 2 ? 1 : 2); }
      } else { T.err++; b.classList.add('shake'); SFX.soft(); setTimeout(function () { b.classList.remove('shake'); }, 500); coach('قريب! اسمع وجرّب غيرها 🙂'); }
    };
  }

  /* ---- النجاح ---- */
  function success(extraAtt, assisted) {
    if (G.done) return; G.done = true; abortMic();
    var att = Math.max(G.att, extraAtt || 0), s = assisted ? 1 : att === 0 ? 3 : att === 1 ? 2 : 1, pts = (assisted ? 5 : 10) + (att === 0 ? 5 : 0);
    G.res.push(s); S.points += pts; G.pts += pts; save();
    var rd = document.getElementById('rd'); if (rd) { rd.querySelectorAll('.w').forEach(function (e) { e.classList.remove('bad'); e.classList.add('ok'); }); rd.querySelectorAll('.mark').forEach(function (e) { e.classList.remove('mark'); }); }
    var pe = document.getElementById('pts'); if (pe) pe.textContent = S.points;
    SFX.win(); confetti(assisted ? 40 : 100);
    var g = document.createElement('div'); g.className = 'gate-open'; g.innerHTML = '<div class="glow"></div><div class="door l"></div><div class="door r"></div><div class="pts gold">+' + pts + ' ⭐</div>'; document.body.appendChild(g); setTimeout(function () { g.remove(); }, 1500);
    var msg = rnd([HD.PHRASES.great1, HD.PHRASES.great2, HD.PHRASES.great3]); coach(msg + ' 🎉'); play('n:' + msg, msg);
    var ctl = document.getElementById('ctl'), last = G.i === G.lv.items.length - 1;
    ctl.innerHTML = '<div class="row"><button class="btn green big" id="nx">' + (last ? 'أنهِ المستوى 🏁' : 'البوابة التالية ◀') + '</button></div>';
    document.getElementById('nx').onclick = function () { ac(); if (last) finishLevel(); else { G.i++; G.att = 0; G.done = false; G.noAudio = 0; renderGate(); } };
  }
  function finishLevel() {
    var lv = G.lv, avg = G.res.reduce(function (a, b) { return a + b; }, 0) / G.res.length, st = avg >= 2.6 ? 3 : avg >= 1.8 ? 2 : 1, bonus = 20;
    if (!lv.smart) { var prev = S.levels[lv.id]; S.levels[lv.id] = { stars: Math.max(prev ? prev.stars : 0, st) }; }
    S.points += bonus; save();
    var idx = LEVELS.indexOf(lv), nxt = lv.smart ? null : LEVELS[idx + 1], worldEnd = !lv.smart && (!nxt || nxt.w !== lv.w), all = !lv.smart && !nxt;
    SFX.fan(); confetti(180);
    var msg = worldEnd ? HD.PHRASES.worldDone : HD.PHRASES.levelDone; play('n:' + msg, msg);
    var m = modal('<h2 class="gold">' + (all ? 'أنت بطل الحروف! 🏆' : worldEnd ? 'أنهيت العالم! 🌟' : 'فزت بالمستوى! 🎉') + '</h2><div class="stars">' + [1, 2, 3].map(function (k) { return '<span class="' + (k <= st ? '' : 'off') + '">⭐</span>'; }).join('') + '</div><p>ربحت ' + (G.pts + bonus) + ' نقطة</p><div class="row" style="margin-top:14px">' + (nxt ? '<button class="btn green" id="m1">المستوى التالي ◀</button>' : '') + '<button class="btn ghost" id="m2">الخريطة</button></div>', { sticky: true });
    var b1 = m.querySelector('#m1'); if (b1) b1.onclick = function () { startLevel(nxt); };
    m.querySelector('#m2').onclick = function () { go('map'); };
  }

  /* ============ ساحة الألعاب (بلا ميكروفون) ============ */
  var GAMES = [
    { id: 'pick', em: '👂', name: 'استمع واختر', desc: 'اسمع الكلمة واختر الصحيحة بين كلمات متشابهة' },
    { id: 'build', em: '🧩', name: 'ركّب الكلمة', desc: 'رتّب المقاطع لتبني الكلمة' },
    { id: 'order', em: '🚂', name: 'قطار الجملة', desc: 'رتّب الكلمات لتكوّن جملة صحيحة' },
    { id: 'hunt', em: '🔎', name: 'صيّاد الحروف', desc: 'اصطد الحرف بين الحروف المتشابهة' }
  ];
  var CONF = ['بتثني', 'جحخ', 'دذ', 'رز', 'سش', 'صض', 'طظ', 'عغ', 'فق'];
  var GM = null, GTOK = 0;
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function startGame(kind) { GM = { kind: kind, r: 0, total: 6, err: 0, pts: 0, lock: false }; go('game'); }
  function renderGame() {
    var g = GAMES.filter(function (x) { return x.id === GM.kind; })[0];
    $app.innerHTML = '<div class="play rise">' + topbar(true) + '<div class="glass stage"><div class="gtitle"><span class="sticker y">' + g.em + ' ' + g.name + '</span><span class="pill" id="gr"></span></div><div id="gb"></div></div></div>';
    wireTop(function () { go('map'); });
    nextRound();
  }
  function nextRound() {
    if (GM.r >= GM.total) return gameDone();
    GM.r++; GM.lock = false; GM.err0 = GM.err; var gr = document.getElementById('gr'); if (gr) gr.textContent = GM.r + ' / ' + GM.total;
    ({ pick: gPick, build: gBuild, order: gOrder, hunt: gHunt })[GM.kind]();
  }
  function roundOk(extra) {
    GM.lock = true; var e = GM.err - GM.err0, p = e === 0 ? 10 : 5; GM.pts += p; S.points += p; save();
    var pe = document.getElementById('pts'); if (pe) pe.textContent = S.points;
    SFX.win(); confetti(40);
    var msg = rnd([HD.PHRASES.great1, HD.PHRASES.great2, HD.PHRASES.great3]);
    (async function () { if (extra) await extra(); await play('n:' + msg, msg); await wait(250); if (view === 'game') nextRound(); })();
  }
  function logBad(w) { var r = S.stats.w[w] = S.stats.w[w] || { ok: 0, bad: 0 }; r.bad++; save(); }
  function logOk(w) { var r = S.stats.w[w] = S.stats.w[w] || { ok: 0, bad: 0 }; r.ok++; save(); }
  function gameDone() {
    var st = GM.err === 0 ? 3 : GM.err <= 3 ? 2 : 1, bonus = 10; S.points += bonus; save(); SFX.fan(); confetti(160);
    play('n:' + HD.PHRASES.levelDone, HD.PHRASES.levelDone);
    var m = modal('<h2>أحسنت يا بطل! 🎉</h2><div class="stars">' + [1, 2, 3].map(function (k) { return '<span class="' + (k <= st ? '' : 'off') + '">⭐</span>'; }).join('') + '</div><p>ربحت ' + (GM.pts + bonus) + ' نقطة</p><div class="row" style="margin-top:12px"><button class="btn green" id="g1">العب مرة أخرى</button><button class="btn ghost" id="g2">الخريطة</button></div>', { sticky: true });
    var k = GM.kind; m.querySelector('#g1').onclick = function () { startGame(k); }; m.querySelector('#g2').onclick = function () { go('map'); };
  }
  function wordPool() { return HD.WORDS.map(function (w) { return w[0]; }); }
  /* استمع واختر */
  function gPick() {
    var pool = wordPool(), w = rnd(pool), n = HD.norm(w);
    var dis = pool.filter(function (x) { return x !== w; }).map(function (x) { return { x: x, s: HD.similarity(n, HD.norm(x)) + Math.random() * .15 }; }).sort(function (a, b) { return b.s - a.s; }).slice(0, 3).map(function (o) { return o.x; });
    var opts = shuffle(dis.concat([w])), box = document.getElementById('gb');
    box.innerHTML = '<p class="hint" style="margin:10px 0 0">اضغط على السماعة، ثم اختر الكلمة التي سمعتها</p><button class="bigplay" id="bp" aria-label="استمع">🔊</button><div class="opts" id="op">' + opts.map(function (o) { return '<button class="opt" data-w="' + esc(o) + '">' + o + '</button>'; }).join('') + '</div>';
    var say = function () { stopAudio(); play('n:' + w, w); };
    document.getElementById('bp').onclick = function () { ac(); say(); };
    document.getElementById('op').onclick = function (e) {
      var b = e.target.closest('.opt'); if (!b || GM.lock) return; ac();
      if (b.dataset.w === w) { b.classList.add('right'); logOk(w); roundOk(); }
      else { GM.err++; logBad(w); var k = HD.norm(w)[0] + '>' + HD.norm(b.dataset.w)[0]; b.classList.add('wrong'); SFX.soft(); setTimeout(function () { b.classList.remove('wrong'); }, 450); say(); }
    };
    setTimeout(say, 350);
  }
  /* ألعاب الترتيب */
  function tileGame(units, whole, unitKey, title) {
    var order = units.map(function (u, i) { return i; }), tries = 0, pos = 0, box = document.getElementById('gb');
    do { order = shuffle(order); tries++; } while (tries < 8 && order.every(function (o, i) { return o === i; }));
    box.innerHTML = '<p class="hint" style="margin:10px 0 0">' + title + '</p><div class="slots" id="sl">' + units.map(function () { return '<div class="slot"></div>'; }).join('') + '</div><div class="tiles" id="ti">' + order.map(function (o) { return '<button class="tile" data-o="' + o + '">' + units[o] + '</button>'; }).join('') + '</div><div class="row" style="margin-top:14px"><button class="btn cyan" id="hp">🔊 اسمع الإجابة</button></div>';
    document.getElementById('hp').onclick = function () { ac(); stopAudio(); play('n:' + whole, whole); };
    document.getElementById('ti').onclick = function (e) {
      var b = e.target.closest('.tile'); if (!b || GM.lock) return; ac(); var o = +b.dataset.o;
      if (units[o] === units[pos]) {
        var sl = document.querySelectorAll('#sl .slot')[pos]; sl.textContent = units[o]; sl.classList.add('f'); b.classList.add('used'); pos++; SFX.tap(); play(unitKey + units[o], units[o]);
        if (pos === units.length) { logOk(whole.split(' ')[0]); roundOk(function () { return wait(500).then(function () { return play('n:' + whole, whole); }); }); }
      } else { GM.err++; b.classList.add('shake'); SFX.soft(); setTimeout(function () { b.classList.remove('shake'); }, 480); }
    };
  }
  function gBuild() {
    var pool = wordPool().filter(function (w) { return HD.syllabify(w).length >= 2; }), w = rnd(pool), e = HD.LETTERS.length; // كلمات بمقطعين فأكثر
    var pic = ''; HD.WORDS.forEach(function (x) { if (x[0] === w) pic = x[1]; });
    tileGame(HD.syllabify(w), w, 's:', 'رتّب المقاطع لتبني الكلمة ' + pic);
  }
  function gOrder() {
    var pool = HD.PHRASES2.concat(HD.SENTENCES.map(function (x) { return x[0]; })).filter(function (t) { var n = t.split(' ').length; return n >= 2 && n <= 5; }), t = rnd(pool);
    tileGame(t.split(' '), t, 'n:', 'رتّب الكلمات لتصير جملة صحيحة');
  }
  /* صيّاد الحروف */
  function gHunt() {
    var grp = rnd(CONF), ls = grp.split(''), t = rnd(ls), others = ls.filter(function (x) { return x !== t; });
    var rest = HD.LETTERS.map(function (l) { return l[0]; }).filter(function (x) { return x !== 'هـ' && x !== t && others.indexOf(x) < 0; });
    var nT = 4, cells = [], i;
    for (i = 0; i < nT; i++) cells.push(t);
    for (i = 0; i < 4; i++) cells.push(others.length ? rnd(others) : rnd(rest));
    shuffle(rest).slice(0, 4).forEach(function (x) { cells.push(x); });
    cells = shuffle(cells); var found = 0, box = document.getElementById('gb');
    box.innerHTML = '<p class="hint" style="margin:10px 0 6px">اصطد كل الحروف المطابقة لهذا الحرف</p><div class="target">' + t + '</div><div class="hunt" id="hn">' + cells.map(function (c, k) { return '<button class="opt" data-k="' + k + '">' + c + '</button>'; }).join('') + '</div>';
    document.getElementById('hn').onclick = function (e) {
      var b = e.target.closest('.opt'); if (!b || GM.lock || b.classList.contains('right')) return; ac();
      var c = cells[+b.dataset.k];
      if (c === t) { b.classList.add('right'); found++; SFX.star(); if (found === nT) { var r = S.stats.l[t] = S.stats.l[t] || { ok: 0, bad: 0 }; r.ok++; save(); roundOk(); } }
      else { GM.err++; var r2 = S.stats.l[t] = S.stats.l[t] || { ok: 0, bad: 0 }; r2.bad++; var kk = t + '>' + c; S.stats.c[kk] = (S.stats.c[kk] || 0) + 1; save(); b.classList.add('wrong'); SFX.soft(); setTimeout(function () { b.classList.remove('wrong'); }, 450); }
    };
  }

  /* ============ الإعدادات ============ */
  function openSettings() {
    var m = modal('<h2 class="gold">الإعدادات</h2><div style="display:grid;gap:10px;margin-top:10px">' +
      '<button class="btn ghost" id="s1">' + (S.set.sound ? '🔊 الصوت: يعمل' : '🔇 الصوت: متوقف') + '</button>' +
      '<button class="btn ghost" id="s2">' + (S.set.color ? '🎨 تلوين المقاطع: يعمل' : '🎨 تلوين المقاطع: متوقف') + '</button>' +
      '<button class="btn ghost" id="s3">' + (S.set.mode === 'tiles' ? '🧩 طريقة اللعب: بالنقر' : S.set.mode === 'mic' ? '🎤 طريقة اللعب: ميكروفون' : '✨ طريقة اللعب: تلقائي') + '</button>' +
      '<button class="btn ghost" id="s6">🔊 اختبار صوت المساعدة</button><button class="btn ghost" id="s4">🦸 تغيير البطل</button><button class="btn ghost" id="s5">🧠 كيف يعمل الذكاء الاصطناعي؟</button>' + '</div>');
    m.querySelector('#s1').onclick = function () { S.set.sound = !S.set.sound; if (!S.set.sound) stopAudio(); save(); m.close(); openSettings(); };
    m.querySelector('#s2').onclick = function () { S.set.color = !S.set.color; save(); m.close(); if (view === 'play') renderGate(); else openSettings(); };
    m.querySelector('#s3').onclick = function () { S.set.mode = S.set.mode === 'auto' ? 'mic' : S.set.mode === 'mic' ? 'tiles' : 'auto'; G && (G.forceTiles = false); save(); m.close(); if (view === 'play') attemptUI(); openSettings(); };
    m.querySelector('#s6').onclick = function () { unlockAudio(); stopAudio(); play('n:' + HD.PHRASES.soundTest, HD.PHRASES.soundTest).then(function () { toast('إذا لم تسمع الصوت: ارفع صوت الجهاز، وأغلق الوضع الصامت، وافتح اللعبة في Chrome أو Safari', 5000); }); };
    m.querySelector('#s4').onclick = function () { m.close(); draft = { charId: S.charId, photo: S.photo, name: S.name }; go('start'); };
    m.querySelector('#s5').onclick = function () { m.close(); aboutAI(); };
  }
  function aboutAI() {
    modal('<h2 class="gold">كيف يساعدك الذكاء الاصطناعي؟</h2><div style="text-align:start"><p>🎤 <b>يستمع لقراءتك:</b> يحوّل صوتك إلى نص عبر خدمة التعرّف على الكلام في المتصفح (Web Speech API).</p><p>🔍 <b>يفهم أين تعثّرت:</b> يقارن ما قرأته بالنص حرفًا حرفًا، ويضيء الحرف أو الكلمة التي تحتاج تدريبًا فقط، دون أي رسالة سلبية.</p><p>🧠 <b>يتكيّف معك:</b> يتتبّع الحروف المتشابهة التي تلتبس عليك ويبني «تمرين البطل الذكي» الخاص بك.</p><p>🔊 <b>الأصوات:</b> مسجّلة مسبقًا بصوت عصبي عربي، لتعمل على أي جهاز.</p><p class="hint">اللعبة أداة تدريب مساندة وليست وسيلة تشخيص أو علاج. تُحفظ بياناتك على جهازك فقط.</p></div>');
  }

  /* ============ التقرير ============ */
  var GROUPS = ['باتثني', 'جحخ', 'دذ', 'رز', 'سش', 'صض', 'طظ', 'عغ', 'فق'];
  function renderReport() {
    var st = S.stats, ls = Object.keys(st.l).map(function (k) { var r = st.l[k], t = r.ok + r.bad; return { k: k, t: t, bad: r.bad, rate: t ? r.bad / t : 0 }; }).filter(function (x) { return x.t >= 2; });
    var hardest = ls.filter(function (x) { return x.bad > 0; }).sort(function (a, b) { return b.rate - a.rate || b.bad - a.bad; }).slice(0, 6);
    var conf = Object.keys(st.c).map(function (k) { return { k: k, n: st.c[k] }; }).sort(function (a, b) { return b.n - a.n; }).slice(0, 5);
    var ws = Object.keys(st.w).map(function (k) { return { k: k, bad: st.w[k].bad, t: st.w[k].ok + st.w[k].bad }; }).filter(function (x) { return x.bad > 0; }).sort(function (a, b) { return b.bad - a.bad; }).slice(0, 5);
    var tot = 0, okc = 0; Object.keys(st.w).forEach(function (k) { tot += st.w[k].ok + st.w[k].bad; okc += st.w[k].ok; });
    var acc = tot ? Math.round(okc / tot * 100) : 0, doneL = LEVELS.filter(lvDone).length, starsN = 0; for (var k in S.levels) starsN += S.levels[k].stars;
    var sug = [];
    conf.forEach(function (c) { var p = c.k.split('>'); sug.push('التباس بين «' + p[0] + '» و«' + p[1] + '» (' + c.n + ' مرات): جرّب تمارين مقارنة صوتية وبصرية بين الحرفين.'); });
    hardest.slice(0, 3).forEach(function (h) { var g = GROUPS.filter(function (x) { return x.indexOf(h.k) >= 0; })[0]; if (g) sug.push('الحرف «' + h.k + '» يشبه شكلًا الحروف (' + g.split('').join(' ') + '): ركّز على النقاط وموضعها.'); });
    if (!sug.length) sug.push(tot ? 'لا توجد صعوبات متكررة حتى الآن. استمر في اللعب بانتظام لبضع دقائق يوميًّا.' : 'العب بضع مستويات لتظهر هنا تحليلات الذكاء الاصطناعي.');
    $app.innerHTML = topbar(true) + '<div class="rise"><h2 class="gold" style="font-size:2.3rem;margin:12px 0">تقرير ' + esc(S.name || 'البطل') + '</h2><div class="hint">لولي الأمر أو المعلّم · ' + new Date().toLocaleDateString('ar') + '</div>' +
      '<div class="grid"><div class="glass stat"><b class="gold">' + doneL + '/' + LEVELS.length + '</b><small>مستويات منجزة</small></div><div class="glass stat"><b class="gold">' + starsN + '</b><small>نجوم</small></div><div class="glass stat"><b class="gold">' + S.points + '</b><small>نقاط</small></div><div class="glass stat"><b class="gold">' + acc + '%</b><small>دقة القراءة</small></div></div>' +
      '<div class="glass sec"><h3>الحروف التي تحتاج تدريبًا</h3>' + (hardest.length ? hardest.map(function (h) { var p = Math.round(h.rate * 100); return '<div class="lrow"><div class="l">' + h.k + '</div><div class="b"><i style="width:' + Math.max(8, p) + '%;background:linear-gradient(90deg,#ffa24a,#ff4fa3)"></i></div><small>' + h.bad + ' من ' + h.t + '</small></div>'; }).join('') : '<p class="hint">لا بيانات كافية بعد.</p>') + '</div>' +
      '<div class="glass sec"><h3>كلمات تحتاج مراجعة</h3>' + (ws.length ? '<p style="font-size:1.4rem">' + ws.map(function (w) { return esc(w.k); }).join('  ·  ') + '</p>' : '<p class="hint">لا توجد كلمات متعثّر بها.</p>') + '</div>' +
      '<div class="glass sec"><h3>اقتراحات التدريب</h3><ul>' + sug.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div>' +
      '<div class="row noprint" style="margin:16px 0"><button class="btn cyan" id="pr">🖨️ طباعة / حفظ PDF</button><button class="btn ghost" id="ex">💾 تصدير البيانات</button><button class="btn ghost" id="rs">إعادة البدء</button></div>' +
      '<div class="disc">أبطال الحروف أداة تدريب مساندة للقراءة، وليست وسيلة تشخيص أو علاج. النتائج مؤشرات لعب فقط، وللتقييم المتخصص يُرجى مراجعة مختص. تُخزَّن البيانات على هذا الجهاز فقط.</div></div>';
    wireTop(function () { go('map'); });
    document.getElementById('pr').onclick = function () { window.print(); };
    document.getElementById('ex').onclick = function () { var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify({ name: S.name, points: S.points, levels: S.levels, stats: S.stats }, null, 1)], { type: 'application/json' })); a.download = 'huroof-report.json'; a.click(); };
    document.getElementById('rs').onclick = function () { var m = modal('<h2 class="gold">إعادة البدء؟</h2><p>سيُحذف التقدم والتقارير من هذا الجهاز.</p><div class="row" style="margin-top:12px"><button class="btn ghost" id="n1">إلغاء</button><button class="btn pink" id="n2">نعم، احذف</button></div>'); m.querySelector('#n1').onclick = m.close; m.querySelector('#n2').onclick = function () { S = fresh(); save(); draft = null; go('start'); }; };
  }

  /* ============ تشغيل ============ */
  window.HDtest = { S: function () { return S; }, evaluate: evaluate, go: go, LEVELS: LEVELS, startLevel: startLevel, judge: judge };
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(function () { });
  go(S.started ? 'map' : 'start');
})();

