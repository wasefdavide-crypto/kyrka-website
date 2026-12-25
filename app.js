const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

const translations = {
  sv: { home:"Hem",church:"Kyrkan",newcomers:"Ny i kyrkan",liturgy:"Gudomliga liturgin",tasbeha:"Tasbeha & lovsång",calendar:"Samlingar & kalender",community:"Gemenskap",contact:"Kontakt",social:"Sociala medier",faith:"Vår tro",history:"Kyrkans historia",anthony:"St. Antonius",kyrillos:"Påve Kirellos VI",welcome:"Välkommen till kyrkan",heroTitle:"Låt ditt hjärta<br>finna ett hem.",heroText:"Vi möts i bön, tro och gemenskap i den koptisk-ortodoxa traditionen.",viewCalendar:"Se kalendern",newHere:"Ny i kyrkan",nextService:"Nästa gudstjänst",allWelcome:"Alla är välkomna",quote:"“Vi samlas för att be, lära och växa tillsammans i Kristus.”",faithTitle:"En tro i Kristus,<br>den helige och leve.",trinity:"Treenigheten" },
  en: { home:"Home",church:"Church",newcomers:"New to church",liturgy:"Divine Liturgy",tasbeha:"Tasbeha & praise",calendar:"Gatherings & calendar",community:"Community",contact:"Contact",social:"Social media",faith:"Our faith",history:"Church history",anthony:"St. Anthony",kyrillos:"Pope Kyrillos VI",welcome:"Welcome to church",heroTitle:"Let your heart<br>find a home.",heroText:"We gather in prayer, faith and fellowship in the Coptic Orthodox tradition.",viewCalendar:"View calendar",newHere:"New to church",nextService:"Next service",allWelcome:"Everyone is welcome",quote:"“We gather to pray, learn and grow together in Christ.”",faithTitle:"Faith in Christ,<br>the living God.",trinity:"The Trinity" },
  ar: { home:"الرئيسية",church:"الكنيسة",newcomers:"جديد في الكنيسة",liturgy:"القداس الإلهي",tasbeha:"التسبحة والتمجيد",calendar:"الاجتماعات والتقويم",community:"المجتمع",contact:"اتصل بنا",social:"وسائل التواصل",faith:"إيماننا",history:"تاريخ الكنيسة",anthony:"القديس أنطونيوس",kyrillos:"البابا كيرلس السادس",welcome:"أهلاً بك في الكنيسة",heroTitle:"دع قلبك<br>يجد مكاناً له.",heroText:"نجتمع للصلاة والإيمان والشركة ضمن التقليد القبطي الأرثوذكسي.",viewCalendar:"عرض التقويم",newHere:"جديد في الكنيسة",nextService:"الصلاة القادمة",allWelcome:"الجميع مرحب به",quote:"نلتقي للصلاة والتعلم والنمو معاً في المسيح.",faithTitle:"الإيمان بالمسيح<br>الإله الحي.",trinity:"الثالوث" }
};
Object.assign(translations.sv, {
  backupNav: "Säkerhetskopia", backupTitle: "Spara en egen kopia.",
  backupDescription: "Hämta de sparade projektfilerna från GitHub och spara zip-filen på din egen enhet. Du behöver vara inloggad på ett GitHub-konto som har tillgång till det privata repot.",
  backupLimit: "Kopian innehåller den senaste sparade versionen på projektets arbetsgren, inte chattens historik eller filer som inte finns i repot. Framtida ändringar ingår först när de har sparats där.",
  backupDownload: "Ladda ner zip", backupView: "Visa filerna på GitHub ↗"
});
Object.assign(translations.en, {
  backupNav: "Backup", backupTitle: "Save your own copy.",
  backupDescription: "Download the saved project files from GitHub and keep the zip file on your device. You must be signed in to a GitHub account with access to the private repository.",
  backupLimit: "The copy contains the latest saved version on the project branch, not the chat history or files outside the repository. Future changes are included only after they are saved there.",
  backupDownload: "Download zip", backupView: "View files on GitHub ↗"
});
Object.assign(translations.ar, {
  backupNav: "نسخة احتياطية", backupTitle: "احتفظ بنسختك الخاصة.",
  backupDescription: "نزّل ملفات المشروع المحفوظة من GitHub واحتفظ بملف zip على جهازك. يجب تسجيل الدخول بحساب GitHub لديه صلاحية الوصول إلى المستودع الخاص.",
  backupLimit: "تحتوي النسخة على آخر إصدار محفوظ في فرع المشروع، ولا تحتوي على سجل المحادثة أو الملفات الموجودة خارج المستودع. لن تظهر التغييرات المستقبلية إلا بعد حفظها هناك.",
  backupDownload: "تنزيل ملف zip", backupView: "عرض الملفات على GitHub ↗"
});
const savedLanguage = localStorage.getItem("church-language") || "sv";
function setLanguage(language) {
  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  $$("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;
    if (translations[language]?.[key]) element.innerHTML = translations[language][key];
  });
  $("#languageLabel").textContent = language.toUpperCase();
  localStorage.setItem("church-language", language);
  renderCalendar();
}
$("#languageLabel").textContent = savedLanguage.toUpperCase();

const languageButton = $("#languageButton");
const languageMenu = $("#languageMenu");
languageButton.addEventListener("click", () => {
  const open = languageMenu.classList.toggle("open");
  languageButton.setAttribute("aria-expanded", String(open));
});
$$("[data-language]").forEach(button => button.addEventListener("click", () => {
  setLanguage(button.dataset.language);
  languageMenu.classList.remove("open");
  languageButton.setAttribute("aria-expanded", "false");
}));
document.addEventListener("click", event => {
  if (!event.target.closest(".sidebar-tools")) languageMenu.classList.remove("open");
});

const savedTheme = localStorage.getItem("church-theme") || "light";
function setTheme(theme) {
  document.body.classList.toggle("dark", theme === "dark");
  $("#themeIcon").textContent = theme === "dark" ? "☀" : "☾";
  localStorage.setItem("church-theme", theme);
}
setTheme(savedTheme);
$("#themeButton").addEventListener("click", () => setTheme(document.body.classList.contains("dark") ? "light" : "dark"));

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
$$(".main-nav a").forEach(link => link.addEventListener("click", () => {
  $("#sidebar").classList.remove("open");
  $$(".main-nav a").forEach(item => item.classList.remove("active"));
  link.classList.add("active");
}));

$$(".tab").forEach(button => button.addEventListener("click", () => {
  $$(".tab").forEach(tab => tab.classList.remove("active"));
  $$(".tab-panel").forEach(panel => panel.classList.remove("active"));
  button.classList.add("active");
  $("#" + button.dataset.tab).classList.add("active");
}));

let shownMonth = new Date();
shownMonth = new Date(shownMonth.getFullYear(), shownMonth.getMonth(), 1);
let selectedDate = new Date();
const schedule = {0:{name:"Gudomlig liturgi",time:"08:15–11:00"},1:{name:"Lovsång på koptiska",time:"17:30–19:00"},3:{name:"Gudomlig liturgi",time:"17:30–19:00"},5:{name:"Gudomlig liturgi",time:"05:00–07:00"}};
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
  for(let day=1;day<=count;day++){const date=new Date(year,month,day);const button=document.createElement("button");button.type="button";button.textContent=day;if(schedule[date.getDay()])button.classList.add("has-event");if(date.toDateString()===selectedDate.toDateString())button.classList.add("selected");button.addEventListener("click",()=>{selectedDate=date;renderCalendar();});grid.append(button)}
  $("#gregorianDate").textContent=new Intl.DateTimeFormat(locale,{dateStyle:"long"}).format(selectedDate);
  try{$("#copticDate").textContent=new Intl.DateTimeFormat(locale+"-u-ca-coptic",{day:"numeric",month:"long",year:"numeric"}).format(selectedDate)}catch(e){$("#copticDate").textContent=""}
}
$("#prevMonth").addEventListener("click",()=>{shownMonth=new Date(shownMonth.getFullYear(),shownMonth.getMonth()-1,1);renderCalendar()});
$("#nextMonth").addEventListener("click",()=>{shownMonth=new Date(shownMonth.getFullYear(),shownMonth.getMonth()+1,1);renderCalendar()});
renderCalendar();
setLanguage(savedLanguage);

function nextLiturgy() {
  const now=new Date();
  const candidates=[0,3,5].map(day=>{
    const date=new Date(now);const delta=(day-date.getDay()+7)%7;date.setDate(now.getDate()+delta);date.setHours(day===5?5:day===0?8:17,day===0?15:30,0,0);if(date<=now){date.setDate(date.getDate()+7*(day===0?1:1))}
    return date;
  });
  return candidates.sort((a,b)=>a-b)[0];
}
function updateCountdown(){
  const target=nextLiturgy();const diff=Math.max(0,target-new Date());const days=Math.floor(diff/86400000),hours=Math.floor(diff%86400000/3600000),minutes=Math.floor(diff%3600000/60000),seconds=Math.floor(diff%60000/1000);
  $("#countdown").textContent=[days,hours,minutes,seconds].map(n=>String(n).padStart(2,"0")).join(" : ");
}
updateCountdown();setInterval(updateCountdown,1000);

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
