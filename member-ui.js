(() => {
  const $ = selector => document.querySelector(selector);
  const $$ = selector => [...document.querySelectorAll(selector)];
  const classes = ["dagis", "lagstadiet", "mellanstadiet", "hogstadiet", "gymnasium"];
  const categories = ["sunday_school", "youth", "choir", "bible", "children", "outings", "taraneem", "games", "praise"];
  const copy = {
    sv: {
      taraneem:"Taraneem-bibliotek", franco:"Arabiska till Franco", choir:"Kyrkokör", members:"Medlem & ledare",
      memberTitle:"Vår gemenskap online.", memberIntro:"Klassens inlägg, samtal och närvaro finns här.",
      classPosts:"Klassens inlägg →", churchFacebook:"Kyrkans sida ↗", signIn:"Logga in", signOut:"Logga ut", signUp:"Skapa konto",
      noSongs:"Biblioteket innehåller inga publicerade sånger ännu.",
      koufDescription:"Instagram och TikTok tillhör KOUF, Koptisk-ortodoxa ungdomsförbundet St. Antonius & St. Kirellos. Facebook är kyrkans sida.",
      email:"E-post", password:"Lösenord", displayName:"Namn som visas", yourClass:"Din söndagsskoleklass",
      classLocked:"Klassvalet kan inte ändras på egen hand efter registreringen. Kontakta kyrkan om det blev fel.",
      viewClass:"Visa klass", category:"Verksamhet", privatePosts:"Inlägg och kommentarer visas bara för den valda klassen, dess ledare och ägaren.",
      newPost:"Skriv ett inlägg", postTitle:"Rubrik", postBody:"Inlägg", publish:"Publicera",
      attendance:"Närvaro & klassöversikt", attendanceDate:"Datum", saveAttendance:"Spara närvaro",
      manageLeaders:"Utse ledare", member:"Medlem", class:"Klass", isLeader:"Ledare för klassen", saveLeader:"Spara ledarval",
      unavailable:"Medlemsfunktionerna är inte anslutna ännu. En administratör behöver konfigurera Supabase.",
      libraryMissing:"Inloggningsbiblioteket kunde inte laddas. Kontakta en administratör.",
      badConfig:"Supabase-inställningarna är ogiltiga. Använd projektets HTTPS-adress och en publik nyckel.",
      loading:"Hämtar medlemsuppgifter …", error:"Något gick fel", noPosts:"Inga inlägg i den här klassen och kategorin ännu.",
      recentPosts:"Visar upp till 100 senaste inlägg.", comments:"Kommentarer", comment:"Din kommentar", send:"Kommentera",
      signedIn:"Inloggad som", signupSuccess:"Kontot är skapat. Du kan nu logga in.",
      signupConfirm:"Kontot skapades inte med en aktiv session. Kontrollera inställningen för e-postbekräftelse eller logga in.",
      postSaved:"Inlägget publicerades.", commentSaved:"Kommentaren publicerades.", attendanceSaved:"Närvaron sparades.",
      leaderSaved:"Ledartilldelningen sparades.", emptyRoster:"Inga medlemmar finns i klassen ännu.",
      attendanceHelp:"Bocka för närvarande. När du sparar markeras övriga som frånvarande.",
      present:"Närvarande", absent:"Frånvarande", unmarked:"Inte registrerade", total:"Totalt",
      all:"Alla verksamheter", dagis:"Dagis", lagstadiet:"Lågstadiet", mellanstadiet:"Mellanstadiet", hogstadiet:"Högstadiet", gymnasium:"Gymnasium",
      sunday_school:"Söndagsskola", youth:"Ungdom", bible:"Bibelstudier", children:"Barn", outings:"Utflykter", games:"Spel", praise:"Lovsång"
    },
    en: {
      taraneem:"Taraneem library", franco:"Arabic to Franco", choir:"Church choir", members:"Members & leaders",
      memberTitle:"Our community online.", memberIntro:"Find your class posts, conversations and attendance here.",
      classPosts:"Class posts →", churchFacebook:"Church page ↗", signIn:"Sign in", signOut:"Sign out", signUp:"Create account",
      noSongs:"There are no published songs in the library yet.",
      koufDescription:"Instagram and TikTok belong to KOUF, the Coptic Orthodox youth association of St. Anthony & St. Kyrillos. Facebook is the church's page.",
      email:"Email", password:"Password", displayName:"Display name", yourClass:"Your Sunday school class",
      classLocked:"You cannot change your class yourself after registering. Contact the church if you chose incorrectly.",
      viewClass:"View class", category:"Activity", privatePosts:"Posts and comments are visible only to the selected class, its leaders and the owner.",
      newPost:"Write a post", postTitle:"Title", postBody:"Post", publish:"Publish",
      attendance:"Attendance & class overview", attendanceDate:"Date", saveAttendance:"Save attendance",
      manageLeaders:"Appoint leaders", member:"Member", class:"Class", isLeader:"Leader for this class", saveLeader:"Save leader assignment",
      unavailable:"Member features are not connected yet. An administrator needs to configure Supabase.",
      libraryMissing:"The sign-in library could not be loaded. Contact an administrator.",
      badConfig:"The Supabase configuration is invalid. Use the project HTTPS URL and a public key.",
      loading:"Loading member information …", error:"Something went wrong", noPosts:"No posts in this class and category yet.",
      recentPosts:"Showing up to the latest 100 posts.", comments:"Comments", comment:"Your comment", send:"Comment",
      signedIn:"Signed in as", signupSuccess:"Your account is ready. You can now sign in.",
      signupConfirm:"The account did not receive an active session. Check email confirmation settings or sign in.",
      postSaved:"Post published.", commentSaved:"Comment published.", attendanceSaved:"Attendance saved.",
      leaderSaved:"Leader assignment saved.", emptyRoster:"There are no members in this class yet.",
      attendanceHelp:"Check those present. When saved, unchecked members are marked absent.",
      present:"Present", absent:"Absent", unmarked:"Not marked", total:"Total",
      all:"All activities", dagis:"Preschool", lagstadiet:"Lower primary", mellanstadiet:"Upper primary", hogstadiet:"Lower secondary", gymnasium:"Upper secondary",
      sunday_school:"Sunday school", youth:"Youth", bible:"Bible studies", children:"Children", outings:"Outings", games:"Games", praise:"Praise"
    },
    ar: {
      taraneem:"مكتبة الترانيم", franco:"العربية إلى فرانكو", choir:"كورال الكنيسة", members:"الأعضاء والخدام",
      memberTitle:"مجتمعنا عبر الإنترنت.", memberIntro:"هنا منشورات فصلك ومحادثاته والحضور.",
      classPosts:"منشورات الفصل ←", churchFacebook:"صفحة الكنيسة ↗", signIn:"تسجيل الدخول", signOut:"تسجيل الخروج", signUp:"إنشاء حساب",
      noSongs:"لا توجد ترانيم منشورة في المكتبة بعد.",
      koufDescription:"حسابا إنستغرام وتيك توك تابعان لاتحاد الشباب القبطي الأرثوذكسي لكنيسة القديسين أنطونيوس وكيرلس، وصفحة فيسبوك للكنيسة.",
      email:"البريد الإلكتروني", password:"كلمة المرور", displayName:"الاسم الظاهر", yourClass:"فصل مدارس الأحد",
      classLocked:"لا يمكنك تغيير الفصل بنفسك بعد التسجيل. تواصل مع الكنيسة إذا اخترت فصلاً بالخطأ.",
      viewClass:"عرض الفصل", category:"الخدمة", privatePosts:"المنشورات والتعليقات متاحة للفصل المختار وخدامه ومالك الموقع فقط.",
      newPost:"اكتب منشوراً", postTitle:"العنوان", postBody:"المنشور", publish:"نشر",
      attendance:"الحضور ونظرة على الفصل", attendanceDate:"التاريخ", saveAttendance:"حفظ الحضور",
      manageLeaders:"تعيين الخدام", member:"العضو", class:"الفصل", isLeader:"خادم لهذا الفصل", saveLeader:"حفظ تعيين الخادم",
      unavailable:"خدمات الأعضاء غير متصلة بعد. يجب على المسؤول إعداد Supabase.",
      libraryMissing:"تعذر تحميل مكتبة تسجيل الدخول. تواصل مع المسؤول.",
      badConfig:"إعدادات Supabase غير صحيحة. استخدم عنوان HTTPS والمفتاح العام للمشروع.",
      loading:"جارٍ تحميل بيانات العضوية …", error:"حدث خطأ", noPosts:"لا توجد منشورات في هذا الفصل والقسم بعد.",
      recentPosts:"يُعرض أحدث ١٠٠ منشور كحد أقصى.", comments:"التعليقات", comment:"تعليقك", send:"تعليق",
      signedIn:"مسجل الدخول باسم", signupSuccess:"تم إنشاء الحساب. يمكنك تسجيل الدخول الآن.",
      signupConfirm:"لم تبدأ جلسة للحساب. تحقق من إعدادات تأكيد البريد الإلكتروني أو سجّل الدخول.",
      postSaved:"تم نشر المنشور.", commentSaved:"تم نشر التعليق.", attendanceSaved:"تم حفظ الحضور.",
      leaderSaved:"تم حفظ تعيين الخادم.", emptyRoster:"لا يوجد أعضاء في هذا الفصل بعد.",
      attendanceHelp:"حدد الحاضرين. عند الحفظ يُسجّل غير المحددين غائبين.",
      present:"حاضر", absent:"غائب", unmarked:"غير مسجل", total:"الإجمالي",
      all:"كل الخدمات", dagis:"الحضانة", lagstadiet:"المرحلة الابتدائية الأولى", mellanstadiet:"المرحلة الابتدائية العليا", hogstadiet:"الإعدادية", gymnasium:"الثانوية",
      sunday_school:"مدارس الأحد", youth:"الشباب", bible:"دراسة الكتاب المقدس", children:"الأطفال", outings:"الرحلات", games:"الألعاب", praise:"التسبحة"
    }
  };
  const state = { client: null, profile: null, leaders: [], owner: false, classId: "", category: "all", assignments: [], roster: [], version: 0, sessionVersion: 0 };
  const t = key => (copy[document.documentElement.lang] || copy.sv)[key] || key;
  const element = (tag, text, className) => {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    if (className) node.className = className;
    return node;
  };
  const status = (message, error = false) => {
    $("#memberStatus").textContent = message;
    $("#memberStatus").classList.toggle("error", error);
  };
  function options(select, values, selected) {
    select.replaceChildren();
    for (const value of values) {
      const option = element("option", t(value));
      option.value = value;
      select.append(option);
    }
    if (values.includes(selected)) select.value = selected;
  }
  function translate() {
    $$("[data-member-text]").forEach(node => { node.textContent = t(node.dataset.memberText); });
    $$("[data-school-select]").forEach(select => options(select, classes, select.value));
    $$("[data-category-select]").forEach(select => options(select, categories, select.value));
    options($("#memberCategory"), ["all", ...categories], state.category);
    if (state.category !== "all") $("#postForm select[name=category]").value = state.category;
    if (state.profile) {
      const available = [...new Set([state.profile.class_id, ...state.leaders])];
      options($("#memberClass"), available, state.classId);
      $("#memberIdentity").textContent = `${t("signedIn")}: ${state.profile.display_name}`;
    }
  }
  function unwrap(result) {
    if (result.error) throw result.error;
    return result.data;
  }
  function errorMessage(error) {
    status(`${t("error")}: ${error.message || String(error)}`, true);
  }
  function clearPrivateView() {
    $("#memberDashboard").hidden = true;
    $("#memberPosts").replaceChildren();
    $("#attendanceList").replaceChildren();
    $("#attendanceSummary").replaceChildren();
    $("#leaderUser").replaceChildren();
    $("#postForm").reset();
    $("#leaderForm").reset();
    state.roster = [];
    state.assignments = [];
  }
  async function action(form, operation) {
    const button = form.querySelector('button[type="submit"]');
    if (button.disabled) return;
    button.disabled = true;
    status("");
    try { await operation(); } catch (error) { errorMessage(error); }
    finally { button.disabled = false; }
  }
  function sessionIsCurrent(version) { return version === state.version; }
  async function syncSession(session) {
    const sessionVersion = ++state.sessionVersion;
    ++state.version;
    clearPrivateView();
    $("#memberAuth").hidden = Boolean(session);
    $("#memberSession").hidden = !session;
    state.profile = null;
    state.leaders = [];
    state.owner = false;
    if (!session) {
      $("#memberIdentity").textContent = "";
      status("");
      return;
    }
    $("#memberIdentity").textContent = t("loading");
    status(t("loading"));
    try {
      const [profileResult, leaderResult, ownerResult] = await Promise.all([
        state.client.from("member_profiles").select("user_id,display_name,class_id").eq("user_id", session.user.id).single(),
        state.client.rpc("my_leadership"),
        state.client.rpc("am_i_owner")
      ]);
      if (sessionVersion !== state.sessionVersion) return;
      state.profile = unwrap(profileResult);
      state.leaders = unwrap(leaderResult).map(row => row.class_id);
      state.owner = unwrap(ownerResult);
      const available = [...new Set([state.profile.class_id, ...state.leaders])];
      if (!available.includes(state.classId)) state.classId = state.profile.class_id;
      translate();
      $("#memberDashboard").hidden = false;
      $("#ownerPanel").hidden = !state.owner;
      status("");
      await refreshClass();
      if (state.owner && sessionVersion === state.sessionVersion) await refreshOwners();
    } catch (error) {
      if (sessionVersion === state.sessionVersion) errorMessage(error);
    }
  }
  async function refreshClass() {
    const version = ++state.version;
    const classId = state.classId;
    $("#memberPosts").replaceChildren();
    $("#attendanceList").replaceChildren();
    $("#attendanceSummary").replaceChildren();
    $("#attendanceForm button").disabled = true;
    state.roster = [];
    const isLeader = state.leaders.includes(classId);
    $("#postForm").hidden = !isLeader;
    $("#leaderPanel").hidden = !isLeader;
    try {
      await Promise.all([loadPosts(classId, version), isLeader ? loadAttendance(classId, version) : Promise.resolve()]);
    } catch (error) {
      if (sessionIsCurrent(version)) throw error;
    }
  }
  async function loadPosts(classId, version) {
    let request = state.client.from("class_posts").select("id,category,title,body,author_name,created_at")
      .eq("class_id", classId).order("created_at", { ascending: false }).limit(100);
    if (state.category !== "all") request = request.eq("category", state.category);
    const posts = unwrap(await request);
    if (!sessionIsCurrent(version)) return;
    const comments = posts.length ? unwrap(await state.client.from("class_comments")
      .select("id,post_id,body,author_name,created_at").in("post_id", posts.map(post => post.id))
      .order("created_at", { ascending: true })) : [];
    if (!sessionIsCurrent(version)) return;
    const container = $("#memberPosts");
    container.replaceChildren();
    if (!posts.length) {
      container.append(element("p", t("noPosts")));
      return;
    }
    container.append(element("p", t("recentPosts"), "source-note"));
    for (const post of posts) {
      const article = element("article", undefined, "member-post");
      article.append(element("span", `${t(post.category)} · ${post.author_name}`, "member-post-meta"));
      article.append(element("h3", post.title), element("p", post.body));
      const thread = element("div", undefined, "member-comments");
      thread.append(element("strong", t("comments")));
      for (const comment of comments.filter(item => item.post_id === post.id)) {
        const row = element("div", undefined, "member-comment");
        row.append(element("strong", comment.author_name), element("p", comment.body));
        thread.append(row);
      }
      const form = element("form");
      const label = element("label", t("comment"));
      const input = document.createElement("textarea");
      input.rows = 2;
      input.required = true;
      input.maxLength = 4000;
      label.append(input);
      const submit = element("button", t("send"), "member-secondary");
      submit.type = "submit";
      form.append(label, submit);
      form.addEventListener("submit", event => {
        event.preventDefault();
        void action(form, async () => {
          if (!input.value.trim()) throw new Error(t("comment"));
          unwrap(await state.client.from("class_comments").insert({ post_id: post.id, body: input.value.trim() }));
          if (sessionIsCurrent(version)) { await refreshClass(); status(t("commentSaved")); }
        });
      });
      thread.append(form);
      article.append(thread);
      container.append(article);
    }
  }
  async function loadAttendance(classId, version) {
    const date = $("#attendanceDate").value;
    if (!date) return;
    const [membersResult, recordsResult] = await Promise.all([
      state.client.from("member_profiles").select("user_id,display_name").eq("class_id", classId).order("display_name"),
      state.client.from("class_attendance").select("member_id,present").eq("class_id", classId).eq("session_date", date)
    ]);
    if (!sessionIsCurrent(version)) return;
    const members = unwrap(membersResult);
    const records = unwrap(recordsResult);
    state.roster = members;
    const counts = MemberStats.attendance(members, records);
    const summary = $("#attendanceSummary");
    summary.replaceChildren();
    const graph = element("div", undefined, "member-graph");
    graph.setAttribute("aria-hidden", "true");
    for (const key of ["present", "absent", "unmarked"]) {
      const bar = element("span", undefined, `member-graph-${key}`);
      bar.style.width = `${counts.total ? counts[key] / counts.total * 100 : 0}%`;
      graph.append(bar);
    }
    summary.append(graph, element("p", `${t("present")}: ${counts.present} · ${t("absent")}: ${counts.absent} · ${t("unmarked")}: ${counts.unmarked} · ${t("total")}: ${counts.total}`, "member-graph-description"));
    const list = $("#attendanceList");
    list.replaceChildren(element("p", members.length ? t("attendanceHelp") : t("emptyRoster")));
    const byId = new Map(records.map(record => [record.member_id, record.present]));
    for (const member of members) {
      const label = element("label", undefined, "member-check");
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.name = member.user_id;
      checkbox.checked = byId.get(member.user_id) === true;
      label.append(checkbox, element("span", member.display_name));
      list.append(label);
    }
    $("#attendanceForm button").disabled = members.length === 0;
  }
  async function refreshOwners() {
    const version = state.version;
    const [membersResult, assignmentsResult] = await Promise.all([
      state.client.from("member_profiles").select("user_id,display_name,class_id").order("display_name"),
      state.client.rpc("owner_leaders")
    ]);
    if (!sessionIsCurrent(version)) return;
    const members = unwrap(membersResult);
    state.assignments = unwrap(assignmentsResult);
    const select = $("#leaderUser");
    const previouslySelected = select.value;
    select.replaceChildren();
    for (const member of members) {
      const option = element("option", `${member.display_name} · ${t(member.class_id)}`);
      option.value = member.user_id;
      select.append(option);
    }
    if (members.some(member => member.user_id === previouslySelected)) select.value = previouslySelected;
    syncLeaderCheckbox();
  }
  function syncLeaderCheckbox() {
    $("#leaderEnabled").checked = state.assignments.some(row =>
      row.user_id === $("#leaderUser").value && row.class_id === $("#leaderClass").value);
  }
  function bindEvents() {
    $("#loginForm").addEventListener("submit", event => {
      event.preventDefault();
      const form = event.currentTarget;
      void action(form, async () => {
        const values = new FormData(form);
        unwrap(await state.client.auth.signInWithPassword({ email: values.get("email").trim(), password: values.get("password") }));
        form.reset();
      });
    });
    $("#signupForm").addEventListener("submit", event => {
      event.preventDefault();
      const form = event.currentTarget;
      void action(form, async () => {
        const values = new FormData(form);
        const name = values.get("display_name").trim();
        if (!name) throw new Error(t("displayName"));
        const data = unwrap(await state.client.auth.signUp({
          email: values.get("email").trim(), password: values.get("password"),
          options: { data: { display_name: name, class_id: values.get("class_id") } }
        }));
        form.reset();
        status(data.session ? "" : t("signupConfirm"));
      });
    });
    $("#signOut").addEventListener("click", async () => {
      try { unwrap(await state.client.auth.signOut()); } catch (error) { errorMessage(error); }
    });
    $("#memberClass").addEventListener("change", event => {
      state.classId = event.target.value;
      status("");
      void refreshClass().catch(errorMessage);
    });
    $("#memberCategory").addEventListener("change", event => {
      state.category = event.target.value;
      if (state.category !== "all") $("#postForm select[name=category]").value = state.category;
      status("");
      void refreshClass().catch(errorMessage);
    });
    $("#attendanceDate").addEventListener("change", () => { status(""); void refreshClass().catch(errorMessage); });
    $("#postForm").addEventListener("submit", event => {
      event.preventDefault();
      const form = event.currentTarget;
      void action(form, async () => {
        const values = new FormData(form);
        const title = values.get("title").trim(), body = values.get("body").trim();
        if (!title || !body) throw new Error(t("postTitle"));
        const classId = state.classId;
        const version = state.version;
        unwrap(await state.client.from("class_posts").insert({ class_id: classId, category: values.get("category"), title, body }));
        form.reset();
        if (state.category !== "all") form.elements.namedItem("category").value = state.category;
        if (sessionIsCurrent(version)) { await refreshClass(); status(t("postSaved")); }
      });
    });
    $("#attendanceForm").addEventListener("submit", event => {
      event.preventDefault();
      const form = event.currentTarget;
      void action(form, async () => {
        const classId = state.classId;
        const version = state.version;
        const records = state.roster.map(member => ({
          member_id: member.user_id,
          present: form.elements.namedItem(member.user_id).checked
        }));
        unwrap(await state.client.rpc("save_class_attendance", { target_class: classId, target_date: $("#attendanceDate").value, records }));
        if (sessionIsCurrent(version)) { await refreshClass(); status(t("attendanceSaved")); }
      });
    });
    $("#leaderUser").addEventListener("change", syncLeaderCheckbox);
    $("#leaderClass").addEventListener("change", syncLeaderCheckbox);
    $("#leaderForm").addEventListener("submit", event => {
      event.preventDefault();
      void action(event.currentTarget, async () => {
        unwrap(await state.client.rpc("set_class_leader", {
          target_user: $("#leaderUser").value, target_class: $("#leaderClass").value, enabled: $("#leaderEnabled").checked
        }));
        await refreshOwners();
        status(t("leaderSaved"));
      });
    });
    $$("[data-member-category]").forEach(link => link.addEventListener("click", () => {
      state.category = link.dataset.memberCategory;
      $("#memberCategory").value = state.category;
      $("#postForm select[name=category]").value = state.category;
      if (state.profile) void refreshClass().catch(errorMessage);
    }));
    document.addEventListener("church:language", () => {
      translate();
      if (state.profile) {
        void refreshClass().then(() => { if (state.owner) return refreshOwners(); }).catch(errorMessage);
      } else if (!state.client) status(t("unavailable"));
    });
  }
  async function start() {
    translate();
    bindEvents();
    $("#attendanceDate").value = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Stockholm", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
    const config = window.CHURCH_SUPABASE;
    if (!config?.url || !config?.publishableKey) { status(t("unavailable")); return; }
    if (!window.supabase?.createClient) { status(t("libraryMissing"), true); return; }
    try {
      const url = new URL(config.url);
      if ((url.protocol !== "https:" && !(url.protocol === "http:" && ["localhost", "127.0.0.1"].includes(url.hostname)))
          || config.publishableKey.startsWith("sb_secret_")) {
        throw new Error(t("badConfig"));
      }
      state.client = window.supabase.createClient(url.href, config.publishableKey);
      state.client.auth.onAuthStateChange((_event, session) => { setTimeout(() => { void syncSession(session); }, 0); });
      const data = unwrap(await state.client.auth.getSession());
      await syncSession(data.session);
    } catch (error) { errorMessage(error); }
  }
  void start();
})();
