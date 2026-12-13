/* script.js */

/* ============================================================
   DATA
   n = English name   ar = Arabic name   emoji = picture
   g = group  : Veggie | Protein | Carb | Other
   s = status : good | limit | avoid
   ============================================================ */
const FOODS = [

  /* ---------- VEGGIES: GOOD (non-starchy) ---------- */
  {n:"Chilies",          ar:"الفلفل الحار",              emoji:"🌶️", g:"Veggie", s:"good", sub:"Non-starchy vegetable",                    subAr:"خضار غير نشوية"},
  {n:"Nopales",          ar:"التين الشوكي (نوباليس)",    emoji:"🌵", g:"Veggie", s:"good", sub:"Non-starchy vegetable",                    subAr:"خضار غير نشوية"},
  {n:"Jalapeños",        ar:"هالابينو",                  emoji:"🌶️", g:"Veggie", s:"good", sub:"Non-starchy vegetable",                    subAr:"خضار غير نشوية"},
  {n:"Carrots",          ar:"الجزر",                     emoji:"🥕", g:"Veggie", s:"good", sub:"Non-starchy vegetable",                    subAr:"خضار غير نشوية"},
  {n:"Cabbage",          ar:"الملفوف",                   emoji:"🥬", g:"Veggie", s:"good", sub:"Non-starchy vegetable",                    subAr:"خضار غير نشوية"},
  {n:"Eggplant",         ar:"الباذنجان",                 emoji:"🍆", g:"Veggie", s:"good", sub:"Non-starchy vegetable",                    subAr:"خضار غير نشوية"},
  {n:"Cauliflower",      ar:"القرنبيط",                  emoji:"🥦", g:"Veggie", s:"good", sub:"Non-starchy vegetable",                    subAr:"خضار غير نشوية"},
  {n:"Broccoli",         ar:"البروكلي",                  emoji:"🥦", g:"Veggie", s:"good", sub:"Non-starchy vegetable",                    subAr:"خضار غير نشوية"},
  {n:"Spinach",          ar:"السبانخ",                   emoji:"🥬", g:"Veggie", s:"good", sub:"Non-starchy vegetable",                    subAr:"خضار غير نشوية"},
  {n:"Jicama",           ar:"الجيكاما",                  emoji:"🥔", g:"Veggie", s:"good", sub:"Non-starchy vegetable",                    subAr:"خضار غير نشوية"},
  {n:"Kale",             ar:"الكرنب الأجعد (كيل)",       emoji:"🥬", g:"Veggie", s:"good", sub:"Non-starchy vegetable",                    subAr:"خضار غير نشوية"},
  {n:"Lettuce",          ar:"الخس",                      emoji:"🥬", g:"Veggie", s:"good", sub:"Non-starchy vegetable",                    subAr:"خضار غير نشوية"},
  {n:"Tomatoes",         ar:"الطماطم",                   emoji:"🍅", g:"Veggie", s:"good", sub:"Non-starchy vegetable",                    subAr:"خضار غير نشوية"},
  {n:"Peppers",          ar:"الفلفل",                    emoji:"🫑", g:"Veggie", s:"good", sub:"Non-starchy vegetable",                    subAr:"خضار غير نشوية"},

  /* ---------- VEGGIES: EAT LESS (starchy) ---------- */
  {n:"Potatoes",         ar:"البطاطس",                   emoji:"🥔", g:"Veggie", s:"limit", sub:"Starchy — more carbs, raises blood sugar", subAr:"نشوية — كربوهيدرات أكثر ترفع سكر الدم"},
  {n:"Green peas",       ar:"البازلاء الخضراء",          emoji:"🫛", g:"Veggie", s:"limit", sub:"Starchy — more carbs, raises blood sugar", subAr:"نشوية — كربوهيدرات أكثر ترفع سكر الدم"},
  {n:"Corn",             ar:"الذرة",                     emoji:"🌽", g:"Veggie", s:"limit", sub:"Starchy — more carbs, raises blood sugar", subAr:"نشوية — كربوهيدرات أكثر ترفع سكر الدم"},
  {n:"Acorn squash",     ar:"القرع البلّوطي",            emoji:"🎃", g:"Veggie", s:"limit", sub:"Starchy — more carbs, raises blood sugar", subAr:"نشوية — كربوهيدرات أكثر ترفع سكر الدم"},
  {n:"Butternut squash", ar:"القرع الجوزي",              emoji:"🎃", g:"Veggie", s:"limit", sub:"Starchy — more carbs, raises blood sugar", subAr:"نشوية — كربوهيدرات أكثر ترفع سكر الدم"},
  {n:"Pumpkin",          ar:"اليقطين",                   emoji:"🎃", g:"Veggie", s:"limit", sub:"Starchy — more carbs, raises blood sugar", subAr:"نشوية — كربوهيدرات أكثر ترفع سكر الدم"},
  {n:"Plantains",        ar:"الموز الهندي (بلانتين)",    emoji:"🍌", g:"Veggie", s:"limit", sub:"Starchy — more carbs, raises blood sugar", subAr:"نشوية — كربوهيدرات أكثر ترفع سكر الدم"},
  {n:"Yams",             ar:"اليام",                     emoji:"🍠", g:"Veggie", s:"limit", sub:"Starchy — more carbs, raises blood sugar", subAr:"نشوية — كربوهيدرات أكثر ترفع سكر الدم"},
  {n:"Yuca",             ar:"اليوكا (الكسافا)",          emoji:"🥔", g:"Veggie", s:"limit", sub:"Starchy — more carbs, raises blood sugar", subAr:"نشوية — كربوهيدرات أكثر ترفع سكر الدم"},
  {n:"Ñame",             ar:"النامي",                    emoji:"🍠", g:"Veggie", s:"limit", sub:"Starchy — more carbs, raises blood sugar", subAr:"نشوية — كربوهيدرات أكثر ترفع سكر الدم"},
  {n:"Yautía",           ar:"اليوتيا",                   emoji:"🥔", g:"Veggie", s:"limit", sub:"Starchy — more carbs, raises blood sugar", subAr:"نشوية — كربوهيدرات أكثر ترفع سكر الدم"},
  {n:"Malanga",          ar:"المالانغا",                 emoji:"🥔", g:"Veggie", s:"limit", sub:"Starchy — more carbs, raises blood sugar", subAr:"نشوية — كربوهيدرات أكثر ترفع سكر الدم"},
  {n:"Camote",           ar:"الكاموتي",                  emoji:"🍠", g:"Veggie", s:"limit", sub:"Starchy — more carbs, raises blood sugar", subAr:"نشوية — كربوهيدرات أكثر ترفع سكر الدم"},
  {n:"Batata",           ar:"البطاطا الحلوة",            emoji:"🍠", g:"Veggie", s:"limit", sub:"Starchy — more carbs, raises blood sugar", subAr:"نشوية — كربوهيدرات أكثر ترفع سكر الدم"},

  /* ---------- PROTEIN: GOOD ---------- */
  {n:"Black beans",      ar:"الفاصوليا السوداء",         emoji:"🫘", g:"Protein", s:"good", sub:"Dried beans",              subAr:"فاصوليا مجففة"},
  {n:"Pinto beans",      ar:"الفاصوليا المبرقشة",        emoji:"🫘", g:"Protein", s:"good", sub:"Dried beans",              subAr:"فاصوليا مجففة"},
  {n:"Black-eyed peas",  ar:"اللوبيا",                   emoji:"🫘", g:"Protein", s:"good", sub:"Dried peas",               subAr:"بازلاء مجففة"},
  {n:"Split peas",       ar:"البازلاء المشقوقة",         emoji:"🫛", g:"Protein", s:"good", sub:"Dried peas",               subAr:"بازلاء مجففة"},
  {n:"Lentils",          ar:"العدس",                     emoji:"🫘", g:"Protein", s:"good", sub:"Legume",                   subAr:"بقوليات"},
  {n:"Lean meats",       ar:"اللحوم قليلة الدهن",        emoji:"🥩", g:"Protein", s:"good", sub:"Trim the fat",             subAr:"أزل الدهن"},
  {n:"Chicken",          ar:"الدجاج",                    emoji:"🍗", g:"Protein", s:"good", sub:"Poultry — remove the skin", subAr:"دواجن — أزل الجلد"},
  {n:"Turkey",           ar:"الديك الرومي",              emoji:"🦃", g:"Protein", s:"good", sub:"Poultry — remove the skin", subAr:"دواجن — أزل الجلد"},
  {n:"Fish",             ar:"السمك",                     emoji:"🐟", g:"Protein", s:"good", sub:"Seafood",                  subAr:"مأكولات بحرية"},
  {n:"Seafood",          ar:"المأكولات البحرية",         emoji:"🦐", g:"Protein", s:"good", sub:"Shrimp, crab, shellfish…", subAr:"جمبري، كابوريا، محار…"},
  {n:"Eggs",             ar:"البيض",                     emoji:"🥚", g:"Protein", s:"good", sub:"Protein",                  subAr:"بروتين"},
  {n:"Nuts",             ar:"المكسرات",                  emoji:"🥜", g:"Protein", s:"good", sub:"Unsalted, plain",          subAr:"غير مملحة، سادة"},
  {n:"Seeds",            ar:"البذور",                    emoji:"🌰", g:"Protein", s:"good", sub:"Unsalted, plain",          subAr:"غير مملحة، سادة"},
  {n:"Soy products",     ar:"منتجات الصويا",             emoji:"🫘", g:"Protein", s:"good", sub:"Tofu, tempeh, edamame",    subAr:"توفو، تيمبيه، إدامامي"},

  /* ---------- CARBS: GOOD ---------- */
  {n:"Whole wheat bread",         ar:"خبز القمح الكامل",         emoji:"🍞", g:"Carb", s:"good", sub:"Whole grain",                       subAr:"حبوب كاملة"},
  {n:"Oatmeal",                   ar:"الشوفان",                  emoji:"🥣", g:"Carb", s:"good", sub:"Whole grain",                       subAr:"حبوب كاملة"},
  {n:"Brown rice",                ar:"الأرز البني",              emoji:"🍚", g:"Carb", s:"good", sub:"Whole grain",                       subAr:"حبوب كاملة"},
  {n:"Quinoa",                    ar:"الكينوا",                  emoji:"🌾", g:"Carb", s:"good", sub:"Whole grain",                       subAr:"حبوب كاملة"},
  {n:"Whole wheat pasta",         ar:"معكرونة القمح الكامل",     emoji:"🍝", g:"Carb", s:"good", sub:"Whole grain",                       subAr:"حبوب كاملة"},
  {n:"Whole grain corn",          ar:"الذرة الكاملة",            emoji:"🌽", g:"Carb", s:"good", sub:"Whole grain",                       subAr:"حبوب كاملة"},
  {n:"Cornmeal",                  ar:"دقيق الذرة",               emoji:"🌽", g:"Carb", s:"good", sub:"Whole grain",                       subAr:"حبوب كاملة"},
  {n:"Popcorn",                   ar:"الفشار",                   emoji:"🍿", g:"Carb", s:"good", sub:"Whole grain — no butter or sugar",  subAr:"حبوب كاملة — بدون زبدة أو سكر"},
  {n:"Whole fresh fruits",        ar:"الفواكه الطازجة الكاملة",  emoji:"🍎", g:"Carb", s:"good", sub:"Fruit — best choice",               subAr:"فواكه — الخيار الأفضل"},
  {n:"Frozen fruit",              ar:"الفواكه المجمدة",          emoji:"🍓", g:"Carb", s:"good", sub:"Fruit — no added sugar",            subAr:"فواكه — بدون سكر مضاف"},
  {n:"Canned fruit in own juice", ar:"فواكه معلبة بعصيرها",      emoji:"🥫", g:"Carb", s:"good", sub:"Fruit — choose juice, not syrup",   subAr:"فواكه — اختر العصير لا الشراب"},

  /* ---------- CARBS: AVOID ---------- */
  {n:"Dried fruit",               ar:"الفواكه المجففة",          emoji:"🍇", g:"Carb", s:"avoid", sub:"High sugar content", subAr:"نسبة سكر عالية"},
  {n:"Canned fruit in syrup",     ar:"فواكه معلبة بالشراب",      emoji:"🥫", g:"Carb", s:"avoid", sub:"High sugar content", subAr:"نسبة سكر عالية"},
  {n:"Fruit juice",               ar:"عصير الفواكه",             emoji:"🧃", g:"Carb", s:"avoid", sub:"High sugar content", subAr:"نسبة سكر عالية"},

  /* ---------- OTHER: GOOD ---------- */
  {n:"Fat-free milk",             ar:"الحليب خالي الدسم",        emoji:"🥛", g:"Other", s:"good", sub:"Low-fat dairy",           subAr:"ألبان قليلة الدسم"},
  {n:"Low-fat yogurt",            ar:"الزبادي قليل الدسم",       emoji:"🥛", g:"Other", s:"good", sub:"Low-fat dairy",           subAr:"ألبان قليلة الدسم"},
  {n:"Low-fat cheese",            ar:"الجبن قليل الدسم",         emoji:"🧀", g:"Other", s:"good", sub:"Low-fat dairy",           subAr:"ألبان قليلة الدسم"},
  {n:"Soft margarine",            ar:"السمن النباتي الطري",      emoji:"🧈", g:"Other", s:"good", sub:"Zero trans fats",         subAr:"خالٍ من الدهون المتحولة"},
  {n:"Fortified soy beverage",    ar:"مشروب الصويا المدعّم",     emoji:"🥛", g:"Other", s:"good", sub:"Dairy alternative",       subAr:"بديل الألبان"},
  {n:"Olive oil",                 ar:"زيت الزيتون",              emoji:"🫒", g:"Other", s:"good", sub:"Healthy oil",             subAr:"زيت صحي"},
  {n:"Canola oil",                ar:"زيت الكانولا",             emoji:"🛢️", g:"Other", s:"good", sub:"Healthy oil",             subAr:"زيت صحي"},
  {n:"Safflower oil",             ar:"زيت العصفر",               emoji:"🛢️", g:"Other", s:"good", sub:"Healthy oil",             subAr:"زيت صحي"},
  {n:"Water",                     ar:"الماء",                    emoji:"💧", g:"Other", s:"good", sub:"No added sugar",          subAr:"بدون سكر مضاف"},
  {n:"Unsweetened tea",           ar:"الشاي غير المحلّى",        emoji:"🍵", g:"Other", s:"good", sub:"No added sugar",          subAr:"بدون سكر مضاف"},
  {n:"Unsweetened coffee",        ar:"القهوة غير المحلاة",       emoji:"☕", g:"Other", s:"good", sub:"No added sugar",          subAr:"بدون سكر مضاف"},

  /* ---------- OTHER: AVOID ---------- */
  {n:"Lard",                      ar:"شحم الحيوان (اللارد)",     emoji:"🥓", g:"Other", s:"avoid", sub:"Unhealthy fat",           subAr:"دهون غير صحية"},
  {n:"Shortening",                ar:"السمن الصناعي",            emoji:"🧈", g:"Other", s:"avoid", sub:"Unhealthy fat",           subAr:"دهون غير صحية"},
  {n:"Sugary drinks",             ar:"المشروبات المحلاة بالسكر", emoji:"🥤", g:"Other", s:"avoid", sub:"Drinks with added sugar", subAr:"مشروبات بسكر مضاف"}
];

/* ============================================================
   UI STRINGS
   ============================================================ */
const UI = {
  en: {
    title:"🥗 Healthy Food Sorter",
    subtitle:"Veggies · Protein · Carbs · Other — sorted into good, eat less and avoid.",
    search:"🔎 Search a food (e.g. broccoli, rice, lard)…",
    all:"All groups",
    any:"Any rating",
    groups:{Veggie:"🥬 Veggies", Protein:"🍗 Protein", Carb:"🍚 Carbs", Other:"🥛 Other"},
    status:{good:"✔ Good", limit:"⚠ Eat less", avoid:"✘ Avoid"},
    summary:(n,g,l,a)=>`Showing <b>${n}</b> foods &nbsp;·&nbsp; <span class="s-good">✔ ${g} good</span> &nbsp;·&nbsp; <span class="s-limit">⚠ ${l} eat less</span> &nbsp;·&nbsp; <span class="s-avoid">✘ ${a} avoid</span>`,
    empty:"😕 No foods match your search or filters.",
    legend:["Good — enjoy freely","Eat less — more carbs / more sugar","Avoid — high sugar or unhealthy fat"]
  },
  ar: {
    title:"🥗 مُصنّف الطعام الصحي",
    subtitle:"خضار · بروتين · نشويات · أخرى — مصنفة إلى جيد، أقلّل، وتجنّب.",
    search:"🔎 ابحث عن طعام (مثل: بروكلي، أرز، شحم)…",
    all:"كل المجموعات",
    any:"أي تقييم",
    groups:{Veggie:"🥬 خضار", Protein:"🍗 بروتين", Carb:"🍚 نشويات", Other:"🥛 أخرى"},
    status:{good:"✔ جيد", limit:"⚠ أقلّل", avoid:"✘ تجنّب"},
    summary:(n,g,l,a)=>`عرض <b>${n}</b> طعامًا &nbsp;·&nbsp; <span class="s-good">✔ ${g} جيد</span> &nbsp;·&nbsp; <span class="s-limit">⚠ ${l} أقلّل</span> &nbsp;·&nbsp; <span class="s-avoid">✘ ${a} تجنّب</span>`,
    empty:"😕 لا توجد أطعمة تطابق البحث أو الفلاتر.",
    legend:["جيد — تناوله بحرية","أقلّل — كربوهيدرات وسكر أكثر","تجنّب — سكر عالٍ أو دهون غير صحية"]
  }
};

const GROUP_LABEL_AR = {
  Veggie:"خضار", Protein:"بروتين", Carb:"نشويات", Other:"أخرى — الألبان والزيوت والمشروبات"
};
const ORDER = ["Veggie","Protein","Carb","Other"];
const STATUS_ORDER = {good:0, limit:1, avoid:2};

/* ============================================================
   STATE
   ============================================================ */
const state = {group:"All", status:"All", q:"", lang:"en"};

/* ============================================================
   HELPERS
   ============================================================ */
const showEn = () => state.lang !== "ar";
const showAr = () => state.lang !== "en";
const t = () => UI[state.lang === "ar" ? "ar" : "en"];

function esc(s){return String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));}

/* ============================================================
   STATIC UI (language-dependent chrome)
   ============================================================ */
function paintChrome(){
  const L = t();
  const arMode = state.lang === "ar";
  document.body.classList.toggle("rtl", arMode);
  document.documentElement.lang = arMode ? "ar" : "en";
  document.documentElement.dir  = arMode ? "rtl" : "ltr";

  document.getElementById("title").innerHTML = esc(L.title);
  document.getElementById("subtitle").textContent = L.subtitle;
  document.getElementById("search").placeholder = L.search;

  document.getElementById("chipAll").textContent     = L.all;
  document.getElementById("chipVeggie").textContent  = L.groups.Veggie;
  document.getElementById("chipProtein").textContent = L.groups.Protein;
  document.getElementById("chipCarb").textContent    = L.groups.Carb;
  document.getElementById("chipOther").textContent   = L.groups.Other;

  document.getElementById("chipAny").textContent   = L.any;
  document.getElementById("chipGood").textContent  = L.status.good;
  document.getElementById("chipLimit").textContent = L.status.limit;
  document.getElementById("chipAvoid").textContent = L.status.avoid;

  document.getElementById("legend").innerHTML =
    `<span><i class="dot good"></i>${esc(L.legend[0])}</span>
     <span><i class="dot limit"></i>${esc(L.legend[1])}</span>
     <span><i class="dot avoid"></i>${esc(L.legend[2])}</span>`;
}

/* ============================================================
   RENDER CARDS
   ============================================================ */
function render(){
  paintChrome();

  const L = t();
  const q = state.q;

  const list = FOODS.filter(f => {
    const gOk = state.group  === "All" || f.g === state.group;
    const sOk = state.status === "All" || f.s === state.status;
    const qOk = !q ||
      f.n.toLowerCase().includes(q) ||
      f.ar.includes(q) ||
      f.sub.toLowerCase().includes(q) ||
      f.subAr.includes(q);
    return gOk && sOk && qOk;
  });

  const content = document.getElementById("content");
  content.innerHTML = "";

  if(!list.length){
    content.innerHTML = `<p class="empty">${esc(L.empty)}</p>`;
  }

  ORDER.forEach(g => {
    const items = list
      .filter(f => f.g === g)
      .sort((a,b) => STATUS_ORDER[a.s] - STATUS_ORDER[b.s]);

    if(!items.length) return;

    const sec = document.createElement("section");
    sec.className = "group";

    const h2 = document.createElement("h2");
    const label = state.lang === "ar" ? GROUP_LABEL_AR[g] : L.groups[g];
    h2.innerHTML = `${esc(label)} <span class="count">${items.length}</span>`;
    sec.appendChild(h2);

    const cards = document.createElement("div");
    cards.className = "cards";

    items.forEach(f => {
      const card = document.createElement("div");
      card.className = "card " + f.s;

      let nameHTML = "";
      if(showEn()) nameHTML += `<span class="name">${esc(f.n)}</span>`;
      if(showAr()) nameHTML += `<span class="name-ar">${esc(f.ar)}</span>`;

      let subHTML = "";
      if(showEn()) subHTML += `<span class="sub">${esc(f.sub)}</span>`;
      if(showAr()) subHTML += `<span class="sub-ar">${esc(f.subAr)}</span>`;

      card.innerHTML =
        `<div class="thumb" aria-hidden="true">${f.emoji}</div>
         <div class="info">
           <div class="card-top">
             <div>${nameHTML}</div>
             <span class="badge ${f.s}">${esc(L.status[f.s])}</span>
           </div>
           ${subHTML}
         </div>`;

      cards.appendChild(card);
    });

    sec.appendChild(cards);
    content.appendChild(sec);
  });

  /* summary counts */
  const c = {good:0, limit:0, avoid:0};
  list.forEach(f => c[f.s]++);
  document.getElementById("summary").innerHTML = L.summary(list.length, c.good, c.limit, c.avoid);
}

/* ============================================================
   EVENTS
   ============================================================ */
document.getElementById("search").addEventListener("input", e => {
  state.q = e.target.value.trim().toLowerCase();
  render();
});

document.getElementById("groupChips").addEventListener("click", e => {
  const btn = e.target.closest(".chip");
  if(!btn) return;
  state.group = btn.dataset.group;
  [...e.currentTarget.children].forEach(c => c.classList.remove("active"));
  btn.classList.add("active");
  render();
});

document.getElementById("statusChips").addEventListener("click", e => {
  const btn = e.target.closest(".chip");
  if(!btn) return;
  state.status = btn.dataset.status;
  [...e.currentTarget.children].forEach(c => c.classList.remove("active"));
  btn.classList.add("active");
  render();
});

document.getElementById("langSwitch").addEventListener("click", e => {
  const btn = e.target.closest("button");
  if(!btn) return;
  state.lang = btn.dataset.lang;
  [...e.currentTarget.children].forEach(b => b.classList.remove("on"));
  btn.classList.add("on");
  render();
});

/* init */
render();