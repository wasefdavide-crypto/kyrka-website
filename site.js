const translations = {
  en: {
    church: 'COPTIC ORTHODOX CHURCH', menu: 'Menu', navFaith: 'Our faith', navCalendar: 'Calendar', navCommunity: 'Community', navContact: 'Contact', navLogin: 'Member pages ↗', language: 'Language',
    heroEyebrow: 'A CHURCH FOR ALL GENERATIONS', heroTitle: 'A place for faith,<br>hope and community.', heroCopy: 'Welcome to St. Anthony and St. Kyrillos Coptic Orthodox Church. There is a place for you here.', heroCalendar: 'View the calendar ↗', heroExplore: 'New to church? Learn more →', address: 'Kalkstensgatan 5', welcome: 'COME AS YOU ARE',
    introLabel: 'WELCOME HOME', introTitle: 'Together in<br>Christ.', introCopy: 'The church is more than a building. It is a community where we pray, grow in faith and share life together.', introLink: 'Explore our community →',
    scheduleLabel: 'WE GATHER IN PRAYER', scheduleTitle: 'Weekly services', scheduleNote: 'The calendar shows regular weekly times. Changes and feast days are not yet displayed.', sunday: 'SUNDAY', wednesday: 'WEDNESDAY', friday: 'FRIDAY', monday: 'MONDAY', liturgy: 'Divine Liturgy', praiseCoptic: 'Praise in Coptic',
    faithLabel: 'GET TO KNOW THE CHURCH', faithTitle: 'A living tradition.', faithIntro: 'Whether you are curious or want to deepen your faith, you are welcome to discover more.',
    faithTab: 'Our faith <span>+</span>', faithText: 'We believe in one God: the Father, the Son and the Holy Spirit. Jesus Christ is fully God and fully human. Through his life, death and resurrection we are offered new life. The Bible, prayer, worship and the sacraments are part of the living tradition of the Church.',
    historyTab: 'Church history <span>+</span>', historyText: 'According to Church tradition, the Evangelist Mark brought Christianity to Alexandria in the first century. Through the centuries, the Church in Egypt has preserved its faith, liturgy and Coptic heritage. Today Coptic Orthodox parishes can be found around the world.',
    anthonyTab: 'St. Anthony the Great <span>+</span>', anthonyText: 'Anthony was born in Egypt around 251. He chose a life of prayer and simplicity in the desert. People sought his guidance, and he became an example for Christian monasticism. According to tradition he died in 356.',
    kyrillosTab: 'Pope Kyrillos VI <span>+</span>', kyrillosText: 'Pope Kyrillos VI was the 116th Pope of Alexandria and led the Church from 1959 to 1971. He is remembered for his prayer, humility and care for people. He was canonised in 2013.',
    calendarLabel: 'WHAT IS HAPPENING?', calendarTitle: 'Church calendar.', calendarIntro: 'Select a date to see its events and Coptic date.', selectedDay: 'SELECTED DAY', synaxTitle: 'Synaxarium', synaxText: 'The Swedish Synaxarium for this day is not yet available. The content needs to be prepared and reviewed before publication.',
    communityLabel: 'THERE IS A PLACE FOR YOU', communityTitle: 'Our community.', communityIntro: 'All ages gather to learn, sing, pray and share life.', sundaySchool: 'Sunday school', schoolCopy: 'Preschool, primary, middle and secondary school, and upper secondary school.', youth: 'Youth', youthCopy: 'Youth activity from 18:30. The day will be announced.', music: 'Song & music', musicCopy: 'Church choir, taraneem and praise in Coptic, Arabic and Swedish. The time for Arabic and Swedish praise will be announced.', activities: 'Learn & connect', activitiesCopy: 'Bible studies, children’s activities, outings and games.',
    memberLabel: 'FOR OUR COMMUNITY', memberTitle: 'Member pages.', memberCopy: 'A space for members and leaders to gather around their class.', memberNotice: 'Sign-in and class pages are not yet active. They need a secure database and configuration before use.',
    contactLabel: 'WE ARE HERE', contactTitle: 'Welcome<br>to our church.', contactCopy: 'We look forward to meeting you.', visit: 'VISIT US', map: 'View map ↗', contactPeople: 'PRIESTS & DEACON', contactPending: 'Contact details will be added later.', social: 'SOCIAL MEDIA', socialPending: 'Links will be added later.', footer: 'A community rooted in Christ.', top: 'Back to top ↑',
    noEvents: 'No scheduled events for this day.', recurring: 'Recurring weekly event. Times may change on feast days.', previous: 'Previous month', next: 'Next month'
  },
  ar: {
    church: 'الكنيسة القبطية الأرثوذكسية', menu: 'القائمة', navFaith: 'إيماننا', navCalendar: 'التقويم', navCommunity: 'خدماتنا', navContact: 'اتصل بنا', navLogin: 'صفحات الأعضاء ↗', language: 'اللغة',
    heroEyebrow: 'كنيسة لكل الأجيال', heroTitle: 'مكان للإيمان<br>والرجاء والمحبة.', heroCopy: 'أهلاً بكم في كنيسة القديس الأنبا أنطونيوس والقديس البابا كيرلس القبطية الأرثوذكسية. هنا مكان لكل واحد منكم.', heroCalendar: 'عرض التقويم ↗', heroExplore: 'جديد في الكنيسة؟ اعرف المزيد ←', address: 'Kalkstensgatan 5', welcome: 'أهلاً بك كما أنت',
    introLabel: 'أهلاً بك في بيتك', introTitle: 'معاً في<br>المسيح.', introCopy: 'الكنيسة أكثر من مبنى. إنها جماعة نلتقي فيها للصلاة والنمو في الإيمان ومشاركة الحياة.', introLink: 'اكتشف مجتمعنا ←',
    scheduleLabel: 'نجتمع للصلاة', scheduleTitle: 'صلوات الأسبوع', scheduleNote: 'يعرض التقويم المواعيد الأسبوعية المعتادة. لا تظهر التغييرات والأعياد بعد.', sunday: 'الأحد', wednesday: 'الأربعاء', friday: 'الجمعة', monday: 'الاثنين', liturgy: 'القداس الإلهي', praiseCoptic: 'تسبحة باللغة القبطية',
    faithLabel: 'تعرّف على الكنيسة', faithTitle: 'تقليد حي.', faithIntro: 'سواء كنت ترغب في التعرف على الكنيسة أو تعميق إيمانك، فأنت مدعو لاكتشاف المزيد.',
    faithTab: 'إيماننا <span>+</span>', faithText: 'نؤمن بإله واحد: الآب والابن والروح القدس. يسوع المسيح إله حق وإنسان حق. بحياته وموته وقيامته نُمنح حياة جديدة. الكتاب المقدس والصلاة والعبادة والأسرار جزء من تقليد الكنيسة الحي.',
    historyTab: 'تاريخ الكنيسة <span>+</span>', historyText: 'بحسب تقليد الكنيسة، جاء القديس مرقس الإنجيلي بالمسيحية إلى الإسكندرية في القرن الأول. حافظت الكنيسة في مصر على إيمانها وليتورجيتها وتراثها القبطي عبر القرون. واليوم توجد كنائس قبطية أرثوذكسية في أنحاء العالم.',
    anthonyTab: 'القديس الأنبا أنطونيوس <span>+</span>', anthonyText: 'وُلد أنطونيوس في مصر نحو عام ٢٥١. اختار حياة الصلاة والبساطة في البرية. طلب الناس إرشاده وأصبح مثالاً للحياة الرهبانية المسيحية. وبحسب التقليد تنيح عام ٣٥٦.',
    kyrillosTab: 'البابا كيرلس السادس <span>+</span>', kyrillosText: 'كان البابا كيرلس السادس البطريرك الـ١١٦ للإسكندرية وقاد الكنيسة من ١٩٥٩ إلى ١٩٧١. يُذكر بحياته المملوءة صلاة وتواضعاً واهتماماً بالناس. أُعلن قديساً عام ٢٠١٣.',
    calendarLabel: 'ماذا يحدث في كنيستنا؟', calendarTitle: 'تقويم الكنيسة.', calendarIntro: 'اختر يوماً لعرض المناسبات والتاريخ القبطي.', selectedDay: 'اليوم المختار', synaxTitle: 'السنكسار', synaxText: 'السنكسار السويدي لهذا اليوم غير متاح بعد. يجب إعداد المحتوى ومراجعته قبل نشره.',
    communityLabel: 'هنا مكان لك', communityTitle: 'مجتمعنا.', communityIntro: 'نجتمع من جميع الأعمار لنتعلم ونرنم ونصلي ونشارك الحياة.', sundaySchool: 'مدارس الأحد', schoolCopy: 'الحضانة والمراحل الابتدائية والإعدادية والثانوية.', youth: 'الشباب', youthCopy: 'نشاط الشباب من الساعة 18:30. سيتم الإعلان عن اليوم لاحقاً.', music: 'الترانيم والموسيقى', musicCopy: 'كورال الكنيسة والترانيم والتسبحة بالقبطية والعربية والسويدية. سيُعلن موعد التسبيح بالعربية والسويدية لاحقاً.', activities: 'نتعلم ونجتمع', activitiesCopy: 'دراسات الكتاب المقدس وخدمات الأطفال والرحلات والألعاب.',
    memberLabel: 'لأعضاء كنيستنا', memberTitle: 'صفحات الأعضاء.', memberCopy: 'مساحة يجتمع فيها الأعضاء والخدام حول فصولهم.', memberNotice: 'تسجيل الدخول وصفحات الفصول غير مفعّلة بعد. تحتاج إلى قاعدة بيانات آمنة وإعدادات قبل استخدامها.',
    contactLabel: 'نحن هنا', contactTitle: 'أهلاً بك<br>في كنيستنا.', contactCopy: 'نتطلع إلى لقائك.', visit: 'زورونا', map: 'عرض الخريطة ↗', contactPeople: 'الآباء الكهنة والشمّاس', contactPending: 'ستضاف معلومات التواصل لاحقاً.', social: 'وسائل التواصل الاجتماعي', socialPending: 'ستضاف الروابط لاحقاً.', footer: 'جماعة متأصلة في المسيح.', top: 'العودة للأعلى ↑',
    noEvents: 'لا توجد مناسبات مجدولة لهذا اليوم.', recurring: 'موعد أسبوعي متكرر. قد تتغير المواعيد في الأعياد.', previous: 'الشهر السابق', next: 'الشهر التالي'
  }
};

const original = new Map([...document.querySelectorAll('[data-t]')].map(element => [element, element.innerHTML]));
const languageSelect = document.querySelector('#language');
let language = localStorage.getItem('church-language') || 'sv';
if (!['sv', 'en', 'ar'].includes(language)) language = 'sv';
let selected = new Date();
selected = new Date(selected.getFullYear(), selected.getMonth(), selected.getDate());
let displayed = new Date(selected.getFullYear(), selected.getMonth(), 1);
const locales = { sv: 'sv-SE', en: 'en-GB', ar: 'ar-EG' };
const messages = {
  sv: { noEvents: 'Inga schemalagda händelser denna dag.', recurring: 'Återkommande varje vecka. Tider kan ändras vid högtider.', previous: 'Föregående månad', next: 'Nästa månad' },
  en: translations.en,
  ar: translations.ar
};
const events = {
  0: { key: 'liturgy', time: '08:15–11:00' },
  1: { key: 'praiseCoptic', time: '17:30–19:00' },
  3: { key: 'liturgy', time: '17:30–19:00' },
  5: { key: 'liturgy', time: '05:00–07:00' }
};
const eventNames = {
  sv: { liturgy: 'Gudomlig liturgi', praiseCoptic: 'Lovsång på koptiska' },
  en: { liturgy: 'Divine Liturgy', praiseCoptic: 'Praise in Coptic' },
  ar: { liturgy: 'القداس الإلهي', praiseCoptic: 'تسبحة باللغة القبطية' }
};

function renderCalendar() {
  const locale = locales[language];
  const year = displayed.getFullYear();
  const month = displayed.getMonth();
  document.querySelector('#month').textContent = new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric' }).format(displayed);
  document.querySelector('#prev').setAttribute('aria-label', messages[language].previous);
  document.querySelector('#next').setAttribute('aria-label', messages[language].next);
  const weekdays = document.querySelector('#weekdays');
  weekdays.replaceChildren();
  for (let day = 0; day < 7; day++) {
    const label = document.createElement('span');
    label.textContent = new Intl.DateTimeFormat(locale, { weekday: 'short' }).format(new Date(2024, 0, 1 + day));
    weekdays.append(label);
  }
  const grid = document.querySelector('#days');
  grid.replaceChildren();
  const offset = (new Date(year, month, 1).getDay() + 6) % 7;
  for (let i = 0; i < offset; i++) grid.append(document.createElement('span'));
  const count = new Date(year, month + 1, 0).getDate();
  for (let day = 1; day <= count; day++) {
    const date = new Date(year, month, day);
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = day;
    button.setAttribute('aria-label', new Intl.DateTimeFormat(locale, { dateStyle: 'full' }).format(date));
    button.setAttribute('aria-pressed', String(date.getTime() === selected.getTime()));
    if (date.getTime() === selected.getTime()) button.classList.add('selected');
    if (events[date.getDay()]) button.classList.add('has-event');
    button.addEventListener('click', () => { selected = date; renderCalendar(); });
    grid.append(button);
  }
  document.querySelector('#selectedDate').textContent = new Intl.DateTimeFormat(locale, { dateStyle: 'full' }).format(selected);
  document.querySelector('#copticDate').textContent = new Intl.DateTimeFormat(`${locale}-u-ca-coptic`, { day: 'numeric', month: 'long', year: 'numeric' }).format(selected);
  const eventContainer = document.querySelector('#dayEvents');
  eventContainer.replaceChildren();
  const event = events[selected.getDay()];
  if (!event) {
    const p = document.createElement('p');
    p.textContent = messages[language].noEvents;
    eventContainer.append(p);
    return;
  }
  const details = document.createElement('details');
  details.className = 'day-event';
  const summary = document.createElement('summary');
  summary.textContent = `${eventNames[language][event.key]} · ${event.time}`;
  const description = document.createElement('p');
  description.textContent = messages[language].recurring;
  details.append(summary, description);
  eventContainer.append(details);
}

function setLanguage(nextLanguage) {
  language = nextLanguage;
  languageSelect.value = language;
  document.documentElement.lang = language;
  document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  for (const [element, html] of original) {
    element.innerHTML = language === 'sv' ? html : (translations[language][element.dataset.t] ?? html);
  }
  localStorage.setItem('church-language', language);
  renderCalendar();
}

languageSelect.addEventListener('change', event => setLanguage(event.target.value));
document.querySelector('#prev').addEventListener('click', () => { displayed = new Date(displayed.getFullYear(), displayed.getMonth() - 1, 1); renderCalendar(); });
document.querySelector('#next').addEventListener('click', () => { displayed = new Date(displayed.getFullYear(), displayed.getMonth() + 1, 1); renderCalendar(); });
const menuButton = document.querySelector('#menuButton');
const nav = document.querySelector('#nav');
menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});
nav.addEventListener('click', event => {
  if (event.target.closest('a')) {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  }
});
setLanguage(language);
