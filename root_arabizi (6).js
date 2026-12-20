(() => {
  const input = document.getElementById("arabizi-input");
  const output = document.getElementById("arabizi-output");
  const status = document.getElementById("arabizi-status");
  const run = document.getElementById("arabizi-run");
  const copy = document.getElementById("arabizi-copy");
  const clear = document.getElementById("arabizi-clear");
  const mapping = document.getElementById("arabizi-mapping");
  if (!input || !output || !status || !run || !copy || !clear || !mapping) return;

  const letterMap = {
    ء: "2", آ: "aa", أ: "a", إ: "e", ا: "a", ى: "a", ة: "a",
    ب: "b", ت: "t", ث: "th", ج: "g", ح: "h", خ: "kh",
    د: "d", ذ: "z", ر: "r", ز: "z", س: "s", ش: "sh",
    ص: "s", ض: "d", ط: "t", ظ: "z", ع: "3", غ: "gh",
    ف: "f", ق: "q", ك: "k", ل: "l", م: "m", ن: "n",
    ه: "h", و: "w", ي: "y", ئ: "2", ؤ: "2", ۀ: "h",
    "َ": "a", "ُ": "o", "ِ": "e", "ً": "an", "ٌ": "on", "ٍ": "en",
    "ّ": "", "ْ": "", "ٰ": "a", "ـ": "",
    "،": ",", "؛": ";", "؟": "?",
    "٠": "0", "١": "1", "٢": "2", "٣": "3", "٤": "4",
    "٥": "5", "٦": "6", "٧": "7", "٨": "8", "٩": "9"
  };
  const copticVocabulary = [
    ["السيدة العذراء مريم", "el Set el Adra Maryam"],
    ["القديسة مريم العذراء", "el Qiddisa Maryam el Adra"],
    ["القديس يوحنا المعمدان", "el Qiddis Youhanna el Ma3madan"],
    ["يوحنا المعمدان", "Youhanna el Ma3madan"],
    ["القديس يوحنا الحبيب", "el Qiddis Youhanna el Habib"],
    ["يوحنا الحبيب", "Youhanna el Habib"],
    ["القديس بولس الرسول", "el Qiddis Boulos el Rasul"],
    ["بولس الرسول", "Boulos el Rasul"],
    ["القديس بطرس الرسول", "el Qiddis Petros el Rasul"],
    ["بطرس الرسول", "Petros el Rasul"],
    ["القديس مار مرقس الرسول", "el Qiddis Mar Morqos el Rasul"],
    ["مار مرقس الرسول", "Mar Morqos el Rasul"],
    ["الأنبا أنطونيوس الكبير", "el Anba Antonios el Kabir"],
    ["أنطونيوس الكبير", "Antonios el Kabir"],
    ["الأنبا أنطونيوس", "el Anba Antonios"],
    ["الأنبا بولا", "el Anba Boulos"],
    ["الأنبا باخوميوس", "el Anba Pachomius"],
    ["الأنبا شنودة رئيس المتوحدين", "el Anba Shenouda Rais el Motawahhedin"],
    ["شنودة رئيس المتوحدين", "Shenouda Rais el Motawahhedin"],
    ["الأنبا شنودة", "el Anba Shenouda"],
    ["الأنبا مقار", "el Anba Maqar"],
    ["الأنبا مكاريوس", "el Anba Makarios"],
    ["الأنبا بيشوي", "el Anba Bishoy"],
    ["الأنبا موسى الأسود", "el Anba Mousa el Aswad"],
    ["موسى الأسود", "Mousa el Aswad"],
    ["الأنبا صموئيل المعترف", "el Anba Samouil el Mo3taref"],
    ["صموئيل المعترف", "Samouil el Mo3taref"],
    ["الأنبا صموئيل", "el Anba Samouil"],
    ["الأنبا إبرآم", "el Anba Abram"],
    ["الأنبا أبرآم", "el Anba Abram"],
    ["الأنبا كيرلس السادس", "el Anba Kirillos el Sades"],
    ["كيرلس السادس", "Kirillos el Sades"],
    ["البابا كيرلس", "el Baba Kirillos"],
    ["البابا شنودة", "el Baba Shenouda"],
    ["البابا تواضروس", "el Baba Tawadros"],
    ["البابا أثناسيوس", "el Baba Athanasius"],
    ["الأنبا أثناسيوس", "el Anba Athanasius"],
    ["أثناسيوس الرسولي", "Athanasius el Rasuli"],
    ["البابا كيرلس عمود الدين", "el Baba Kirillos 3amod el Din"],
    ["كيرلس عمود الدين", "Kirillos 3amod el Din"],
    ["الأنبا ديسقوروس", "el Anba Dioscorus"],
    ["الأنبا ساويرس", "el Anba Severus"],
    ["الأنبا إبرام", "el Anba Abram"],
    ["الأنبا كاراس", "el Anba Karas"],
    ["الأنبا رويس", "el Anba Reweis"],
    ["الأنبا بيمن", "el Anba Bimen"],
    ["الأنبا أبرام", "el Anba Abram"],
    ["القديس مار جرجس", "el Qiddis Mar Guirguis"],
    ["مار جرجس", "Mar Guirguis"],
    ["الشهيد مار مينا", "el Shahid Mar Mina"],
    ["القديس مار مينا", "el Qiddis Mar Mina"],
    ["مار مينا", "Mar Mina"],
    ["الأمير تادرس", "el Amir Tadros"],
    ["الأمير الشهيد تادرس", "el Amir el Shahid Tadros"],
    ["أبو سيفين", "Abu Sefein"],
    ["أبو مقار", "Abu Maqar"],
    ["أبو فانا", "Abu Fana"],
    ["فيلوباتير مرقوريوس", "Philopater Mercurius"],
    ["مار مينا العجائبي", "Mar Mina el 3agaibi"],
    ["القديسة دميانة", "el Qiddisa Demiana"],
    ["القديسة بربارة", "el Qiddisa Barbara"],
    ["القديسة مارينا", "el Qiddisa Marina"],
    ["القديسة دميانة", "el Qiddisa Demiana"],
    ["القديسة يوليانة", "el Qiddisa Yuliana"],
    ["القديسة رفقة", "el Qiddisa Refaqa"],
    ["القديسة فيرينا", "el Qiddisa Verena"],
    ["القديسة كاترين", "el Qiddisa Katrin"],
    ["القديس استفانوس", "el Qiddis Estefanos"],
    ["القديس اسطفانوس", "el Qiddis Estefanos"],
    ["القديس مرقوريوس", "el Qiddis Mercurius"],
    ["القديس ديسقوروس", "el Qiddis Dioscorus"],
    ["القديس إبرام", "el Qiddis Abram"],
    ["القديس متى الرسول", "el Qiddis Matta el Rasul"],
    ["القديس لوقا الرسول", "el Qiddis Louqa el Rasul"],
    ["القديس توما الرسول", "el Qiddis Touma el Rasul"],
    ["القديس يعقوب الرسول", "el Qiddis Ya3qoub el Rasul"],
    ["القديس أندراوس الرسول", "el Qiddis Andrawos el Rasul"],
    ["القديس فيلبس الرسول", "el Qiddis Filibos el Rasul"],
    ["القديس مرقس", "el Qiddis Morqos"],
    ["القديس بولس", "el Qiddis Boulos"],
    ["القديس بطرس", "el Qiddis Petros"],
    ["القديس يعقوب", "el Qiddis Ya3qoub"],
    ["القديس يوسف", "el Qiddis Youssef"],
    ["القديس إبراهيم", "el Qiddis Ibrahim"],
    ["القديس إسحق", "el Qiddis Ishaq"],
    ["القديس يعقوب", "el Qiddis Ya3qoub"],
    ["القديس دانيال", "el Qiddis Daniel"],
    ["النبي داود", "el Nabi Dawood"],
    ["النبي داؤد", "el Nabi Dawood"],
    ["القديس داود", "el Qiddis Dawood"],
    ["القديس داؤد", "el Qiddis Dawood"],
    ["داود", "Dawood"],
    ["داؤد", "Dawood"],
    ["القديس إيليا", "el Qiddis Ilyas"],
    ["القديس أليشع", "el Qiddis Alyasa3"],
    ["القديس يوحنا", "el Qiddis Youhanna"],
    ["القديس ميخائيل", "el Qiddis Mikhail"],
    ["القديس غبريال", "el Qiddis Ghabrial"],
    ["رئيس الملائكة ميخائيل", "Rais el Malaika Mikhail"],
    ["رئيس الملائكة جبرائيل", "Rais el Malaika Ghabrial"],
    ["رئيس الملائكة رافائيل", "Rais el Malaika Rafael"],
    ["الملاك ميخائيل", "el Malak Mikhail"],
    ["الملاك جبرائيل", "el Malak Ghabrial"],
    ["الملاك غبريال", "el Malak Ghabrial"],
    ["السيدة العذراء", "el Set el Adra"],
    ["أم النور", "Om el Nour"],
    ["والدة الإله", "Walidet el Elah"],
    ["العذراء مريم", "el Adra Maryam"],
    ["مار يوحنا", "Mar Youhanna"],
    ["مار بولس", "Mar Boulos"],
    ["مار بطرس", "Mar Petros"],
    ["مار أنطونيوس", "Mar Antonios"],
    ["مار أفرام", "Mar Efram"],
    ["مار إسحق", "Mar Ishaq"],
    ["قديسو الكنيسة", "Qiddisi el Kanisa"],
    ["شهداء الكنيسة", "Shohada el Kanisa"],
    ["الآباء الرسل", "el Aba el Rosol"],
    ["الآباء البطاركة", "el Aba el Batarika"],
    ["آباء البرية", "Aba el Berriya"],
    ["أم الشهداء", "Om el Shohada"],
    ["السيرافيم", "el Seraphim"],
    ["الكاروبيم", "el Cherubim"],
    ["المجامع المسكونية", "el Magame3 el Maskouniya"],
    ["مجمع نيقية", "Magma3 Nicaea"],
    ["مجمع أفسس", "Magma3 Ephesus"],
    ["مجمع القسطنطينية", "Magma3 el Qostantiniya"],
    ["الكنيسة القبطية الأرثوذكسية", "el Kanisa el Qibtiya el Orthodoxiya"],
    ["الكنيسة القبطية", "el Kanisa el Qibtiya"],
    ["الكنيسة الأرثوذكسية", "el Kanisa el Orthodoxiya"],
    ["الكنيسة الرسولية", "el Kanisa el Rosoliya"],
    ["الكنيسة الجامعة", "el Kanisa el Game3a"],
    ["الكنيسة المقدسة", "el Kanisa el Moqaddasa"],
    ["الكنيسة المجيدة", "el Kanisa el Magida"],
    ["الكنيسة", "el Kanisa"],
    ["القداس الإلهي", "el Qoddas el Elahi"],
    ["قداس القديس غريغوريوس", "Qoddas el Qiddis Ghorghorios"],
    ["قداس القديس باسيليوس", "Qoddas el Qiddis Basilios"],
    ["قداس القديس كيرلس", "Qoddas el Qiddis Kirillos"],
    ["القداس الباسيلي", "el Qoddas el Basilios"],
    ["القداس الغريغوري", "el Qoddas el Ghorghorios"],
    ["القداس الكيرلسي", "el Qoddas el Kirillosi"],
    ["صلاة باكر", "Salat Baker"],
    ["صلاة الساعة الثالثة", "Salat el Sa3a el Talta"],
    ["صلاة الساعة السادسة", "Salat el Sa3a el Sadesa"],
    ["صلاة الساعة التاسعة", "Salat el Sa3a el Tase3a"],
    ["صلاة الغروب", "Salat el Ghoroub"],
    ["صلاة النوم", "Salat el Noum"],
    ["صلاة نصف الليل", "Salat Nos el Leil"],
    ["صلاة السجدة", "Salat el Segda"],
    ["صلاة الشكر", "Salat el Shokr"],
    ["صلاة القداس", "Salat el Qoddas"],
    ["الأجبية المقدسة", "el Agpeya el Moqaddasa"],
    ["الأجبية", "el Agpeya"],
    ["القطمارس", "el Qetmaros"],
    ["الإبصلمودية", "el Epsalmodia"],
    ["الإبصلمودية السنوية", "el Epsalmodia el Sanawiya"],
    ["الإبصلمودية الكيهكية", "el Epsalmodia el Kiahkiya"],
    ["رفع بخور عشية", "Raf3 Bakhour 3Ashiya"],
    ["رفع بخور باكر", "Raf3 Bakhour Baker"],
    ["قانون الإيمان", "Qanoun el Iman"],
    ["كيرياليسون", "Kyrie Eleison"],
    ["ثيؤطوكية الأحد", "Theotokia el Ahad"],
    ["أري إبسمارؤوت", "Ari Epsmaroout"],
    ["ثوك تي تي جوم", "Thok Ti Ti Gom"],
    ["بي أو أويك", "Pi Oik"],
    ["فاي إيتاف إنف", "Fai Etaf Enf"],
    ["أجيوس أجيوس أجيوس", "Agios Agios Agios"],
    ["يا كل الصفوف", "Ya Kol el Sofouf"],
    ["يا حمل الله", "Ya Hamal Allah"],
    ["راعي الرعاة", "Ra3i el Ro3ah"],
    ["أبناء النور", "Abna el Nour"],
    ["الإفخارستيا", "el Efkharistia"],
    ["سر الإفخارستيا", "Ser el Efkharistia"],
    ["صلاة الصلح", "Salat el Solh"],
    ["تحليل الخدام", "Tahlil el Khoddam"],
    ["الليتورجيا", "el Litourgia"],
    ["طقس الكنيسة", "Taqs el Kanisa"],
    ["البركة", "el Baraka"],
    ["القرابين", "el Qarabin"],
    ["الشورية", "el Shouriya"],
    ["البخور المقدس", "el Bakhour el Moqaddas"],
    ["طقس أسبوع الآلام", "Taqs Osbou3 el Alam"],
    ["أسبوع الآلام", "Osbou3 el Alam"],
    ["أسبوع البصخة", "Osbou3 el Bascha"],
    ["ليلة أبو غلمسيس", "Leilet Abu Ghalamsis"],
    ["أحد الشعانين", "Ahad el Sha3anin"],
    ["أحد القيامة", "Ahad el Qiyama"],
    ["خميس العهد", "Khamis el 3Ahd"],
    ["جمعة الصلبوت", "Gom3et el Salbout"],
    ["سبت النور", "Sabt el Nour"],
    ["عيد القيامة المجيد", "Eid el Qiyama el Magid"],
    ["عيد القيامة", "Eid el Qiyama"],
    ["عيد الميلاد المجيد", "Eid el Milad el Magid"],
    ["عيد الغطاس", "Eid el Ghetas"],
    ["عيد الظهور الإلهي", "Eid el Zohour el Elahi"],
    ["عيد الصعود", "Eid el So3oud"],
    ["عيد العنصرة", "Eid el 3onsora"],
    ["عيد الرسل", "Eid el Rosol"],
    ["عيد الصليب", "Eid el Salib"],
    ["عيد النيروز", "Eid el Nayrouz"],
    ["عيد استشهاد مار جرجس", "Eid Esteshhad Mar Guirguis"],
    ["عيد دخول المسيح أرض مصر", "Eid Dokhoul el Massih Ard Masr"],
    ["الصوم الكبير المقدس", "el Som el Kabir el Moqaddas"],
    ["الصوم الكبير", "el Som el Kabir"],
    ["صوم الميلاد", "Som el Milad"],
    ["صوم الرسل", "Som el Rosol"],
    ["صوم السيدة العذراء", "Som el Set el Adra"],
    ["الصوم المقدس", "el Som el Moqaddas"],
    ["أربعين يومًا", "Arba3in Yom"],
    ["التناول المقدس", "el Tanawol el Moqaddas"],
    ["سر التناول", "Ser el Tanawol"],
    ["سر المعمودية", "Ser el Ma3moudiya"],
    ["سر الميرون", "Ser el Miroun"],
    ["سر الاعتراف", "Ser el E3teraf"],
    ["سر مسحة المرضى", "Ser Masehat el Marda"],
    ["سر الزيجة", "Ser el Ziga"],
    ["سر الكهنوت", "Ser el Kahenout"],
    ["سر التوبة", "Ser el Tawba"],
    ["الأسرار المقدسة", "el Asrar el Moqaddasa"],
    ["جسد المسيح ودمه", "Gasad el Massih we Dammo"],
    ["جسد الرب ودمه", "Gasad el Rabb we Dammo"],
    ["الخبز والخمر", "el Khobz wel Khamr"],
    ["قربان مقدس", "Qorban Moqaddas"],
    ["المذبح المقدس", "el Mazbah el Moqaddas"],
    ["الهيكل المقدس", "el Haykal el Moqaddas"],
    ["بيت الله", "Beit Allah"],
    ["بيت الرب", "Beit el Rabb"],
    ["الكاهن", "el Kahen"],
    ["الأب الكاهن", "el Ab el Kahen"],
    ["الأسقف", "el Osqof"],
    ["المطران", "el Motran"],
    ["البطريرك", "el Batrak"],
    ["البابا البطريرك", "el Baba el Batrak"],
    ["الشماس", "el Shamas"],
    ["الشمامسة", "el Shamasma"],
    ["المرتل", "el Mortel"],
    ["الخورس", "el Khors"],
    ["خورس الشمامسة", "Khors el Shamasma"],
    ["الشعب", "el Sha3b"],
    ["المؤمنون", "el Mo2menin"],
    ["القديسون", "el Qiddisin"],
    ["الشهداء", "el Shohada"],
    ["النسّاك", "el Nossak"],
    ["الرهبان", "el Rohban"],
    ["الراهبات", "el Rahibat"],
    ["الدير", "el Deir"],
    ["الأديرة", "el Adyira"],
    ["البرية", "el Berriya"],
    ["الصحراء", "el Sahra"],
    ["المتنيح", "el Motneih"],
    ["نياح", "Neyah"],
    ["شفيع", "Shafi3"],
    ["شفاعة القديسين", "Shafa3et el Qiddisin"],
    ["تذكار", "Tezkar"],
    ["تذكار نياحة", "Tezkar Neyahat"],
    ["استشهاد", "Esteshhad"],
    ["عيد استشهاد", "Eid Esteshhad"],
    ["السنكسار", "el Synaxarion"],
    ["السنكساري", "el Synaxarion"],
    ["السيناكساريوم", "el Synaxarion"],
    ["السواعي", "el Sawai"],
    ["القداس", "el Qoddas"],
    ["التسبحة", "el Tasbeha"],
    ["التماجيد", "el Tamagid"],
    ["الذكصولوجية", "el Zoksologia"],
    ["الثيؤطوكية", "el Theotokia"],
    ["الإبصالية", "el Epsalia"],
    ["المرد", "el Mard"],
    ["اللحن", "el Lahn"],
    ["الألحان", "el Alhan"],
    ["المدائح", "el Madaeh"],
    ["الترانيم", "el Taraneem"],
    ["التسابيح", "el Tasabih"],
    ["المزامير", "el Mazamir"],
    ["الإنجيل المقدس", "el Engil el Moqaddas"],
    ["البشارة", "el Beshara"],
    ["القراءات", "el Qeraat"],
    ["العهد القديم", "el 3Ahd el Qadim"],
    ["العهد الجديد", "el 3Ahd el Gedid"],
    ["الكتاب المقدس", "el Ketab el Moqaddas"],
    ["كلمة الله", "Kelmet Allah"],
    ["كلمة الرب", "Kelmet el Rabb"],
    ["المسيح قام", "el Massih Qam"],
    ["بالحقيقة قام", "Belhaqiqa Qam"],
    ["السلام لك يا مريم", "El Salam Laki Ya Maryam"],
    ["السلام لك", "El Salam Lak"],
    ["السلام للكنيسة", "El Salam Lel Kanisa"],
    ["ارحمنا يا الله", "Erhamna Ya Allah"],
    ["ارحمنا يا رب", "Erhamna Ya Rabb"],
    ["يا رب ارحم", "Ya Rabb Erham"],
    ["المجد للآب", "el Magd Lel Ab"],
    ["المجد للابن", "el Magd Lel Ebn"],
    ["المجد للروح القدس", "el Magd Lel Roh el Qoddous"],
    ["المجد لله", "el Magd Lillah"],
    ["لك القوة والمجد", "Lak el Qowa wel Magd"],
    ["قدوس الله", "Qoddous Allah"],
    ["قدوس القوي", "Qoddous el Qawi"],
    ["قدوس الحي", "Qoddous el Hay"],
    ["يا ملك السلام", "Ya Malek el Salam"],
    ["يا مريم العذراء", "Ya Maryam el Adra"],
    ["يا أم النور", "Ya Om el Nour"],
    ["يا شفيعة في جنسنا", "Ya Shafi3a fi Gensena"],
    ["بشفاعة والدة الإله", "Be-shafa3at Walidet el Elah"],
    ["صليبك", "Salibak"],
    ["قيامتك", "Qiyamtak"],
    ["ملكوت السماوات", "Malakout el Samawat"],
    ["ملكوت الله", "Malakout Allah"],
    ["ملكوت السموات", "Malakout el Samawat"],
    ["الحياة الأبدية", "el Hayat el Abadiya"],
    ["نور العالم", "Nour el 3Alam"],
    ["خبز الحياة", "Khobz el Hayat"],
    ["راعي الخراف", "Ra3i el Kherafan"],
    ["الراعي الصالح", "el Ra3i el Saleh"],
    ["ابن الله", "Ebn Allah"],
    ["ابن الإنسان", "Ebn el Ensan"],
    ["روح الله", "Roh Allah"],
    ["روح الرب", "Roh el Rabb"],
    ["الروح القدس", "el Roh el Qoddous"],
    ["يسوع المسيح", "Yasou el Massih"],
    ["يسوع", "Yasou"],
    ["المسيح", "el Massih"],
    ["مار مرقس", "Mar Morqos"],
    ["جرجس", "Guirguis"],
    ["الأنبا", "el Anba"],
    ["انبا", "Anba"],
    ["القديس", "el Qiddis"],
    ["قديس", "Qiddis"],
    ["القديسة", "el Qiddisa"],
    ["شهيد", "Shahid"],
    ["الشهيد", "el Shahid"],
    ["مريم", "Maryam"],
    ["أنطونيوس", "Antonios"],
    ["شنودة", "Shenouda"],
    ["مقار", "Maqar"],
    ["مكاريوس", "Makarios"],
    ["بيشوي", "Bishoy"],
    ["موسى", "Mousa"],
    ["تواضروس", "Tawadros"],
    ["كيرلس", "Kirillos"],
    ["أثناسيوس", "Athanasius"],
    ["صموئيل", "Samouil"],
    ["إبرام", "Abram"],
    ["دميانة", "Demiana"],
    ["بربارة", "Barbara"],
    ["تادرس", "Tadros"],
    ["مرقوريوس", "Mercurius"],
    ["يوحنا", "Youhanna"],
    ["بطرس", "Petros"],
    ["بولس", "Boulos"],
    ["متى", "Matta"],
    ["لوقا", "Louqa"],
    ["توما", "Touma"],
    ["يعقوب", "Ya3qoub"],
    ["ميخائيل", "Mikhail"],
    ["جبرائيل", "Ghabrial"],
    ["رافائيل", "Rafael"],
    ["ملاك", "Malak"],
    ["الملائكة", "el Malaika"],
    ["القديسين", "el Qiddisin"],
    ["الصليب", "el Salib"],
    ["القيامة", "el Qiyama"],
    ["الميلاد", "el Milad"],
    ["الصوم", "el Som"],
    ["الصلاة", "el Salah"],
    ["المذبح", "el Mazbah"],
    ["الإنجيل", "el Engil"],
    ["آمين", "Amin"],
    ["هللويا", "Halleluja"]
  ];
  const diacriticTolerantPattern = term => new RegExp(
    Array.from(term, character =>
      /[\u0600-\u06FF]/.test(character)
        ? `${character}[\\u064B-\\u065F\\u0670\\u0640]*`
        : character.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
    ).join(""),
    "g"
  );
  const copticVocabularyPatterns = [...copticVocabulary]
    .sort((a, b) => b[0].length - a[0].length)
    .map(([term, replacement]) => [diacriticTolerantPattern(term), replacement]);
  const wordReplacements = [
    [/قدوس قدوس قدوس/g, "Qoddous Qoddous Qoddous"],
    [/يسوع المسيح/g, "Yasou el Massih"], [/الإله/g, "el Elah"],
    [/الروح القدس/g, "el Roh el Qoddous"], [/الكتاب المقدس/g, "el Ketab el Moqaddas"],
    [/يا رب ارحم/g, "Ya Rabb erham"], [/عيد الميلاد/g, "Eid el Milad"],
    [/قداسة البابا/g, "Qadasat el Baba"], [/الأنبا بيشوي/g, "el Anba Bishoy"],
    [/انبا بيشوي/g, "Anba Bishoy"], [/الأنبا أثناسيوس/g, "el Anba Athanasius"],
    [/الأنبا موسى/g, "el Anba Mousa"], [/الأنبا إبرام/g, "el Anba Abram"],
    [/الأنبا صموئيل/g, "el Anba Samouil"], [/الأنبا كيرلس/g, "el Anba Kirillos"],
    [/البابا تواضروس/g, "el Baba Tawadros"], [/يسوع/g, "Yasou"],
    [/المسيح/g, "el Massih"], [/مسيح/g, "Massih"], [/الرب/g, "el Rabb"],
    [/ربنا/g, "Rabbena"], [/ربي/g, "Rabbi"], [/ربى/g, "Rabbi"],
    [/الله/g, "Allah"], [/إله/g, "Elah"], [/الآب/g, "el Ab"],
    [/الابن/g, "el Ebn"], [/الروح/g, "el Roh"], [/قدوس/g, "Qoddous"],
    [/تواضروس/g, "Tawadros"], [/البابا/g, "el Baba"], [/قداسة/g, "Qadasat"],
    [/الأنبا/g, "el Anba"], [/انبا/g, "Anba"], [/بيشوي/g, "Bishoy"],
    [/كيرلس/g, "Kirillos"], [/أثناسيوس/g, "Athanasius"], [/مار مينا/g, "Mar Mina"],
    [/مار جرجس/g, "Mar Guirguis"], [/مار مرقس/g, "Mar Morqos"],
    [/القديس/g, "el Qiddis"], [/قديس/g, "qiddis"], [/الشهيد/g, "el Shahid"],
    [/شهيد/g, "shahid"], [/العذراء/g, "el Adra"], [/مريم/g, "Maryam"],
    [/الست العذراء/g, "el Sett el Adra"], [/الكنيسة/g, "el Kanisa"],
    [/كنيسة/g, "kanisa"], [/كنيستنا/g, "kanisetna"], [/المذبح/g, "el Mazbah"],
    [/مذبح/g, "mazbah"], [/القداس/g, "el Qoddas"], [/قداس/g, "qoddas"],
    [/الصلاة/g, "el Salah"], [/صلاة/g, "salah"], [/صلوات/g, "salawat"],
    [/التسبحة/g, "el Tasbeha"], [/تسبحة/g, "tasbeha"], [/الترتيل/g, "el Tarteel"],
    [/ترنيمة/g, "tarnima"], [/ترانيم/g, "taraneem"], [/المزمور/g, "el Mazmour"],
    [/مزمور/g, "mazmour"], [/الإنجيل/g, "el Engil"], [/إنجيل/g, "engil"],
    [/بشفاعة/g, "be-shafa3at"], [/شفاعة/g, "shafa3a"], [/آمين/g, "Amin"],
    [/أمين/g, "Amin"], [/هلليلويا/g, "Halleluja"], [/هللويا/g, "Halleluja"],
    [/يا رب/g, "Ya Rabb"], [/يارب/g, "Ya Rabb"], [/يا ربي/g, "Ya Rabbi"],
    [/يا يسوع/g, "Ya Yasou"], [/قلبي/g, "albi"], [/قلبك/g, "albak"],
    [/قلب/g, "alb"], [/روحي/g, "rohi"], [/روح/g, "roh"], [/حبيبي/g, "habibi"],
    [/حبيب/g, "habib"], [/حبي/g, "hobi"], [/حب/g, "hob"], [/أحلى/g, "ahla"],
    [/احفظني/g, "Ehfazni"], [/احفظنا/g, "Ehfazna"], [/احفظ/g, "Ehfaz"],
    [/راجعلك/g, "rage3lak"], [/راجع/g, "rage3"], [/نبع/g, "nab3"],
    [/صافي/g, "safi"], [/حضن/g, "hedn"], [/دافي/g, "dafi"], [/كافي/g, "kafi"],
    [/مالك/g, "malek"], [/سيد/g, "sayed"], [/عمري/g, "3omri"],
    [/حياتي/g, "hayati"], [/حياتى/g, "hayati"], [/نفسي/g, "nafsi"],
    [/نفس/g, "nafs"], [/فرحان/g, "farhan"], [/فرحت/g, "faraht"],
    [/شكرا/g, "shokran"], [/مجدك/g, "magdak"], [/مجد/g, "magd"],
    [/الشيطان/g, "el shaitan"], [/شيطان/g, "shaitan"], [/ضعف/g, "da3f"],
    [/حاجة/g, "haga"], [/عائلة/g, "3aila"], [/عائلات/g, "3ailat"],
    [/شباب/g, "shabab"], [/طهارة/g, "tahara"], [/عفة/g, "3efa"],
    [/ولدنا/g, "weladna"], [/أولادنا/g, "awladna"], [/أولاد/g, "awlad"],
    [/بنات/g, "banat"], [/بيوت/g, "beyout"], [/باركنا/g, "barekna"],
    [/بارك/g, "barek"], [/سلام/g, "salam"], [/فرحة/g, "farha"],
    [/فرج/g, "farag"], [/رجاء/g, "raga3"], [/إيمان/g, "iman"],
    [/الصليب/g, "el salib"], [/صليب/g, "salib"], [/القيامة/g, "el qiyama"],
    [/قيامة/g, "qiyama"], [/الصوم/g, "el Som"], [/صوم/g, "som"]
  ];
  const mappingItems = [
    ["ح", "h"], ["ع", "3"], ["خ", "kh"], ["غ", "gh"], ["ش", "sh"], ["ج", "g"],
    ["ق", "q"], ["ء", "2"], ["ص", "s"], ["ض", "d"], ["ط", "t"], ["ظ", "z"],
    ["ي", "i / y"], ["و", "ou / w"], ["ة", "a"], ["ال", "el"]
  ];
  const isArabicLetter = character => /[\u0600-\u06FF]/.test(character);
  const consonantSounds = new Set([
    "b", "t", "th", "g", "h", "kh", "d", "z", "r", "s", "sh", "f", "q",
    "k", "l", "m", "n", "3", "2", "gh", "w", "y"
  ]);
  const endsWithConsonant = text =>
    ["kh", "gh", "sh", "th"].some(sound => text.endsWith(sound)) ||
    consonantSounds.has(text.slice(-1));

  function transliterate(source) {
    if (!source || !source.trim()) return "";
    let text = source.normalize("NFC");
    for (const [pattern, replacement] of copticVocabularyPatterns) text = text.replace(pattern, replacement);
    text = text
      .replace(/و[\u064B-\u065F\u0670\u0640]*el(?=\s|$)/g, "wel ")
      .replace(/و[\u064B-\u065F\u0670\u0640]*(?=[A-Za-z])/g, "we ");
    for (const [pattern, replacement] of wordReplacements) text = text.replace(pattern, replacement);
    let result = "";
    const characters = Array.from(text);
    for (let index = 0; index < characters.length; index++) {
      const character = characters[index];
      const previous = characters[index - 1] || "";
      const next = characters[index + 1] || "";
      if (!isArabicLetter(character) && !"ًٌٍَُِّْٰـ".includes(character)) {
        result += character;
        continue;
      }
      if (character === "ا" && next === "ل" && (index === 0 || !isArabicLetter(previous))) {
        result += "el";
        index++;
        continue;
      }
      if (character === "ي" || character === "ى") {
        result += previous && isArabicLetter(previous) && !["ا", "و", "ي"].includes(previous) ? "i" : "y";
        continue;
      }
      if (character === "و") {
        result += previous && isArabicLetter(previous) && !["ا", "و", "ي"].includes(previous) ? "ou" : "w";
        continue;
      }
      const mapped = letterMap[character] ?? character;
      const nextIsVowel = "اويىةًٌٍَُِ".includes(next);
      const nextIsHarakat = "ًٌٍَُِّْ".includes(next);
      if (
        mapped &&
        !"aeiouy".includes(mapped[0]) &&
        mapped !== "3" &&
        mapped !== "2" &&
        result.length > 0 &&
        endsWithConsonant(result) &&
        !nextIsVowel &&
        !nextIsHarakat
      ) {
        result += "كقتطعغحخ".includes(character) ? "e" : "a";
      }
      result += mapped;
    }
    return result
      .replace(/aa+/g, "a")
      .replace(/ee+/g, "i")
      .replace(/ou+/g, "ou")
      .replace(/ii+/g, "i")
      .replace(/([a-z])\1{2,}/g, "$1$1")
      .replace(/\bqalb\b/gi, "alb")
      .replace(/\bqalbi\b/gi, "albi")
      .replace(/\bel\s+el\b/g, "el")
      .replace(/[ \t]+/g, " ")
      .replace(/ *\n */g, "\n")
      .trim()
      .replace(/(^|[.!?]\s*|[\n\r]\s*)([a-z])/g, (_, prefix, letter) => prefix + letter.toUpperCase());
  }
  window.ARABIZI = { transliterate };

  function render() {
    output.value = transliterate(input.value);
    status.textContent = input.value ? "Franko-texten uppdateras medan du skriver." : "Skriv eller klistra in arabisk text för att börja.";
  }

  mappingItems.forEach(([arabic, latin]) => {
    const item = document.createElement("div");
    item.className = "arabizi-map-item";
    const source = document.createElement("span");
    source.lang = "ar";
    source.dir = "rtl";
    source.textContent = arabic;
    const target = document.createElement("strong");
    target.textContent = latin;
    item.append(source, target);
    mapping.append(item);
  });

  input.addEventListener("input", render);
  run.addEventListener("click", render);
  clear.addEventListener("click", () => {
    input.value = "";
    render();
    input.focus();
  });
  copy.addEventListener("click", async () => {
    if (!output.value) {
      status.textContent = "Det finns ingen text att kopiera ännu.";
      return;
    }
    try {
      await navigator.clipboard.writeText(output.value);
      status.textContent = "Franko-texten har kopierats.";
    } catch (error) {
      status.textContent = "Kunde inte kopiera texten. Markera Franko-texten och kopiera den manuellt.";
      console.error("Kopiering av Franko-text misslyckades.", error);
    }
  });
  render();
})();
