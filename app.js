const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

const translations = {
  sv: { home:"Hem",church:"Kyrkan",newcomers:"Ny i kyrkan",liturgy:"Gudomliga liturgin",tasbeha:"Tasbeha & lovsång",calendar:"Samlingar & kalender",community:"Gemenskap",contact:"Kontakt",social:"Sociala medier",faith:"Vår tro",history:"Kyrkans historia",anthony:"St. Antonius",kyrillos:"Påve Kirellos VI",welcome:"Välkommen till kyrkan",heroTitle:"Låt ditt hjärta<br>finna ett hem.",heroText:"Vi möts i bön, tro och gemenskap i den koptisk-ortodoxa traditionen.",viewCalendar:"Se kalendern",newHere:"Ny i kyrkan",nextService:"Nästa gudstjänst",allWelcome:"Alla är välkomna",quote:"“Vi samlas för att be, lära och växa tillsammans i Kristus.”",faithTitle:"En tro i Kristus,<br>den helige och leve.",trinity:"Treenigheten" },
  en: { home:"Home",church:"Church",newcomers:"New to church",liturgy:"Divine Liturgy",tasbeha:"Tasbeha & praise",calendar:"Gatherings & calendar",community:"Community",contact:"Contact",social:"Social media",faith:"Our faith",history:"Church history",anthony:"St. Anthony",kyrillos:"Pope Kyrillos VI",welcome:"Welcome to church",heroTitle:"Let your heart<br>find a home.",heroText:"We gather in prayer, faith and fellowship in the Coptic Orthodox tradition.",viewCalendar:"View calendar",newHere:"New to church",nextService:"Next service",allWelcome:"Everyone is welcome",quote:"“We gather to pray, learn and grow together in Christ.”",faithTitle:"Faith in Christ,<br>the living God.",trinity:"The Trinity" },
  ar: { home:"الرئيسية",church:"الكنيسة",newcomers:"جديد في الكنيسة",liturgy:"القداس الإلهي",tasbeha:"التسبحة والتمجيد",calendar:"الاجتماعات والتقويم",community:"المجتمع",contact:"اتصل بنا",social:"وسائل التواصل",faith:"إيماننا",history:"تاريخ الكنيسة",anthony:"القديس أنطونيوس",kyrillos:"البابا كيرلس السادس",welcome:"أهلاً بك في الكنيسة",heroTitle:"دع قلبك<br>يجد مكاناً له.",heroText:"نجتمع للصلاة والإيمان والشركة ضمن التقليد القبطي الأرثوذكسي.",viewCalendar:"عرض التقويم",newHere:"جديد في الكنيسة",nextService:"الصلاة القادمة",allWelcome:"الجميع مرحب به",quote:"نلتقي للصلاة والتعلم والنمو معاً في المسيح.",faithTitle:"الإيمان بالمسيح<br>الإله الحي.",trinity:"الثالوث" }
};
Object.assign(translations.sv, {
  musicAndLanguage: "Sång & språk",
  galleryKicker: "Vår församling", galleryTitle: "Bilder från vår kyrka.",
  galleryPrevious: "Föregående", galleryNext: "Nästa", galleryPause: "Pausa bildspel", galleryPlay: "Starta bildspel",
  galleryChurch: "Kyrkorummet", galleryNativity: "Julkrubban", galleryService: "Gudstjänst i kyrkan",
  galleryClergy: "Församlingen samlad i kyrkan", galleryCommunity: "Gemenskap utomhus",
  galleryTrip: "På utflykt tillsammans", galleryPerformance: "En föreställning i kyrkan",
  welcome: "Välkommen till vår församling",
  heroTitle: "Välkommen till<br><em>St. Antonius &amp;<br>St. Kirellos</em><br>koptisk-ortodoxa kyrkan",
  heroText: "Vi är en koptisk-ortodox gemenskap i Norrköping. Kom som du är och fira gudstjänst med oss.",
  planVisit: "Planera ditt besök →", exploreSynaxarium: "Utforska synaxariet", divineLiturgy: "Gudomlig liturgi",
  days: "Dagar", hours: "Timmar", minutes: "Minuter", seconds: "Sekunder",
  copticCalendar: "Koptiska kalendern", copticToday: "Dagens koptiska datum",
  readSynaxarium: "Läs dagens synaxarium →", synaxarium: "Synaxarium", saintsForDay: "Helgonen för dagen.",
  synaxIntro: "Läs om kyrkans helgon och minnesdagar. Välj ett datum för att se den dagens koptiska datum och tillgängliga berättelser.",
  chooseDate: "Välj datum", selectedCopticDate: "Valt koptiskt datum",
  synaxIncomplete: "Synaxariet är ännu inte komplett. Listan kan sakna helgon och minnesdagar; alla datum har ännu inte granskade texter.",
  synaxSource: "Datumuppgifter: St. Taklas synaxarieregister. De svenska sammanfattningarna är skrivna för denna sida.",
  synaxUnavailable: "Det finns ännu inga publicerade berättelser för detta datum.",
  copticUnavailable: "Det koptiska datumet kan inte visas i den här webbläsaren.",
  lukeTitle: "Den helige Lukas Stylitens reliker", lukeText: "Kyrkan minns att den helige Lukas reliker fördes till Konstantinopel.",
  elijahTitle: "Den helige Elia från berget Bishaw", elijahText: "Kyrkan minns den helige Elias bortgång.",
  antonyTitle: "St. Antonius den stores bortgång", antonyText: "Antonius levde i Egypten och blev en förebild för det kristna klosterlivet genom sitt liv i bön och enkelhet.",
  eventsOnDate: "Händelser på valt datum", regularEventsOnly: "Här visas ordinarie veckotider. Ändringar och extra händelser visas inte ännu.",
  noRegularEvents: "Inga ordinarie händelser den här dagen.", weeklyEvent: "Återkommer varje vecka. Tiden kan ändras vid högtider.",
  praiseCoptic: "Lovsång på koptiska",
  backupNav: "Säkerhetskopia", backupTitle: "Spara en egen kopia.",
  backupDescription: "Hämta de sparade projektfilerna från GitHub och spara zip-filen på din egen enhet. Du behöver vara inloggad på ett GitHub-konto som har tillgång till det privata repot.",
  backupLimit: "Kopian innehåller den senaste sparade versionen på projektets arbetsgren, inte chattens historik eller filer som inte finns i repot. Framtida ändringar ingår först när de har sparats där.",
  backupDownload: "Ladda ner zip", backupView: "Visa filerna på GitHub ↗"
});
Object.assign(translations.en, {
  musicAndLanguage: "Song & language",
  galleryKicker: "Our parish", galleryTitle: "Images from our church.",
  galleryPrevious: "Previous", galleryNext: "Next", galleryPause: "Pause slideshow", galleryPlay: "Play slideshow",
  galleryChurch: "Inside the church", galleryNativity: "The nativity scene", galleryService: "Worship in church",
  galleryClergy: "The parish gathered in church", galleryCommunity: "Fellowship outdoors",
  galleryTrip: "An outing together", galleryPerformance: "A performance in church",
  welcome: "Welcome to our parish",
  heroTitle: "Welcome to<br><em>St. Anthony &amp;<br>St. Kyrillos</em><br>Coptic Orthodox Church",
  heroText: "We are a Coptic Orthodox community in Norrköping. Come as you are and worship with us.",
  planVisit: "Plan your visit →", exploreSynaxarium: "Explore the Synaxarium", divineLiturgy: "Divine Liturgy",
  days: "Days", hours: "Hours", minutes: "Minutes", seconds: "Seconds",
  copticCalendar: "Coptic calendar", copticToday: "Today's Coptic date",
  readSynaxarium: "Read today's Synaxarium →", synaxarium: "Synaxarium", saintsForDay: "Saints of the day.",
  synaxIntro: "Read about the Church's saints and commemorations. Choose a date to see its Coptic date and available stories.",
  chooseDate: "Choose a date", selectedCopticDate: "Selected Coptic date",
  synaxIncomplete: "The Synaxarium is not yet complete. Saints and commemorations may be missing, and not every date has reviewed texts.",
  synaxSource: "Dates: St. Takla's Synaxarium index. The short summaries were written for this site.",
  synaxUnavailable: "There are no published stories for this date yet.",
  copticUnavailable: "The Coptic date cannot be displayed in this browser.",
  lukeTitle: "The relics of St. Luke the Stylite", lukeText: "The Church commemorates the transfer of St. Luke's relics to Constantinople.",
  elijahTitle: "St. Elijah of Mount Bishaw", elijahText: "The Church commemorates the departure of St. Elijah.",
  antonyTitle: "The departure of St. Anthony the Great", antonyText: "Anthony lived in Egypt and became an example of Christian monastic life through prayer and simplicity.",
  eventsOnDate: "Events on the selected date", regularEventsOnly: "Regular weekly times are shown here. Changes and additional events are not yet displayed.",
  noRegularEvents: "No regular events on this day.", weeklyEvent: "Takes place weekly. Times may change on feast days.",
  praiseCoptic: "Praise in Coptic",
  backupNav: "Backup", backupTitle: "Save your own copy.",
  backupDescription: "Download the saved project files from GitHub and keep the zip file on your device. You must be signed in to a GitHub account with access to the private repository.",
  backupLimit: "The copy contains the latest saved version on the project branch, not the chat history or files outside the repository. Future changes are included only after they are saved there.",
  backupDownload: "Download zip", backupView: "View files on GitHub ↗"
});
Object.assign(translations.ar, {
  musicAndLanguage: "الترانيم واللغة",
  galleryKicker: "كنيستنا", galleryTitle: "صور من كنيستنا.",
  galleryPrevious: "السابق", galleryNext: "التالي", galleryPause: "إيقاف عرض الصور", galleryPlay: "تشغيل عرض الصور",
  galleryChurch: "داخل الكنيسة", galleryNativity: "مغارة الميلاد", galleryService: "الصلاة في الكنيسة",
  galleryClergy: "اجتماع الكنيسة", galleryCommunity: "شركة في الهواء الطلق",
  galleryTrip: "رحلة معاً", galleryPerformance: "عرض في الكنيسة",
  welcome: "أهلاً بكم في كنيستنا",
  heroTitle: "أهلاً بكم في<br><em>كنيسة الأنبا أنطونيوس<br>والبابا كيرلس</em><br>القبطية الأرثوذكسية",
  heroText: "نحن جماعة قبطية أرثوذكسية في نورشوبينغ. تعال كما أنت وصلِّ معنا.",
  planVisit: "خطط لزيارتك ←", exploreSynaxarium: "اكتشف السنكسار", divineLiturgy: "القداس الإلهي",
  days: "أيام", hours: "ساعات", minutes: "دقائق", seconds: "ثوانٍ",
  copticCalendar: "التقويم القبطي", copticToday: "التاريخ القبطي اليوم",
  readSynaxarium: "اقرأ سنكسار اليوم ←", synaxarium: "السنكسار", saintsForDay: "قديسو اليوم.",
  synaxIntro: "اقرأ عن قديسي الكنيسة وتذكاراتها. اختر تاريخاً لعرض التاريخ القبطي والقصص المتاحة.",
  chooseDate: "اختر التاريخ", selectedCopticDate: "التاريخ القبطي المختار",
  synaxIncomplete: "السنكسار غير مكتمل بعد. قد تنقصه أسماء قديسين وتذكارات، ولم تُراجع نصوص جميع الأيام.",
  synaxSource: "مصدر التواريخ: فهرس سنكسار الأنبا تكلا. الملخصات القصيرة مكتوبة لهذا الموقع.",
  synaxUnavailable: "لا توجد قصص منشورة لهذا التاريخ بعد.",
  copticUnavailable: "لا يمكن عرض التاريخ القبطي في هذا المتصفح.",
  lukeTitle: "رفات القديس لوقا العمودي", lukeText: "تذكر الكنيسة نقل رفات القديس لوقا إلى القسطنطينية.",
  elijahTitle: "القديس إيليا بجبل بشواو", elijahText: "تذكر الكنيسة نياحة القديس إيليا.",
  antonyTitle: "نياحة القديس أنطونيوس الكبير", antonyText: "عاش أنطونيوس في مصر وصار مثالاً للحياة الرهبانية المسيحية بصلاته وبساطته.",
  eventsOnDate: "أحداث اليوم المختار", regularEventsOnly: "تظهر المواعيد الأسبوعية المعتادة هنا. لا تظهر التغييرات والفعاليات الإضافية بعد.",
  noRegularEvents: "لا توجد فعاليات أسبوعية معتادة في هذا اليوم.", weeklyEvent: "موعد أسبوعي متكرر. قد يتغير في الأعياد.",
  praiseCoptic: "تسبحة باللغة القبطية",
  backupNav: "نسخة احتياطية", backupTitle: "احتفظ بنسختك الخاصة.",
  backupDescription: "نزّل ملفات المشروع المحفوظة من GitHub واحتفظ بملف zip على جهازك. يجب تسجيل الدخول بحساب GitHub لديه صلاحية الوصول إلى المستودع الخاص.",
  backupLimit: "تحتوي النسخة على آخر إصدار محفوظ في فرع المشروع، ولا تحتوي على سجل المحادثة أو الملفات الموجودة خارج المستودع. لن تظهر التغييرات المستقبلية إلا بعد حفظها هناك.",
  backupDownload: "تنزيل ملف zip", backupView: "عرض الملفات على GitHub ↗"
});
const storedLanguage = localStorage.getItem("church-language");
const savedLanguage = translations[storedLanguage] ? storedLanguage : "sv";
function setLanguage(language) {
  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  $$("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;
    if (translations[language]?.[key]) element.innerHTML = translations[language][key];
  });
  $("#languageLabel").textContent = language.toUpperCase();
  $("#mobileLanguage").value = language;
  localStorage.setItem("church-language", language);
  renderCalendar();
  updateCountdown();
  document.dispatchEvent(new CustomEvent("church:language", { detail: language }));
}
$("#languageLabel").textContent = savedLanguage.toUpperCase();

const languageButton = $("#languageButton");
const languageMenu = $("#languageMenu");
languageButton.addEventListener("click", () => {
  const open = languageMenu.classList.toggle("open");
  languageButton.setAttribute("aria-expanded", String(open));
});
$$("[data-language]", languageMenu).forEach(button => button.addEventListener("click", () => {
  setLanguage(button.dataset.language);
  languageMenu.classList.remove("open");
  languageButton.setAttribute("aria-expanded", "false");
}));
document.addEventListener("click", event => {
  if (!event.target.closest(".sidebar-tools")) {
    languageMenu.classList.remove("open");
    languageButton.setAttribute("aria-expanded", "false");
  }
});
$("#mobileLanguage").addEventListener("change", event => setLanguage(event.target.value));

const savedTheme = localStorage.getItem("church-theme") || "light";
function setTheme(theme) {
  document.body.classList.toggle("dark", theme === "dark");
  $("#themeIcon").textContent = theme === "dark" ? "☀" : "☾";
  $("#mobileTheme").textContent = theme === "dark" ? "☀" : "☾";
  localStorage.setItem("church-theme", theme);
}
setTheme(savedTheme);
$("#themeButton").addEventListener("click", () => setTheme(document.body.classList.contains("dark") ? "light" : "dark"));
$("#mobileTheme").addEventListener("click", () => setTheme(document.body.classList.contains("dark") ? "light" : "dark"));

const navGroups = $$(".nav-group-title");
navGroups.forEach(button => button.addEventListener("click", () => {
  const menu = button.nextElementSibling;
  const willOpen = !menu.classList.contains("open");
  navGroups.forEach(other => { other.setAttribute("aria-expanded","false"); other.nextElementSibling.classList.remove("open"); });
  if (willOpen) { button.setAttribute("aria-expanded","true"); menu.classList.add("open"); }
}));

$("#menuButton").addEventListener("click", () => {
  const open = $("#sidebar").classList.toggle("open");
  $("#menuButton").setAttribute("aria-expanded", String(open));
});
$$(".main-nav a, .sidebar-visit").forEach(link => link.addEventListener("click", () => {
  $("#sidebar").classList.remove("open");
  $("#menuButton").setAttribute("aria-expanded", "false");
  $$(".main-nav a").forEach(item => item.classList.remove("active"));
  link.classList.add("active");
}));

function activateWorshipTab(id) {
  const button = $(`.tab[data-tab="${id}"]`);
  const panel = document.getElementById(id);
  if (!button || !panel) return;
  $$(".tab").forEach(tab => tab.classList.remove("active"));
  $$(".tab-panel").forEach(panel => panel.classList.remove("active"));
  button.classList.add("active");
  panel.classList.add("active");
}
$$(".tab").forEach(button => button.addEventListener("click", () => activateWorshipTab(button.dataset.tab)));
$$("[data-open-tab]").forEach(link => link.addEventListener("click", () => activateWorshipTab(link.dataset.openTab)));
window.addEventListener("hashchange", () => activateWorshipTab(location.hash.slice(1)));
activateWorshipTab(location.hash.slice(1));

function todayInChurch() {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Europe/Stockholm", year: "numeric", month: "numeric", day: "numeric"
  }).formatToParts(new Date());
  const fields = Object.fromEntries(parts.filter(part => part.type !== "literal").map(part => [part.type, Number(part.value)]));
  return new Date(fields.year, fields.month - 1, fields.day, 12);
}
let selectedDate = todayInChurch();
let shownMonth = new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1);
function copticDateLabel(date, locale, language) {
  try {
    CopticCalendar.dateParts(date);
    return new Intl.DateTimeFormat(locale + "-u-ca-coptic", { day: "numeric", month: "long", year: "numeric" }).format(date);
  } catch (error) {
    return translations[language].copticUnavailable;
  }
}
function dateInputValue(date) {
  return `${String(date.getFullYear()).padStart(4, "0")}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}
function renderCopticCalendar() {
  const language = document.documentElement.lang;
  const locale = { sv: "sv-SE", en: "en-GB", ar: "ar-EG" }[language];
  const today = todayInChurch();
  $("#todayCopticDate").textContent = copticDateLabel(today, locale, language);
  $("#todayGregorianDate").textContent = new Intl.DateTimeFormat(locale, { dateStyle: "long" }).format(today);
  const label = copticDateLabel(selectedDate, locale, language);
  $("#copticDate").textContent = label;
  $("#synaxCopticDate").textContent = label;
  $("#synaxDate").value = dateInputValue(selectedDate);
  const container = $("#synaxEntries");
  container.replaceChildren();
  let entries = [];
  try {
    entries = CopticCalendar.entriesFor(selectedDate);
  } catch (error) {
    const message = document.createElement("p");
    message.textContent = translations[language].copticUnavailable;
    container.append(message);
    return;
  }
  if (!entries.length) {
    const message = document.createElement("p");
    message.textContent = translations[language].synaxUnavailable;
    container.append(message);
    return;
  }
  for (const [title, text] of entries) {
    const article = document.createElement("article");
    const heading = document.createElement("h3");
    const description = document.createElement("p");
    heading.textContent = translations[language][title];
    description.textContent = translations[language][text];
    article.append(heading, description);
    container.append(article);
  }
}
const schedule = {0:{name:"divineLiturgy",time:"08:15–11:00"},1:{name:"praiseCoptic",time:"17:30–19:00"},3:{name:"divineLiturgy",time:"17:30–19:00"},5:{name:"divineLiturgy",time:"05:00–07:00"}};
function renderCalendar() {
  const lang = document.documentElement.lang;
  const locale = lang === "ar" ? "ar-EG" : lang === "en" ? "en-GB" : "sv-SE";
  $("#calendarMonth").textContent = new Intl.DateTimeFormat(locale,{month:"long",year:"numeric"}).format(shownMonth);
  const weekdayGrid = $("#weekdays");
  weekdayGrid.replaceChildren();
  for(let i=0;i<7;i++){const span=document.createElement("span");span.textContent=new Intl.DateTimeFormat(locale,{weekday:"short"}).format(new Date(2024,0,1+i));weekdayGrid.append(span)}
  const grid=$("#calendarDays");grid.replaceChildren();
  const year=shownMonth.getFullYear(),month=shownMonth.getMonth();
  const offset=(new Date(year,month,1).getDay()+6)%7;
  for(let i=0;i<offset;i++)grid.append(document.createElement("span"));
  const count=new Date(year,month+1,0).getDate();
  for(let day=1;day<=count;day++){const date=new Date(year,month,day,12);const button=document.createElement("button");button.type="button";button.textContent=day;button.setAttribute("aria-label",new Intl.DateTimeFormat(locale,{dateStyle:"full"}).format(date));button.setAttribute("aria-pressed",String(date.toDateString()===selectedDate.toDateString()));if(schedule[date.getDay()])button.classList.add("has-event");if(date.toDateString()===selectedDate.toDateString())button.classList.add("selected");button.addEventListener("click",()=>{selectedDate=date;renderCalendar();});grid.append(button)}
  $("#gregorianDate").textContent=new Intl.DateTimeFormat(locale,{dateStyle:"long"}).format(selectedDate);
  const eventContainer = $("#selectedEvents");
  eventContainer.replaceChildren();
  const event = schedule[selectedDate.getDay()];
  if (event) {
    const details = document.createElement("details");
    const summary = document.createElement("summary");
    summary.textContent = `${translations[lang][event.name]} · ${event.time}`;
    const description = document.createElement("p");
    description.textContent = translations[lang].weeklyEvent;
    details.append(summary, description);
    eventContainer.append(details);
  } else {
    const message = document.createElement("p");
    message.textContent = translations[lang].noRegularEvents;
    eventContainer.append(message);
  }
  renderCopticCalendar();
}
$("#prevMonth").addEventListener("click",()=>{shownMonth=new Date(shownMonth.getFullYear(),shownMonth.getMonth()-1,1);renderCalendar()});
$("#nextMonth").addEventListener("click",()=>{shownMonth=new Date(shownMonth.getFullYear(),shownMonth.getMonth()+1,1);renderCalendar()});
$("#readTodaySynaxarium").addEventListener("click", () => {
  selectedDate = todayInChurch();
  shownMonth = new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1);
  renderCalendar();
});
$("#synaxDate").addEventListener("change", event => {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(event.target.value);
  if (!match) {
    event.target.value = dateInputValue(selectedDate);
    return;
  }
  selectedDate = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]), 12);
  shownMonth = new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1);
  renderCalendar();
});
renderCalendar();
setInterval(renderCopticCalendar, 60000);

const churchTimeZone = "Europe/Stockholm";
const churchTimeParts = new Intl.DateTimeFormat("en-GB", {
  timeZone: churchTimeZone, year: "numeric", month: "2-digit", day: "2-digit",
  hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23"
});
function churchWallTime(year, month, day, hour, minute) {
  const desired = Date.UTC(year, month, day, hour, minute);
  let timestamp = desired;
  for (let attempt = 0; attempt < 3; attempt++) {
    const fields = Object.fromEntries(churchTimeParts.formatToParts(timestamp)
      .filter(part => part.type !== "literal").map(part => [part.type, Number(part.value)]));
    const actual = Date.UTC(fields.year, fields.month - 1, fields.day, fields.hour, fields.minute, fields.second);
    const difference = desired - actual;
    timestamp += difference;
    if (difference === 0) break;
  }
  return new Date(timestamp);
}
function nextLiturgy(now = new Date()) {
  const fields = Object.fromEntries(churchTimeParts.formatToParts(now)
    .filter(part => part.type !== "literal").map(part => [part.type, Number(part.value)]));
  const today = new Date(Date.UTC(fields.year, fields.month - 1, fields.day));
  const candidates = [[0, 8, 15], [3, 17, 30], [5, 5, 0]].map(([day, hour, minute]) => {
    const civilDate = new Date(today);
    civilDate.setUTCDate(today.getUTCDate() + (day - today.getUTCDay() + 7) % 7);
    let target = churchWallTime(civilDate.getUTCFullYear(), civilDate.getUTCMonth(), civilDate.getUTCDate(), hour, minute);
    if (target <= now) {
      civilDate.setUTCDate(civilDate.getUTCDate() + 7);
      target = churchWallTime(civilDate.getUTCFullYear(), civilDate.getUTCMonth(), civilDate.getUTCDate(), hour, minute);
    }
    return target;
  });
  return candidates.sort((a,b)=>a-b)[0];
}
function updateCountdown(){
  const target=nextLiturgy();const diff=Math.max(0,target-new Date());const days=Math.floor(diff/86400000),hours=Math.floor(diff%86400000/3600000),minutes=Math.floor(diff%3600000/60000),seconds=Math.floor(diff%60000/1000);
  [days,hours,minutes,seconds].forEach((value,index)=>{ $(`#${["countDays","countHours","countMinutes","countSeconds"][index]}`).textContent=String(value).padStart(2,"0"); });
  const locale = {sv:"sv-SE",en:"en-GB",ar:"ar-EG"}[document.documentElement.lang] || "sv-SE";
  $("#nextServiceDate").textContent = new Intl.DateTimeFormat(locale,{timeZone:churchTimeZone,weekday:"long",day:"numeric",month:"long",hour:"2-digit",minute:"2-digit"}).format(target);
}
setLanguage(savedLanguage);setInterval(updateCountdown,1000);

const gallerySlides = $$(".church-gallery-slide");
const galleryToggle = $("#galleryToggle");
const galleryCounter = $("#galleryCounter");
const galleryAnnouncement = $("#galleryAnnouncement");
let galleryIndex = 0;
let galleryPlaying = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let galleryTimer;
function showGallerySlide(index, announce = false) {
  galleryIndex = (index + gallerySlides.length) % gallerySlides.length;
  gallerySlides.forEach((slide, i) => {
    slide.classList.toggle("active", i === galleryIndex);
    slide.setAttribute("aria-hidden", String(i !== galleryIndex));
  });
  galleryCounter.textContent = `${galleryIndex + 1} / ${gallerySlides.length}`;
  if (announce) galleryAnnouncement.textContent = `${galleryCounter.textContent}: ${$("figcaption", gallerySlides[galleryIndex]).textContent}`;
}
function updateGalleryPlayback() {
  clearInterval(galleryTimer);
  galleryToggle.dataset.i18n = galleryPlaying ? "galleryPause" : "galleryPlay";
  galleryToggle.textContent = translations[document.documentElement.lang][galleryToggle.dataset.i18n];
  if (galleryPlaying && !document.hidden) galleryTimer = setInterval(() => showGallerySlide(galleryIndex + 1), 6500);
}
$("#galleryPrevious").addEventListener("click", () => { galleryPlaying = false; showGallerySlide(galleryIndex - 1, true); updateGalleryPlayback(); });
$("#galleryNext").addEventListener("click", () => { galleryPlaying = false; showGallerySlide(galleryIndex + 1, true); updateGalleryPlayback(); });
galleryToggle.addEventListener("click", () => { galleryPlaying = !galleryPlaying; updateGalleryPlayback(); });
document.addEventListener("visibilitychange", updateGalleryPlayback);
$("#galleryControls").hidden = false;
updateGalleryPlayback();

const taraneemSearch=$("#taraneemSearch");
function filterTaraneem(){
  const query=taraneemSearch.value.trim().toLower();
  $$("#taraneemList article").forEach(card=>card.hidden=!card.textContent.toLower().includes(query));
}
taraneemSearch.addEventListener("input",filterTaraneem);
$$("[data-filter]").forEach(button=>button.addEventListener("click",()=>{
  const filter=button.dataset.filter;
  $$("#taraneemList article").forEach(card=>card.hidden=filter!=="alla"&&card.dataset.language!==filter);
}));

const francoMap={"ا":"a","أ":"a","إ":"e","آ":"aa","ب":"b","ت":"t","ث":"th","ج":"g","ح":"7","خ":"5","د":"d","ذ":"th","ر":"r","ز":"z","س":"s","ش":"sh","ص":"9","ض":"d","ط":"6","ظ":"z","ع":"3","غ":"gh","ف":"f","ق":"2","ك":"k","ل":"l","م":"m","ن":"n","ه":"h","و":"w","ي":"y","ة":"a","ى":"a"," ":" ","\n":"\n"};
$("#francoInput").addEventListener("input",event=>{$("#francoOutput").textContent=[...event.target.value].map(char=>francoMap[char]||char).join("")});
$("#copyFranco").addEventListener("click",async()=>{try{await navigator.clipboard.writeText($("#francoOutput").textContent);$("#copyFranco").textContent="Kopierad"}catch(e){$("#copyFranco").textContent="Markera texten"}});

const reveals=$$(".section,.hero,.quote-strip");
if("IntersectionObserver" in window){
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.animate([{opacity:0,transform:"translateY(18px)"},{opacity:1,transform:"translateY(0)"}],{duration:650,easing:"cubic-bezier(.2,.7,.2,1)",fill:"both"});observer.unobserve(entry.target)}}),{threshold:.08});
  reveals.forEach(element=>observer.observe(element));
}
