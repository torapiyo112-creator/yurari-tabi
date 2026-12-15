"use strict";
/* ゆらり旅（ポートフォリオ用デモ）
   スポットはすべて架空のモデルです。実在の宿・事業者ではありません。 */

const ACTIVITIES = ["焚き火","星空","温泉","ハイキング","川遊び","古民家カフェ","農業体験","サイクリング","田舎ごはん","何もしない"];
const MOODS = ["とにかく癒やされたい","自然の中で動きたい","日常から離れたい"];
const SEASONS = ["春","夏","秋","冬"];
const PLACE_TYPES = ["森","山","水辺","里山"];
const DAY_OPTIONS = ["日帰り","1泊2日","2泊以上"];

const SPOTS = [
  {
    id:"mori-hideaway", name:"森の小さな隠れ家", area:"信州の里山（架空モデル）", type:"森",
    catch:"木々に囲まれて、何もしない休日を。",
    desc:"森の奥にある小さな宿をイメージしたモデルスポット。露天風呂の湯気と木漏れ日の中で、予定を決めずに過ごす時間を紹介します。夜は焚き火と星空が楽しめる想定です。",
    activities:["焚き火","星空","温泉","何もしない"], moods:["とにかく癒やされたい","日常から離れたい"],
    seasons:["春","夏","秋"], days:["1泊2日","2泊以上"], price:12000,
    image:"images/onsen2.jpg", alt:"森に囲まれた露天風呂と山並み",
    metrics:{quiet:92,green:96,few:85,extra:90},
    timeline:[["15:00","森の中の宿に到着。まずはお茶でひと息"],["16:00","川沿いの小道をゆっくり散歩"],["18:00","焚き火を囲んで夕ごはん"],["21:00","露天風呂のあと、星空を眺める"],["翌朝","鳥の声を聞きながら、のんびり朝ごはん"]],
    plans:[
      {id:"standard",name:"素泊まり・ゆったりプラン",desc:"お部屋と露天風呂のみ。食事は近くの食堂で自由にどうぞ。",price:12000},
      {id:"meals",name:"夕食・朝食付きプラン",desc:"地元の野菜を使った夕食と、炊きたてごはんの朝食付き。",price:16000}
    ]
  },
  {
    id:"tanada-cafe", name:"棚田が見える古民家カフェ", area:"越後の里山（架空モデル）", type:"里山",
    catch:"縁側で、棚田と山並みを眺める昼下がり。",
    desc:"古民家を改装したカフェと小さな宿のモデル。棚田の景色を眺めながら地元の定食を食べ、田んぼ道を散歩する、日帰りでも楽しめる過ごし方です。",
    activities:["古民家カフェ","田舎ごはん","何もしない","農業体験"], moods:["とにかく癒やされたい","日常から離れたい"],
    seasons:["春","夏","秋"], days:["日帰り","1泊2日"], price:6500,
    image:"images/kominka.webp", alt:"田んぼと山に囲まれた古民家",
    metrics:{quiet:84,green:90,few:78,extra:82},
    timeline:[["11:30","古民家カフェに到着。縁側の席へ"],["12:00","地元野菜の定食をゆっくり味わう"],["13:30","棚田のあぜ道を散歩"],["15:00","手作りジャムのおみやげ選び"],["16:00","夕方の光の中で帰路へ"]],
    plans:[
      {id:"day",name:"日帰り・昼ごはんプラン",desc:"定食とドリンク、田んぼ道の案内マップ付き。",price:6500},
      {id:"stay",name:"1泊・農家ごはんプラン",desc:"夕食と朝食付き。翌朝は畑の見学もできます。",price:11800}
    ]
  },
  {
    id:"kawabe-yado", name:"川辺でぼーっとする山あいの宿", area:"飛騨の山あい（架空モデル）", type:"水辺",
    catch:"清流の音を聞きながら、足を水につける夏。",
    desc:"山あいの清流沿いにある宿のモデル。川遊びや水辺の散歩、木陰での昼寝など、夏に涼しく過ごすための小さな旅を提案します。",
    activities:["川遊び","ハイキング","何もしない"], moods:["自然の中で動きたい","とにかく癒やされたい"],
    seasons:["夏","春"], days:["日帰り","1泊2日"], price:9800,
    image:"images/river-unsplash.jpg", alt:"山々に囲まれた清流の谷",
    metrics:{quiet:88,green:94,few:82,extra:86},
    timeline:[["10:00","川辺に到着。まずは深呼吸"],["11:00","浅瀬で川遊びと水切り"],["12:30","木陰でおにぎりの昼ごはん"],["15:00","宿で昼寝、起きたら川沿い散歩"],["18:30","地元の川魚と山菜の夕ごはん"]],
    plans:[
      {id:"day",name:"日帰り・川辺プラン",desc:"更衣スペースと昼ごはん、タオル付き。",price:6800},
      {id:"stay",name:"1泊・清流プラン",desc:"夕食・朝食付き。翌朝の川霧も見どころです。",price:12800}
    ]
  },
  {
    id:"hoshi-kogen", name:"星降る高原の小さな宿", area:"八ヶ岳山麓のイメージ（架空モデル）", type:"山",
    catch:"焚き火のあとは、満天の星空。",
    desc:"標高の高い高原にある小さな宿のモデル。昼は草原を歩き、夜は焚き火と星空観察。街の明かりから離れた夜の静けさが魅力です。",
    activities:["星空","焚き火","ハイキング"], moods:["日常から離れたい","自然の中で動きたい"],
    seasons:["夏","秋"], days:["1泊2日"], price:13500,
    image:"images/stars-unsplash.jpg", alt:"天の川の下に光るテントと星空",
    metrics:{quiet:95,green:88,few:90,extra:94},
    timeline:[["14:00","高原の宿に到着。草原を散歩"],["16:30","夕日の見える丘までハイキング"],["19:00","温かいシチューの夕ごはん"],["20:30","焚き火と星空観察"],["翌朝","朝霧の高原でコーヒー"]],
    plans:[
      {id:"standard",name:"星空観察プラン",desc:"夕食・朝食と、星空の案内付き。",price:13500},
      {id:"tent",name:"テント泊プラン",desc:"庭のテントサイトで一泊。焚き火セット付き。",price:9800}
    ]
  },
  {
    id:"onsen-sato", name:"温泉と湯気の里", area:"東北の温泉郷のイメージ（架空モデル）", type:"里山",
    catch:"湯気の向こうに山並み。何度でも入りたくなる湯。",
    desc:"小さな温泉郷にある宿のモデル。露天風呂と田舎ごはん、集落の散歩を組み合わせて、体を温めてゆるむ週末を提案します。",
    activities:["温泉","田舎ごはん","何もしない"], moods:["とにかく癒やされたい"],
    seasons:["秋","冬","春"], days:["1泊2日","2泊以上"], price:15800,
    image:"images/onsen-unsplash.jpg", alt:"湯気の立つ露天風呂と木造の湯屋",
    metrics:{quiet:86,green:82,few:74,extra:84},
    timeline:[["15:00","温泉宿に到着。まず一風呂"],["16:30","集落を散歩して足湯へ"],["18:30","地元の食材の夕ごはん"],["20:30","夜の露天風呂で星を眺める"],["翌朝","朝風呂と、ゆっくり朝ごはん"]],
    plans:[
      {id:"standard",name:"1泊・温泉満喫プラン",desc:"夕食・朝食付き。貸切風呂を1回利用できます。",price:15800},
      {id:"long",name:"連泊・湯治気分プラン",desc:"2泊以上向け。夕食は日替わり、洗濯機も使えます。",price:14200}
    ]
  },
  {
    id:"tanbo-cycling", name:"田んぼ道サイクリングの里", area:"関東近郊の農村のイメージ（架空モデル）", type:"里山",
    catch:"田んぼと山を眺めながら、のんびり自転車。",
    desc:"田んぼ道を自転車で巡る日帰り旅のモデル。古民家カフェや直売所に寄り道しながら、風を感じて走る気持ちよさを紹介します。",
    activities:["サイクリング","田舎ごはん","古民家カフェ"], moods:["自然の中で動きたい"],
    seasons:["春","夏","秋"], days:["日帰り"], price:4800,
    image:"images/cycling.jpg", alt:"田んぼ道に停めた自転車と山並み",
    metrics:{quiet:76,green:92,few:70,extra:78},
    timeline:[["9:30","駅前で自転車を借りて出発"],["10:30","田んぼ道を走って直売所へ"],["12:00","古民家カフェで昼ごはん"],["14:00","川沿いの道をのんびり帰る"],["15:30","駅前でお茶をして解散"]],
    plans:[
      {id:"day",name:"日帰りサイクリングプラン",desc:"自転車レンタルと昼ごはん、案内マップ付き。",price:4800},
      {id:"guide",name:"案内人つきプラン",desc:"地元の案内人と一緒に、寄り道多めで巡ります。",price:7500}
    ]
  },
  {
    id:"hatake-minshuku", name:"畑の恵みを味わう農家民宿", area:"信州の農村のイメージ（架空モデル）", type:"里山",
    catch:"収穫した野菜が、そのまま夕ごはんに。",
    desc:"農家民宿のモデル。畑仕事を少しだけ手伝い、採れたての野菜を食べる。土に触れる時間と、素朴なごはんの温かさが魅力です。",
    activities:["農業体験","田舎ごはん","何もしない"], moods:["自然の中で動きたい","とにかく癒やされたい"],
    seasons:["春","夏","秋","冬"], days:["1泊2日"], price:8900,
    image:"images/farm-unsplash.jpg", alt:"山を背景に広がる野菜畑",
    metrics:{quiet:82,green:89,few:80,extra:80},
    timeline:[["14:00","農家民宿に到着。畑を見学"],["15:30","野菜の収穫をお手伝い"],["18:00","採れたて野菜の夕ごはん"],["20:00","縁側でお茶と星空"],["翌朝","朝の畑仕事と朝ごはん"]],
    plans:[
      {id:"standard",name:"農業体験プラン",desc:"収穫体験と夕食・朝食付き。野菜のおみやげ付き。",price:8900},
      {id:"relax",name:"のんびり滞在プラン",desc:"体験は自由参加。縁側でのんびり過ごせます。",price:8200}
    ]
  },
  {
    id:"local-line", name:"ローカル線で行く無人駅の町", area:"山陰の小さな町のイメージ（架空モデル）", type:"里山",
    catch:"一両編成に揺られて、静かな町へ。",
    desc:"ローカル線の無人駅から歩いて巡る町のモデル。古民家カフェや小さな商店街、川沿いの道など、ゆっくりした時間の流れる場所を紹介します。",
    activities:["古民家カフェ","何もしない","サイクリング","田舎ごはん"], moods:["日常から離れたい","とにかく癒やされたい"],
    seasons:["春","秋","冬"], days:["日帰り","1泊2日"], price:7200,
    image:"images/train-pexels.jpg", alt:"山あいの駅に停まる黄色い列車",
    metrics:{quiet:90,green:84,few:88,extra:88},
    timeline:[["10:20","無人駅に到着。駅舎でひと息"],["11:00","商店街をぶらぶら散歩"],["12:30","古民家カフェで昼ごはん"],["14:30","川沿いの道をサイクリング"],["16:40","夕方の列車で帰路へ"]],
    plans:[
      {id:"day",name:"日帰り・町歩きプラン",desc:"自転車レンタルと昼ごはん、町歩きマップ付き。",price:7200},
      {id:"stay",name:"1泊・駅前民宿プラン",desc:"夕食・朝食付き。夜の静かな町も楽しめます。",price:10900}
    ]
  },
  {
    id:"yuki-shuraku", name:"雪の集落と囲炉裏の宿", area:"北陸の山村のイメージ（架空モデル）", type:"山",
    catch:"雪に包まれた集落で、囲炉裏を囲む夜。",
    desc:"雪深い山村の宿のモデル。囲炉裏の火と温かい鍋、雪景色の散歩。冬ならではの静けさと温かさを味わう旅を提案します。",
    activities:["温泉","田舎ごはん","何もしない","星空"], moods:["とにかく癒やされたい","日常から離れたい"],
    seasons:["冬"], days:["1泊2日","2泊以上"], price:14200,
    image:"images/snow-unsplash.jpg", alt:"雪に包まれた合掌造りの集落",
    metrics:{quiet:94,green:78,few:86,extra:92},
    timeline:[["15:00","雪の集落の宿に到着"],["16:00","雪景色の集落を散歩"],["18:30","囲炉裏を囲んで鍋の夕ごはん"],["20:30","雪見露天風呂へ"],["翌朝","雪の朝の静けさと朝ごはん"]],
    plans:[
      {id:"standard",name:"雪見プラン",desc:"囲炉裏の夕食と朝食、長靴の貸し出し付き。",price:14200},
      {id:"long",name:"連泊・雪籠もりプラン",desc:"2泊以上向け。何もしない時間をたっぷりと。",price:12800}
    ]
  }
];
const GOURMET_BY_SPOT = {
  "mori-hideaway":{dish:"山菜と木の実の森ごはん", desc:"採れたて山菜の天ぷらと、きのこの炊き込みご飯。", price:1800, image:"images/food-mori.jpg"},
  "tanada-cafe":{dish:"棚田米のおにぎり定食", desc:"棚田で育ったお米と、季節の野菜のおかず。", price:1200, image:"images/food-onigiri.jpg"},
  "kawabe-yado":{dish:"清流の川魚の塩焼き", desc:"川辺で焼く鮎や岩魚と、山の幸の小鉢。", price:2200, image:"images/food-fish.webp"},
  "hoshi-kogen":{dish:"高原野菜とチーズの夕食", desc:"高原の野菜たっぷりのスープと地元チーズ。", price:2600, image:"images/food-veggie.webp"},
  "onsen-sato":{dish:"温泉たまごと地酒の小鉢", desc:"湯上がりにうれしい、温泉たまごと山菜の小鉢。", price:1500, image:"images/food-egg.jpg"},
  "tanbo-cycling":{dish:"農家のお母さんの田舎ランチ", desc:"自転車で走ったあとの、野菜たっぷり定食。", price:1100, image:"images/food-lunch.jpg"},
  "hatake-minshuku":{dish:"畑の恵みまるごと朝ごはん", desc:"朝採れ野菜と自家製味噌汁、炊きたてご飯。", price:1300, image:"images/food-breakfast.png"},
  "local-line":{dish:"駅前食堂の手打ちそば", desc:"無人駅の近くの小さな食堂で味わう手打ちそば。", price:1000, image:"images/food-soba.jpg"},
  "yuki-shuraku":{dish:"囲炉裏の鍋と保存食", desc:"雪の夜に囲む鍋と、冬の保存食の小鉢。", price:2800, image:"images/food-nabe.jpg"}
};
SPOTS.forEach(spot => { spot.gourmet = GOURMET_BY_SPOT[spot.id]; });


const MOOD_CARDS = [
  {label:"温泉でゆっくり", sub:"湯気と山並みの中でゆるむ", image:"images/onsen2.jpg", alt:"森に囲まれた露天風呂", activity:"温泉"},
  {label:"焚き火を楽しむ", sub:"火を囲んで、星空を眺める", image:"images/stars-unsplash.jpg", alt:"星空の下のテント", activity:"焚き火"},
  {label:"川辺でぼーっと", sub:"清流の音を聞きながら休む", image:"images/river-unsplash.jpg", alt:"山々に囲まれた清流", activity:"川遊び"},
  {label:"何もしない", sub:"予定を決めない贅沢な時間", image:"images/highland.jpg", alt:"花の咲く高原と緑の山", activity:"何もしない"}
];

const SEASON_CARDS = [
  {season:"春", label:"春の里山を歩く", sub:"桜と田んぼ、水の入った棚田", image:"images/cherry.webp", alt:"桜並木と川"},
  {season:"夏", label:"涼しい森と川へ", sub:"木陰と清流で涼をとる", image:"images/river-unsplash.jpg", alt:"山々に囲まれた清流"},
  {season:"秋", label:"色づく山で過ごす", sub:"紅葉の集落と温泉", image:"images/autumn-pexels.webp", alt:"紅葉に囲まれた集落"},
  {season:"冬", label:"温泉と静かな冬", sub:"雪景色と囲炉裏の温かさ", image:"images/snow-unsplash.jpg", alt:"雪に包まれた集落"}
];

/* 状態 */
const state = {
  mood:"", activities:new Set(), days:"", budget:20000, keyword:"",
  date:"", guests:2, season:"", placeType:"", sort:"recommend"
};
let favorites = loadJSON("yurariFavorites", []);
let booking = null;

function loadJSON(key, fallback){
  try{ const v = JSON.parse(localStorage.getItem(key)); return v ?? fallback; }
  catch(e){ return fallback; }
}
function saveJSON(key, value){
  try{ localStorage.setItem(key, JSON.stringify(value)); }catch(e){/* 保存できない環境では何もしない */}
}
function yen(n){ return "¥" + n.toLocaleString("ja-JP"); }
function esc(s){
  return String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
function spotById(id){ return SPOTS.find(s => s.id === id); }
function todayISO(){
  const d = new Date();
  return d.getFullYear() + "-" + String(d.getMonth()+1).padStart(2,"0") + "-" + String(d.getDate()).padStart(2,"0");
}
function formatDateJP(iso){
  if(!iso) return "未定";
  const d = new Date(iso + "T00:00:00");
  const week = ["日","月","火","水","木","金","土"][d.getDay()];
  return d.getFullYear() + "年" + (d.getMonth()+1) + "月" + d.getDate() + "日（" + week + "）";
}
let toastTimer = null;
function showToast(message){
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.hidden = true; }, 2600);
}

/* お気に入り */
function isFavorite(id){ return favorites.includes(id); }
function toggleFavorite(id){
  if(isFavorite(id)){
    favorites = favorites.filter(f => f !== id);
    showToast("お気に入りから外しました");
  }else{
    favorites.push(id);
    showToast("お気に入りに保存しました");
  }
  saveJSON("yurariFavorites", favorites);
  updateFavCount();
  document.querySelectorAll("[data-fav-btn]").forEach(btn => {
    const on = isFavorite(btn.dataset.favBtn);
    btn.setAttribute("aria-pressed", String(on));
    btn.textContent = on ? "♥" : "♡";
    btn.setAttribute("aria-label", on ? "お気に入りから外す" : "お気に入りに保存する");
  });
  if(currentView() === "favorites") renderFavorites();
}
function updateFavCount(){
  const el = document.getElementById("favCount");
  el.textContent = favorites.length ? "(" + favorites.length + ")" : "";
}


function starsHTML(value, label){
  const filled = Math.max(1, Math.min(5, Math.round(value / 20)));
  return `<span class="stars" role="img" aria-label="${label} 5段階中${filled}">${"★".repeat(filled)}<span class="stars-empty">${"★".repeat(5 - filled)}</span></span>`;
}

/* スポットカード */
function spotCardHTML(spot){
  const fav = isFavorite(spot.id);
  const tags = spot.activities.slice(0,3).map(a => '<span class="tag">' + esc(a) + "</span>").join("");
  return `
  <article class="spot-card reveal">
    <div class="spot-photo">
      <img src="${spot.image}" alt="${esc(spot.alt)}" loading="lazy">
      <button type="button" class="fav-btn" data-fav-btn="${spot.id}" aria-pressed="${fav}"
        aria-label="${fav ? "お気に入りから外す" : "お気に入りに保存する"}">${fav ? "♥" : "♡"}</button>
    </div>
    <div class="spot-body">
      <p class="spot-area">${esc(spot.area)}・${esc(spot.type)}</p>
      <h3 class="spot-name"><a href="#/spot/${spot.id}">${esc(spot.name)}</a></h3>
      <p class="spot-catch">${esc(spot.catch)}</p>
      <div class="tag-row">${tags}</div>
      <div class="metrics-mini">
        <span>静けさ ${starsHTML(spot.metrics.quiet, "静けさ")}</span>
        <span>非日常度 ${starsHTML(spot.metrics.extra, "非日常度")}</span>
      </div>
      <div class="spot-foot">
        <p class="spot-price"><small>1人あたり目安</small>${yen(spot.price)}〜</p>
        <a class="spot-link" href="#/spot/${spot.id}">詳しく見る →</a>
      </div>
    </div>
  </article>`;
}
function bindFavButtons(root){
  root.querySelectorAll("[data-fav-btn]").forEach(btn => {
    btn.addEventListener("click", () => toggleFavorite(btn.dataset.favBtn));
  });
}

/* 検索フォーム（トップと検索ページで共通） */
function chipGroupHTML(name, options, selected, multi){
  return options.map(opt => {
    const on = multi ? selected.has(opt) : selected === opt;
    return `<button type="button" class="chip" data-chip-group="${name}" data-chip-value="${esc(opt)}" aria-pressed="${on}">${esc(opt)}</button>`;
  }).join("");
}
function budgetLabel(){
  return state.budget >= 20000 ? "指定なし" : state.budget.toLocaleString("ja-JP") + "円以内";
}
function searchFormHTML(prefix){
  return `
  <form class="search-panel" id="${prefix}Form" aria-label="旅先検索">
    <h2>旅先を探す</h2>
    <p class="search-lead">今、どんな旅がしたいですか？気分やしたいことから探せます。</p>
    <div class="field">
      <label class="keyword-label" for="${prefix}Keyword">キーワードで探す</label>
      <input class="keyword-input" id="${prefix}Keyword" type="search" value="${esc(state.keyword)}" placeholder="例：温泉、信州、古民家、星空" autocomplete="off">
    </div>
    <fieldset class="field">
      <legend>今の気分 <span class="optional">（任意・1つ）</span></legend>
      <div class="chip-row" data-chip-area="mood">${chipGroupHTML("mood", MOODS, state.mood, false)}</div>
    </fieldset>
    <fieldset class="field">
      <legend>したいこと <span class="optional">（複数選べます）</span></legend>
      <div class="chip-row" data-chip-area="activities">${chipGroupHTML("activities", ACTIVITIES, state.activities, true)}</div>
    </fieldset>
    <div class="search-grid-2">
      <fieldset class="field">
        <legend>日数</legend>
        <div class="chip-row" data-chip-area="days">${chipGroupHTML("days", DAY_OPTIONS, state.days, false)}</div>
      </fieldset>
      <fieldset class="field">
        <legend>予算（1人あたり）</legend>
        <div class="budget-slider">
          <output class="budget-value" data-budget-value>${budgetLabel()}</output>
          <input type="range" data-budget-range min="5000" max="20000" step="1000" value="${state.budget}" style="--fill:${(state.budget-5000)/15000*100}%" aria-label="予算の上限（1人あたり）">
          <div class="budget-scale" aria-hidden="true"><span>5千円</span><span>1万円</span><span>1.5万円</span><span>指定なし</span></div>
        </div>
      </fieldset>
    </div>
    <button type="button" class="details-toggle" data-details-toggle aria-expanded="false">もっと条件を絞る（日程・人数・季節・場所）</button>
    <div class="search-details" data-search-details hidden>
      <div class="detail-grid">
        <label>日程
          <input type="date" data-detail="date" min="${todayISO()}" value="${esc(state.date)}">
        </label>
        <label>人数
          <select data-detail="guests">
            ${[1,2,3,4,5,6].map(n => `<option value="${n}" ${state.guests===n?"selected":""}>${n}人</option>`).join("")}
          </select>
        </label>
        <label>季節
          <select data-detail="season">
            <option value="">指定しない</option>
            ${SEASONS.map(s => `<option value="${s}" ${state.season===s?"selected":""}>${s}</option>`).join("")}
          </select>
        </label>
        <label>場所のタイプ
          <select data-detail="placeType">
            <option value="">指定しない</option>
            ${PLACE_TYPES.map(s => `<option value="${s}" ${state.placeType===s?"selected":""}>${s}</option>`).join("")}
          </select>
        </label>
      </div>
    </div>
    <button type="submit" class="btn btn--primary search-submit">この条件で旅先を探す</button>
  </form>`;
}
function bindSearchForm(container, onSubmit){
  const keywordInput = container.querySelector(".keyword-input");
  if (keywordInput) keywordInput.addEventListener("input", () => {
    state.keyword = keywordInput.value.trim();
    if (location.hash.startsWith("#/search")) renderResults();
  });
  const form = container.querySelector("form");
  form.querySelectorAll("[data-chip-group]").forEach(chip => {
    chip.addEventListener("click", () => {
      const group = chip.dataset.chipGroup;
      const value = chip.dataset.chipValue;
      if(group === "activities"){
        if(state.activities.has(value)) state.activities.delete(value);
        else state.activities.add(value);
      }else if(group === "mood"){
        state.mood = state.mood === value ? "" : value;
      }else if(group === "days"){
        state.days = state.days === value ? "" : value;
      }
      refreshSearchForms();
      if(currentView() === "search") renderResults();
    });
  });
  const budgetRange = form.querySelector("[data-budget-range]");
  budgetRange.addEventListener("input", () => {
    state.budget = Number(budgetRange.value);
    refreshSearchForms();
    if(currentView() === "search") renderResults();
  });
  const toggle = form.querySelector("[data-details-toggle]");
  const details = form.querySelector("[data-search-details]");
  toggle.addEventListener("click", () => {
    const open = details.hidden;
    details.hidden = !open;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.textContent = open ? "詳細条件を閉じる" : "もっと条件を絞る（日程・人数・季節・場所）";
  });
  form.querySelectorAll("[data-detail]").forEach(input => {
    input.addEventListener("change", () => {
      const key = input.dataset.detail;
      if(key === "guests") state.guests = Number(input.value);
      else state[key] = input.value;
      if(currentView() === "search") renderResults();
    });
  });
  form.addEventListener("submit", e => {
    e.preventDefault();
    onSubmit();
  });
}
function refreshSearchForms(){
  document.querySelectorAll("[data-chip-group]").forEach(chip => {
    const group = chip.dataset.chipGroup;
    const value = chip.dataset.chipValue;
    let on = false;
    if(group === "activities") on = state.activities.has(value);
    else if(group === "mood") on = state.mood === value;
    else if(group === "days") on = state.days === value;
    chip.setAttribute("aria-pressed", String(on));
  });
  document.querySelectorAll("[data-budget-range]").forEach(range => {
    range.value = state.budget;
    range.style.setProperty("--fill", ((state.budget - 5000) / 15000 * 100) + "%");
  });
  document.querySelectorAll("[data-budget-value]").forEach(out => { out.textContent = budgetLabel(); });
  document.querySelectorAll("[data-detail]").forEach(input => {
    const key = input.dataset.detail;
    if(document.activeElement !== input) input.value = state[key];
  });
}
function resetFilters(){
  state.mood = ""; state.keyword = ""; state.activities = new Set(); state.days = ""; state.budget = 20000;
  state.date = ""; state.guests = 2; state.season = ""; state.placeType = "";
  refreshSearchForms();
  renderResults();
}

/* 絞り込み・並び替え */
function budgetLimit(){
  return state.budget >= 20000 ? Infinity : state.budget;
}
function filteredSpots(){
  const limit = budgetLimit();
  let list = SPOTS.filter(spot => {
    if(state.mood && !spot.moods.includes(state.mood)) return false;
    for(const act of state.activities){
      if(!spot.activities.includes(act)) return false;
    }
    if(state.days && !spot.days.includes(state.days)) return false;
    if(spot.price > limit) return false;
    if(state.season && !spot.seasons.includes(state.season)) return false;
    if(state.placeType && spot.type !== state.placeType) return false;
    if(state.keyword){
      const hay = [spot.name, spot.area, spot.type, spot.description, spot.gourmet?.dish || "", spot.gourmet?.desc || "", ...spot.activities].join(" ");
      if(!hay.includes(state.keyword)) return false;
    }
    return true;
  });
  const score = spot => spot.metrics.quiet + spot.metrics.extra + spot.metrics.few;
  if(state.sort === "quiet") list.sort((a,b) => b.metrics.quiet - a.metrics.quiet);
  else if(state.sort === "few") list.sort((a,b) => b.metrics.few - a.metrics.few);
  else if(state.sort === "price") list.sort((a,b) => a.price - b.price);
  else list.sort((a,b) => score(b) - score(a));
  return list;
}
function renderResults(){
  const list = filteredSpots();
  const grid = document.getElementById("resultsGrid");
  const empty = document.getElementById("resultsEmpty");
  const count = document.getElementById("resultsCount");
  const conditions = [];
  if(state.mood) conditions.push(state.mood);
  if(state.activities.size) conditions.push([...state.activities].join("・"));
  if(state.days) conditions.push(state.days);
  if(state.budget < 20000) conditions.push(budgetLabel());
  if(state.season) conditions.push(state.season);
  if(state.placeType) conditions.push(state.placeType);
  count.textContent = (conditions.length ? conditions.join(" / ") + " ： " : "") + list.length + "件の旅先が見つかりました";
  grid.innerHTML = list.map(spotCardHTML).join("");
  empty.hidden = list.length > 0;
  grid.hidden = list.length === 0;
  bindFavButtons(grid);
  observeReveals(grid);
  renderPlanner();
}

/* トップ描画 */
function renderHome(){
  document.getElementById("moodGrid").innerHTML = MOOD_CARDS.map(card => `
    <button type="button" class="mood-card reveal" data-mood-activity="${esc(card.activity)}"
      aria-label="${esc(card.label)}で旅先を探す">
      <img src="${card.image}" alt="${esc(card.alt)}" loading="lazy">
      <span class="mood-card-text"><strong>${esc(card.label)}</strong><span>${esc(card.sub)}</span></span>
    </button>`).join("");
  document.querySelectorAll("[data-mood-activity]").forEach(btn => {
    btn.addEventListener("click", () => {
      state.activities = new Set([btn.dataset.moodActivity]);
      refreshSearchForms();
      location.hash = "#/search";
      renderResults();
    });
  });

  const recommended = [...SPOTS].sort((a,b) =>
    (b.metrics.quiet + b.metrics.extra) - (a.metrics.quiet + a.metrics.extra)).slice(0,6);
  const recGrid = document.getElementById("recommendGrid");
  recGrid.innerHTML = recommended.map(spotCardHTML).join("");
  bindFavButtons(recGrid);

  const recentSpots = loadJSON("yurariRecent", []).map(spotById).filter(Boolean);
  const recentSection = document.getElementById("recentSection");
  if (recentSection) {
    recentSection.hidden = recentSpots.length === 0;
    const recentGrid = document.getElementById("recentGrid");
    recentGrid.innerHTML = recentSpots.map(spotCardHTML).join("");
    bindFavButtons(recentGrid);
  }

  document.getElementById("gourmetGrid").innerHTML = SPOTS.map(spot => `
    <a class="gourmet-card reveal" href="#/spot/${spot.id}">
      <img src="${spot.gourmet.image}" alt="${esc(spot.gourmet.dish)}のイメージ写真" loading="lazy">
      <span class="gourmet-card-body">
        <strong>${esc(spot.gourmet.dish)}</strong>
        <span>${esc(spot.gourmet.desc)}</span>
        <span class="gourmet-meta">${esc(spot.name)}・目安 ${yen(spot.gourmet.price)}</span>
      </span>
    </a>`).join("");

  document.getElementById("seasonGrid").innerHTML = SEASON_CARDS.map(card => `
    <button type="button" class="season-card reveal" data-season="${card.season}"
      aria-label="${card.season}の旅のページを見る">
      <img src="${card.image}" alt="${esc(card.alt)}" loading="lazy">
      <span class="season-card-text"><strong>${esc(card.label)}</strong><span>${esc(card.sub)}</span></span>
    </button>`).join("");
  document.querySelectorAll("[data-season]").forEach(btn => {
    btn.addEventListener("click", () => {
      location.hash = "#/season/" + encodeURIComponent(btn.dataset.season);
    });
  });
}


/* 季節のページ */
const SEASON_PAGES = {
  "春":{title:"春の里山を歩く", lead:"桜と田んぼ、水の入った棚田。", image:"images/cherry.webp",
    intro:"山の雪がほどけて、里に色が戻ってくる季節。棚田に水が入り、桜の下を歩くだけで気持ちがゆるみます。朝は少し肌寒いので、羽織れる上着があると安心です。",
    points:["桜と棚田の水鏡を眺める","古民家カフェで春野菜のランチ","川沿いをゆっくり散歩する"]},
  "夏":{title:"涼しい森と川へ", lead:"木陰と清流で涼をとる。", image:"images/river-unsplash.jpg",
    intro:"街の暑さから離れて、森の木陰と清流の音に包まれる季節。川辺で足を浸したり、高原の風の中で星空を眺めたり。夏の夜は意外と冷えるので、薄手の長袖も一緒に。",
    points:["清流で川遊びと深呼吸","高原で満天の星空を見る","朝採れ野菜の朝ごはんを味わう"]},
  "秋":{title:"色づく山で過ごす", lead:"紅葉の集落と温泉。", image:"images/autumn-pexels.webp",
    intro:"山が赤や黄色に染まり、空気が澄んでいく季節。紅葉の集落を歩いて、温泉でほっと温まる。実りの秋は、田舎ごはんもいちばんおいしい時期です。",
    points:["紅葉に囲まれた集落を歩く","温泉と湯気の里で温まる","新米と山の幸のごはんを楽しむ"]},
  "冬":{title:"温泉と静かな冬", lead:"雪景色と囲炉裏の温かさ。", image:"images/snow-unsplash.jpg",
    intro:"雪に包まれた集落は、音まで静かになる季節。囲炉裏の火を眺めながら鍋を囲み、温泉で芯から温まる。何もしない贅沢が、いちばん似合う時期です。",
    points:["雪景色の中で温泉に浸かる","囲炉裏の鍋と保存食を味わう","静かな集落で何もしない時間を過ごす"]}
};
function renderSeason(season){
  const page = SEASON_PAGES[season] || SEASON_PAGES["春"];
  const spots = SPOTS.filter(spot => spot.seasons.includes(season));
  const others = SEASON_CARDS.filter(card => card.season !== season);
  document.getElementById("seasonContent").innerHTML = `
    <div class="season-hero">
      <img src="${page.image}" alt="">
      <div class="season-hero-copy">
        <p class="panel-kicker">${esc(season)}の旅</p>
        <h1>${esc(page.title)}</h1>
        <p>${esc(page.lead)}</p>
      </div>
    </div>
    <div class="section season-page">
      <p class="season-intro">${esc(page.intro)}</p>
      <div class="season-points">
        ${page.points.map(point => `<div class="season-point">${esc(point)}</div>`).join("")}
      </div>
      <div class="section-head"><h2>${esc(season)}におすすめの旅先</h2>
      <p>この季節に気持ちよく過ごせる場所を集めました。</p></div>
      <div class="spot-grid">${spots.map(spotCardHTML).join("")}</div>
      <div class="section-head season-others-head"><h2>ほかの季節も見る</h2></div>
      <div class="season-others">
        ${others.map(card => `<a class="season-other" href="#/season/${encodeURIComponent(card.season)}">
          <img src="${card.image}" alt="${esc(card.alt)}" loading="lazy">
          <span>${esc(card.label)}</span></a>`).join("")}
      </div>
    </div>`;
  bindFavButtons(document.getElementById("seasonContent"));
}

/* 空き状況モック（日付とスポットから決定的に生成） */
function availabilityFor(spotId, dateISO){
  let hash = 0;
  const seed = spotId + dateISO;
  for(let i = 0; i < seed.length; i++) hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  const r = hash % 10;
  if(r < 6) return {mark:"○", label:"空きあり", cls:"mark-ok", ok:true};
  if(r < 9) return {mark:"△", label:"残りわずか", cls:"mark-few", ok:true};
  return {mark:"×", label:"満室", cls:"mark-full", ok:false};
}
function nextDays(count){
  const days = [];
  const base = new Date();
  for(let i = 1; i <= count; i++){
    const d = new Date(base.getFullYear(), base.getMonth(), base.getDate() + i);
    days.push(d.getFullYear() + "-" + String(d.getMonth()+1).padStart(2,"0") + "-" + String(d.getDate()).padStart(2,"0"));
  }
  return days;
}

/* 詳細 */
let detailSelectedDate = "";
function renderDetail(id){
  const spot = spotById(id);
  const container = document.getElementById("detailContent");
  if(!spot){
    container.innerHTML = '<div class="section section--plain"><div class="empty-state"><h1>旅先が見つかりませんでした</h1><p>お探しのページは移動した可能性があります。</p><a class="btn btn--primary" href="#/search">旅先を探す</a></div></div>';
    return;
  }
  detailSelectedDate = state.date || "";
  const fav = isFavorite(spot.id);
  const recent = loadJSON("yurariRecent", []).filter(id => id !== spot.id);
  recent.unshift(spot.id);
  saveJSON("yurariRecent", recent.slice(0, 6));
  const metricDefs = [
    ["静けさ", spot.metrics.quiet, "音や人の気配の少なさの目安"],
    ["緑の濃さ", spot.metrics.green, "周囲の自然の豊かさの目安"],
    ["人の少なさ", spot.metrics.few, "混雑のしにくさの目安"],
    ["非日常度", spot.metrics.extra, "日常から離れた感覚の目安"]
  ];
  const availHTML = nextDays(14).map(iso => {
    const a = availabilityFor(spot.id, iso);
    const d = new Date(iso + "T00:00:00");
    const week = ["日","月","火","水","木","金","土"][d.getDay()];
    return `<button type="button" class="avail-day" data-avail-date="${iso}" ${a.ok ? "" : "disabled"}
      aria-pressed="${detailSelectedDate === iso}" aria-label="${formatDateJP(iso)} ${a.label}">
      <span>${d.getMonth()+1}/${d.getDate()}</span><small>（${week}）</small><strong class="${a.cls}">${a.mark}</strong>
    </button>`;
  }).join("");

  const ACTIVITY_IMAGES = {
    "焚き火":"images/stars-unsplash.jpg", "星空":"images/stars-unsplash.jpg",
    "温泉":"images/onsen-unsplash.jpg", "ハイキング":"images/highland.jpg",
    "川遊び":"images/river-unsplash.jpg", "古民家カフェ":"images/kominka.webp",
    "農業体験":"images/farm-unsplash.jpg", "サイクリング":"images/cycling.jpg",
    "田舎ごはん":"images/farm-unsplash.jpg", "何もしない":"images/highland.jpg"
  };
  const galleryHTML = spot.activities.slice(0,3).map(act => `
    <figure class="detail-gallery-item">
      <img src="${ACTIVITY_IMAGES[act] || spot.image}" alt="${esc(act)}のイメージ写真" loading="lazy">
      <figcaption>${esc(act)}</figcaption>
    </figure>`).join("");
  container.innerHTML = `
    <div class="detail-hero">
      <img src="${spot.image}" alt="${esc(spot.alt)}">
      <div class="detail-hero-copy">
        <p class="spot-area">${esc(spot.area)}・${esc(spot.type)}</p>
        <h1>${esc(spot.name)}</h1>
        <p>${esc(spot.catch)}</p>
      </div>
    </div>
    <div class="detail-layout">
      <div class="detail-main">
        <a class="back-link" href="#/search">← 旅先一覧に戻る</a>
        <h2>この場所について</h2>
        <p>${esc(spot.desc)}</p>
        <p class="note-box">このスポットはポートフォリオ用の架空モデルです。実在の宿・事業者ではありません。料金や空き状況もデモ用の目安です。</p>
        <h2>基本情報</h2>
        <dl class="basic-info">
          <div><dt>地域イメージ</dt><dd>${esc(spot.area)}</dd></div>
          <div><dt>場所のタイプ</dt><dd>${esc(spot.type)}</dd></div>
          <div><dt>おすすめの季節</dt><dd>${spot.seasons.join("・")}</dd></div>
          <div><dt>日数の目安</dt><dd>${spot.days.join(" / ")}</dd></div>
          <div><dt>1人あたり目安料金</dt><dd>${yen(spot.price)}〜</dd></div>
          <div><dt>向いている気分</dt><dd>${spot.moods.join("・")}</dd></div>
        </dl>
        <h2>写真で見る、ここでの過ごし方</h2>
        <div class="detail-gallery">${galleryHTML}</div>
        <h2>ここでできること</h2>
        <div class="tag-row">${spot.activities.map(a => '<span class="tag">' + esc(a) + "</span>").join("")}</div>
        <h2>ゆらり旅の独自指標</h2>
        <div class="metrics">
          ${metricDefs.map(([label, value, note]) => `
            <div class="metric">
              <div class="metric-head"><span>${label}</span>${starsHTML(value, label)}</div>
              <div class="metric-bar" role="img" aria-label="${label} 5段階中${Math.round(value / 20)}"><span style="width:${value}%"></span></div>
              <p>${note}（星5段階）</p>
            </div>`).join("")}
        </div>
        <p class="note-box" style="margin-top:1rem">独自指標は、静けさや非日常感を比べやすくするための、編集部によるデモ用のモデル評価です。実測値ではありません。</p>
        <h2>旅先グルメ</h2>
        <div class="detail-gourmet">
          <img src="${spot.gourmet.image}" alt="${esc(spot.gourmet.dish)}のイメージ写真" loading="lazy">
          <div>
            <h3>${esc(spot.gourmet.dish)}</h3>
            <p>${esc(spot.gourmet.desc)}</p>
            <p class="gourmet-meta">1人あたり目安 ${yen(spot.gourmet.price)}（架空モデルのデモ表示です）</p>
          </div>
        </div>
        <h2>おすすめの過ごし方</h2>
        <ol class="timeline">
          ${spot.timeline.map(([time, text]) => `<li><time>${esc(time)}</time><div><p>${esc(text)}</p></div></li>`).join("")}
        </ol>
        <h2>選べるプラン</h2>
        <div class="plan-list">
          ${spot.plans.map((plan, planIndex) => `
            <div class="plan-card">
              <img class="plan-photo" src="${ACTIVITY_IMAGES[spot.activities[planIndex]] || spot.image}" alt="${esc(plan.name)}のイメージ写真" loading="lazy">
              <div class="plan-text"><h3>${esc(plan.name)}</h3><p>${esc(plan.desc)}</p></div>
              <div class="plan-action">
                <p class="plan-price">1人 ${yen(plan.price)}〜</p>
                <button type="button" class="btn btn--primary" data-book-plan="${plan.id}">このプランで予約デモへ</button>
              </div>
            </div>`).join("")}
        </div>
      </div>
      <aside class="detail-side" aria-label="空き状況と予約">
        <img class="detail-side-photo" src="${spot.image}" alt="${esc(spot.alt)}" loading="lazy">
        <h2>空き状況の目安</h2>
        <p class="solo-comfort">女性ひとりでも過ごしやすい目安 ${starsHTML((spot.metrics.quiet + spot.metrics.few) / 2, "女性ひとりでも過ごしやすい目安")}</p>
        <p>今後14日間のデモ表示です。日付を選ぶと、予約デモに引き継がれます。</p>
        <div class="availability">${availHTML}</div>
        <p class="spot-price"><small>1人あたり目安</small>${yen(spot.price)}〜</p>
        <button type="button" class="btn btn--primary" id="detailBookBtn">予約デモへ進む</button>
        <button type="button" class="btn btn--ghost" data-fav-btn="${spot.id}" aria-pressed="${fav}" style="width:100%;margin-top:.7rem">
          ${fav ? "♥ お気に入り済み" : "♡ お気に入りに保存"}
        </button>
        <p style="color:var(--deep-sage);font-size:.9rem">実際の予約・決済は行われません。</p>
      </aside>
    </div>`;

  container.querySelectorAll("[data-avail-date]").forEach(btn => {
    btn.addEventListener("click", () => {
      detailSelectedDate = btn.dataset.availDate;
      container.querySelectorAll("[data-avail-date]").forEach(b =>
        b.setAttribute("aria-pressed", String(b.dataset.availDate === detailSelectedDate)));
      showToast(formatDateJP(detailSelectedDate) + "を選択しました");
    });
  });
  const goBooking = planId => {
    startBooking(spot.id, planId || spot.plans[0].id, detailSelectedDate);
    location.hash = "#/booking";
  };
  container.querySelector("#detailBookBtn").addEventListener("click", () => goBooking());
  container.querySelectorAll("[data-book-plan]").forEach(btn => {
    btn.addEventListener("click", () => goBooking(btn.dataset.bookPlan));
  });
  bindFavButtons(container);
  /* 詳細側のお気に入りボタンの表示を同期 */
  const favBtn = container.querySelector(".detail-side [data-fav-btn]");
  if(favBtn){
    const sync = () => { favBtn.textContent = isFavorite(spot.id) ? "♥ お気に入り済み" : "♡ お気に入りに保存"; };
    favBtn.addEventListener("click", () => setTimeout(sync, 0));
  }
}


/* 自分の旅行プラン（お気に入りページ） */
let savedPlans = loadJSON("yurariPlans", []);
let planDraft = loadJSON("yurariPlanDraft", {title:"", date:"", guests:2, memo:"", items:[]});
if(!Array.isArray(planDraft.items)) planDraft.items = [];
function savePlanDraft(){ saveJSON("yurariPlanDraft", planDraft); }
function planTotal(items, guests){
  return items.reduce((sum, item) => {
    const spot = spotById(item.spotId);
    return sum + (spot ? spot.price : 0);
  }, 0) * (guests || 1);
}
function renderPlanner(){
  const box = document.getElementById("tripPlanner");
  if(!box) return;
  const spotOptions = SPOTS.map(spot =>
    `<option value="${spot.id}">${isFavorite(spot.id) ? "♥ " : ""}${esc(spot.name)}（${esc(spot.area)}・${yen(spot.price)}〜）</option>`
  ).join("");
  const itemsHTML = planDraft.items.length ? planDraft.items.map((item, i) => {
    const spot = spotById(item.spotId);
    if(!spot) return "";
    return `<li class="plan-item">
      <img src="${spot.image}" alt="">
      <div class="plan-item-body">
        <p class="plan-item-time">${esc(item.time || "時間未定")}</p>
        <strong><a href="#/spot/${spot.id}">${esc(spot.name)}</a></strong>
        <span class="plan-item-area">${esc(spot.area)}・目安 ${yen(spot.price)}〜</span>
        ${item.note ? `<p class="plan-item-note">${esc(item.note)}</p>` : ""}
      </div>
      <div class="plan-item-actions">
        <button type="button" data-plan-move="-1" data-plan-index="${i}" ${i===0?"disabled":""} aria-label="上へ移動">↑</button>
        <button type="button" data-plan-move="1" data-plan-index="${i}" ${i===planDraft.items.length-1?"disabled":""} aria-label="下へ移動">↓</button>
        <button type="button" data-plan-remove="${i}" aria-label="プランから外す">×</button>
      </div>
    </li>`;
  }).join("") : `<li class="plan-empty">まだ旅先が入っていません。お気に入りや旅先一覧から、行きたい順に追加してみましょう。</li>`;
  const savedHTML = savedPlans.length ? `<h3 class="saved-plans-head">保存したプラン</h3>` + savedPlans.slice().reverse().map(plan => `
    <article class="saved-plan-card">
      <div>
        <strong>${esc(plan.title || "無題の旅プラン")}</strong>
        <p>${plan.date ? formatDateJP(plan.date) + "・" : ""}${plan.guests}人・${plan.items.length}か所・目安合計 ${yen(planTotal(plan.items, plan.guests))}</p>
        <p class="saved-plan-route">${plan.items.map(item => { const sp = spotById(item.spotId); return sp ? esc(sp.name) : ""; }).filter(Boolean).join(" → ")}</p>
        ${plan.memo ? `<p class="plan-item-note">${esc(plan.memo)}</p>` : ""}
      </div>
      <div class="saved-plan-actions">
        <button type="button" class="btn btn--ghost" data-plan-load="${plan.id}">読み込む</button>
        <button type="button" class="btn btn--ghost" data-plan-delete="${plan.id}">削除</button>
      </div>
    </article>`).join("") : "";
  box.innerHTML = `
    <div class="planner">
      <div class="section-head planner-head">
        <h2>自分の旅行プランを計画する</h2>
        <p>行きたい旅先を順番に並べて、日程やメモ、予算の目安までまとめられます。</p>
      </div>
      <div class="planner-card">
        <div class="form-grid">
          <label class="form-field">プランの名前
            <input type="text" id="planTitle" placeholder="例：週末、里山でのんびり" value="${esc(planDraft.title)}">
          </label>
          <label class="form-field">出発日
            <input type="date" id="planDate" min="${todayISO()}" value="${esc(planDraft.date)}">
          </label>
          <label class="form-field">人数
            <select id="planGuests">${[1,2,3,4,5,6].map(n => `<option value="${n}" ${planDraft.guests===n?"selected":""}>${n}人</option>`).join("")}</select>
          </label>
          <label class="form-field">旅のメモ
            <input type="text" id="planMemo" placeholder="例：焚き火と星空を楽しみたい" value="${esc(planDraft.memo)}">
          </label>
        </div>
        <div class="plan-add">
          <label class="form-field">追加する旅先
            <select id="planSpotSelect">${spotOptions}</select>
          </label>
          <label class="form-field">時間
            <input type="time" id="planTime" value="10:00">
          </label>
          <label class="form-field">ひとことメモ
            <input type="text" id="planNote" placeholder="例：古民家カフェで昼ごはん">
          </label>
          <button type="button" class="btn btn--primary" id="planAddBtn">プランに追加</button>
        </div>
        <ol class="plan-items">${itemsHTML}</ol>
        <div class="plan-summary">
          <p>目安合計（${planDraft.guests}人分）<strong>${yen(planTotal(planDraft.items, planDraft.guests))}</strong><span>※各スポットの1人あたり目安料金の合計です</span></p>
          <button type="button" class="btn btn--primary" id="planSaveBtn" ${planDraft.items.length?"":"disabled"}>このプランを保存する</button>
        </div>
      </div>
      ${savedHTML}
    </div>`;
  const bindDraft = (id, key, numeric) => {
    const el = box.querySelector(id);
    el.addEventListener("input", () => { planDraft[key] = numeric ? Number(el.value) : el.value; savePlanDraft(); });
    el.addEventListener("change", () => { planDraft[key] = numeric ? Number(el.value) : el.value; savePlanDraft(); if(key === "guests") renderPlanner(); });
  };
  bindDraft("#planTitle", "title");
  bindDraft("#planDate", "date");
  bindDraft("#planGuests", "guests", true);
  bindDraft("#planMemo", "memo");
  box.querySelector("#planAddBtn").addEventListener("click", () => {
    planDraft.items.push({
      spotId: box.querySelector("#planSpotSelect").value,
      time: box.querySelector("#planTime").value,
      note: box.querySelector("#planNote").value.trim()
    });
    savePlanDraft();
    renderPlanner();
    showToast("旅行プランに追加しました");
  });
  box.querySelectorAll("[data-plan-move]").forEach(btn => btn.addEventListener("click", () => {
    const i = Number(btn.dataset.planIndex), j = i + Number(btn.dataset.planMove);
    [planDraft.items[i], planDraft.items[j]] = [planDraft.items[j], planDraft.items[i]];
    savePlanDraft(); renderPlanner();
  }));
  box.querySelectorAll("[data-plan-remove]").forEach(btn => btn.addEventListener("click", () => {
    planDraft.items.splice(Number(btn.dataset.planRemove), 1);
    savePlanDraft(); renderPlanner();
  }));
  box.querySelector("#planSaveBtn").addEventListener("click", () => {
    savedPlans.push({id: "plan-" + Date.now(), title: planDraft.title, date: planDraft.date,
      guests: planDraft.guests, memo: planDraft.memo, items: planDraft.items.map(item => ({...item}))});
    saveJSON("yurariPlans", savedPlans);
    renderPlanner();
    showToast("旅行プランを保存しました");
  });
  box.querySelectorAll("[data-plan-load]").forEach(btn => btn.addEventListener("click", () => {
    const plan = savedPlans.find(pl => pl.id === btn.dataset.planLoad);
    if(!plan) return;
    planDraft = {title: plan.title, date: plan.date, guests: plan.guests, memo: plan.memo,
      items: plan.items.map(item => ({...item}))};
    savePlanDraft(); renderPlanner();
    showToast("プランを読み込みました");
  }));
  box.querySelectorAll("[data-plan-delete]").forEach(btn => btn.addEventListener("click", () => {
    savedPlans = savedPlans.filter(pl => pl.id !== btn.dataset.planDelete);
    saveJSON("yurariPlans", savedPlans);
    renderPlanner();
    showToast("保存したプランを削除しました");
  }));
}


/* 目的別モデルコース（需要に合わせて選べる） */
const COURSES = [
  {id:"girls", region:"東北", purpose:"女子旅", title:"友達と行く、温泉とカフェのご褒美旅",
   who:"女性同士・久しぶりに集まる友達と", days:"1泊2日", guests:3, access:"車なしOK・移動少なめ",
   desc:"古民家カフェでゆっくり昼ごはん、温泉で温まって、夜は星空。写真を撮る時間も、おしゃべりの時間もたっぷり取れるコースです。",
   items:[["tanada-cafe","12:00","縁側で昼ごはんと写真時間"],["onsen-sato","15:30","温泉宿でゆっくり"],["hoshi-kogen","20:00","焚き火と星空を眺める"]]},
  {id:"solo-woman", region:"東北", purpose:"女子旅", title:"女性ひとりで安心、いたわりリセット旅",
   who:"ひとり旅デビュー・静かに休みたい女性", days:"1泊2日", guests:1, access:"車なしOK・駅から近い順",
   desc:"移動の負担と夜の不安を減らすため、駅から近く人の目がある場所を中心に。温泉と田舎ごはんで、無理なく回復する週末です。",
   items:[["local-line","11:00","無人駅の町を散歩"],["tanada-cafe","12:30","古民家カフェで昼ごはん"],["onsen-sato","15:30","温泉と田舎ごはんで早めに休む"]]},
  {id:"reset", region:"東北", purpose:"疲れをリセット", title:"金曜の疲れをほどく、温泉1泊リセット",
   who:"仕事で疲れた20〜30代・ひとりでもふたりでも", days:"1泊2日", guests:2, access:"車なしOK・移動少なめ",
   desc:"考えることを減らすために、移動と予定を最小限に。着いたら温泉とごはん、あとは何もしない時間を確保するコースです。",
   items:[["local-line","11:00","ローカル線でゆっくり移動"],["tanada-cafe","12:30","棚田を見ながら昼ごはん"],["onsen-sato","15:30","温泉宿に着いて、まず一風呂"]]},
  {id:"couple", region:"信州・高原", purpose:"カップル", title:"ふたりで静かに過ごす、星空と温泉の記念日",
   who:"カップル・記念日や誕生日の週末に", days:"1泊2日", guests:2, access:"車があると便利",
   desc:"写真映えより、ふたりでゆっくり話せる時間を優先。焚き火と星空、朝の古民家カフェで締める、少し特別な週末です。",
   items:[["tanada-cafe","12:00","縁側の席で昼ごはん"],["mori-hideaway","15:00","森の宿でチェックイン"],["hoshi-kogen","19:30","焚き火と星空を眺める"]]},
  {id:"solo", region:"信州・高原", purpose:"ひとり", title:"ひとりで何もしない、静かな休日",
   who:"ひとり旅・誰にも気を遣わず休みたい人", days:"1泊2日", guests:1, access:"車なしOK",
   desc:"予定を詰め込まないことが目的。川辺でぼーっとし、森の宿で早めに寝る。静けさの指標が高いスポットだけを集めました。",
   items:[["kawabe-yado","11:00","川辺でぼーっとする"],["local-line","14:00","静かな町をぶらぶら散歩"],["mori-hideaway","16:00","森の宿で何もしない夜"]]},
  {id:"friends", region:"関東近郊", purpose:"友達と", title:"友達と自然で動く、体験多めの週末",
   who:"友達同士・体を動かしてリフレッシュしたい人", days:"1泊2日", guests:3, access:"自転車と徒歩中心",
   desc:"サイクリング、収穫体験、川遊び。休むだけでは物足りない人向けに、笑って動ける体験を中心に組みました。",
   items:[["tanbo-cycling","9:30","田んぼ道をサイクリング"],["hatake-minshuku","15:00","畑で収穫体験と農家ごはん"],["kawabe-yado","翌10:00","川辺で遊んで涼む"]]},
  {id:"daytrip", region:"関東近郊", purpose:"日帰り・予算控えめ", title:"予算控えめ、日帰りで田舎気分",
   who:"まずは気軽に・学生や節約したい週末に", days:"日帰り", guests:2, access:"車なしOK・駅からすぐ",
   desc:"宿泊なしで非日常だけ味わうコース。交通費を除く目安を抑えつつ、田舎ごはんと町歩きでしっかり気分転換できます。",
   items:[["tanbo-cycling","9:30","田んぼ道サイクリング"],["tanada-cafe","12:00","古民家カフェで定食"],["local-line","14:30","無人駅の町を散歩"]]},
  {id:"winter", region:"北陸", purpose:"疲れをリセット", title:"冬の温泉ごもり、雪と囲炉裏の2日間",
   who:"寒い時期に温まりたい人・静かな冬が好きな人", days:"1泊2日", guests:2, access:"雪道注意・送迎があると安心",
   desc:"雪景色と囲炉裏、雪見露天風呂。冬にしか味わえない静けさと温かさに振り切った、季節限定の過ごし方です。",
   items:[["hatake-minshuku","12:00","農家ごはんで温まる"],["yuki-shuraku","15:00","雪の集落と囲炉裏の宿"],["onsen-sato","翌10:00","朝の温泉で締める"]]}
];
let courseFilter = "全部";
let courseRegion = "全部";
function renderCourses(){
  const box = document.getElementById("courseContent");
  if(!box) return;
  const purposes = ["全部", ...new Set(COURSES.map(c => c.purpose))];
  const regions = ["全部", ...new Set(COURSES.map(c => c.region))];
  const list = COURSES.filter(c =>
    (courseFilter === "全部" || c.purpose === courseFilter) &&
    (courseRegion === "全部" || c.region === courseRegion));
  box.innerHTML = `
    <div class="section-head">
      <h2>どんな週末にしたいですか？</h2>
      <p>目的と地域で絞り込んで、予算の目安と移動の負担を見比べられます。気に入ったコースは自分のプランにコピーできます。</p>
    </div>
    <div class="course-filter-group">
      <p class="course-filter-label">目的で探す</p>
      <div class="chip-row course-filters" role="group" aria-label="コースの目的で絞り込む">
        ${purposes.map(p => `<button type="button" class="chip" data-course-filter="${esc(p)}" aria-pressed="${courseFilter===p}">${esc(p)}</button>`).join("")}
      </div>
    </div>
    <div class="course-filter-group">
      <p class="course-filter-label">地域で探す</p>
      <div class="chip-row course-filters" role="group" aria-label="コースの地域で絞り込む">
        ${regions.map(r => `<button type="button" class="chip" data-course-region="${esc(r)}" aria-pressed="${courseRegion===r}">${esc(r)}</button>`).join("")}
      </div>
    </div>
    ${list.length ? "" : `<div class="empty-state"><h2>条件に合うコースがありません</h2><p>目的か地域を「全部」に戻すと見つかりやすくなります。</p></div>`}
    <div class="course-grid">
      ${list.map(course => {
        const spots = course.items.map(([id]) => spotById(id)).filter(Boolean);
        const total = spots.reduce((sum, sp) => sum + sp.price, 0);
        const quiet = Math.round(spots.reduce((sum, sp) => sum + sp.metrics.quiet, 0) / spots.length);
        return `<article class="course-card">
          <div class="course-card-photo"><img src="${spots[0].image}" alt="${esc(spots[0].alt)}" loading="lazy">
            <span class="course-purpose">${esc(course.purpose)}・${esc(course.region)}</span></div>
          <div class="course-card-body">
            <h3>${esc(course.title)}</h3>
            <p class="course-who">${esc(course.who)}</p>
            <p>${esc(course.desc)}</p>
            <ul class="course-meta">
              <li><span>日数</span><strong>${esc(course.days)}</strong></li>
              <li><span>目安（1人）</span><strong>${yen(total)}〜</strong></li>
              <li><span>移動</span><strong>${esc(course.access)}</strong></li>
              <li><span>静けさ</span><strong>${starsHTML(quiet, "静けさ")}</strong></li>
            </ul>
            <ol class="course-route">
              ${course.items.map(([id, time, note]) => { const sp = spotById(id); return sp ? `<li><time>${esc(time)}</time><a href="#/spot/${sp.id}">${esc(sp.name)}</a><span>${esc(note)}</span></li>` : ""; }).join("")}
            </ol>
            <button type="button" class="btn btn--primary course-copy" data-course-copy="${course.id}">このコースを自分のプランにコピー</button>
          </div>
        </article>`;
      }).join("")}
    </div>
    <p class="course-note">料金は各スポットの1人あたり目安の合計で、交通費は含みません。スポットは架空のモデルです。</p>`;
  box.querySelectorAll("[data-course-filter]").forEach(btn => btn.addEventListener("click", () => {
    courseFilter = btn.dataset.courseFilter;
    renderCourses();
  }));
  box.querySelectorAll("[data-course-region]").forEach(btn => btn.addEventListener("click", () => {
    courseRegion = btn.dataset.courseRegion;
    renderCourses();
  }));
  box.querySelectorAll("[data-course-copy]").forEach(btn => btn.addEventListener("click", () => {
    const course = COURSES.find(c => c.id === btn.dataset.courseCopy);
    if(!course) return;
    planDraft = {title: course.title, date: planDraft.date || "", guests: course.guests, memo: course.desc,
      items: course.items.map(([spotId, time, note]) => ({spotId, time: /^\d{1,2}:\d{2}$/.test(time) ? time.padStart(5, "0") : "", note}))};
    savePlanDraft();
    location.hash = "#/favorites";
    showToast("コースを自分のプランにコピーしました");
  }));
  observeReveals(box);
}

/* お気に入り・予約履歴 */
function renderFavorites(){
  const grid = document.getElementById("favoritesGrid");
  const empty = document.getElementById("favoritesEmpty");
  const list = favorites.map(spotById).filter(Boolean);
  grid.innerHTML = list.map(spotCardHTML).join("");
  grid.hidden = list.length === 0;
  empty.hidden = list.length > 0;
  bindFavButtons(grid);
  observeReveals(grid);
  renderPlanner();

  const reservations = loadJSON("yurariReservations", []);
  const history = document.getElementById("reservationHistory");
  if(reservations.length){
    history.innerHTML = "<h2 style='margin-top:3rem'>予約デモの履歴</h2>" + reservations.slice().reverse().map(r => `
      <div class="history-card">
        <strong>${esc(r.spotName)}</strong>（${esc(r.planName)}）<br>
        ${formatDateJP(r.date)}・${r.guests}人・合計 ${yen(r.total)}<br>
        <span style="color:var(--deep-sage)">予約番号（デモ用）：${esc(r.number)}</span>
      </div>`).join("");
  }else{
    history.innerHTML = "";
  }
}

/* 予約デモ */
function startBooking(spotId, planId, date){
  const spot = spotById(spotId);
  booking = {
    step:1, spotId, planId: planId || spot.plans[0].id,
    date: date || state.date || "", guests: state.guests || 2,
    days: state.days && spot.days.includes(state.days) ? state.days : spot.days[0],
    name:"", email:"", note:"", number:""
  };
}
function bookingSpot(){ return spotById(booking.spotId); }
function bookingPlan(){ return bookingSpot().plans.find(p => p.id === booking.planId) || bookingSpot().plans[0]; }
function nightsFactor(days){ return days === "2泊以上" ? 2 : 1; }
function bookingTotal(){ return bookingPlan().price * booking.guests * nightsFactor(booking.days); }

function renderBooking(){
  const container = document.getElementById("bookingContent");
  if(!booking){
    container.innerHTML = `<div class="empty-state"><h1>予約デモ</h1>
      <p>まず旅先を選んでから、予約デモに進んでください。</p>
      <a class="btn btn--primary" href="#/search">旅先を探す</a></div>`;
    return;
  }
  const spot = bookingSpot();
  const plan = bookingPlan();
  const stepNames = ["日程・人数","プラン","入力","確認・完了"];
  const stepsHTML = stepNames.map((name, i) => {
    const n = i + 1;
    const cls = n === booking.step ? 'aria-current="step"' : (n < booking.step ? 'class="done"' : "");
    return `<li ${cls}>${n}. ${name}</li>`;
  }).join("");

  let body = "";
  if(booking.step === 1){
    body = `
      <h2>日程と人数を選んでください</h2>
      <div class="form-grid">
        <label class="form-field" data-field="date">出発日（必須）
          <input type="date" id="bkDate" min="${todayISO()}" value="${esc(booking.date)}">
          <span class="field-error">今日以降の日付を選んでください。</span>
        </label>
        <label class="form-field" data-field="guests">人数
          <select id="bkGuests">${[1,2,3,4,5,6].map(n => `<option value="${n}" ${booking.guests===n?"selected":""}>${n}人</option>`).join("")}</select>
        </label>
        <label class="form-field" data-field="days">日数
          <select id="bkDays">${spot.days.map(d => `<option value="${d}" ${booking.days===d?"selected":""}>${d}</option>`).join("")}</select>
          <span class="hint">2泊以上の場合は、料金を2泊分で計算します。</span>
        </label>
      </div>
      <div class="booking-actions">
        <a class="btn btn--ghost" href="#/spot/${spot.id}">詳細に戻る</a>
        <button type="button" class="btn btn--primary" id="bkNext">プラン選択へ</button>
      </div>`;
  }else if(booking.step === 2){
    body = `
      <h2>プランを選んでください</h2>
      <div class="plan-choice" role="radiogroup" aria-label="プラン選択">
        ${spot.plans.map(p => `
          <label class="plan-option">
            <input type="radio" name="bkPlan" value="${p.id}" ${booking.planId===p.id?"checked":""}>
            <span><strong>${esc(p.name)}</strong><br>${esc(p.desc)}</span>
            <span class="plan-price">1人 ${yen(p.price)}</span>
          </label>`).join("")}
      </div>
      <div class="booking-actions">
        <button type="button" class="btn btn--ghost" id="bkBack">戻る</button>
        <button type="button" class="btn btn--primary" id="bkNext">入力へ進む</button>
      </div>`;
  }else if(booking.step === 3){
    body = `
      <h2>予約者情報を入力してください</h2>
      <p style="color:var(--deep-sage)">デモのため、入力内容が外部に送信されることはありません。</p>
      <div class="form-grid">
        <label class="form-field" data-field="name">お名前（必須）
          <input type="text" id="bkName" autocomplete="name" value="${esc(booking.name)}" placeholder="例：山田 はな">
          <span class="field-error">お名前を入力してください。</span>
        </label>
        <label class="form-field" data-field="email">メールアドレス（必須）
          <input type="email" id="bkEmail" autocomplete="email" value="${esc(booking.email)}" placeholder="例：hana@example.com">
          <span class="field-error">メールアドレスの形式を確認してください。</span>
        </label>
      </div>
      <label class="form-field" style="margin-top:1rem">備考（任意）
        <textarea id="bkNote" placeholder="到着予定時刻や、気になることがあればどうぞ">${esc(booking.note)}</textarea>
      </label>
      <div class="booking-actions">
        <button type="button" class="btn btn--ghost" id="bkBack">戻る</button>
        <button type="button" class="btn btn--primary" id="bkNext">確認画面へ</button>
      </div>`;
  }else if(booking.step === 4 && !booking.number){
    body = `
      <h2>内容を確認してください</h2>
      <dl class="confirm-list">
        <div><dt>旅先</dt><dd>${esc(spot.name)}（${esc(spot.area)}）</dd></div>
        <div><dt>プラン</dt><dd>${esc(plan.name)}</dd></div>
        <div><dt>日程</dt><dd>${formatDateJP(booking.date)}・${esc(booking.days)}</dd></div>
        <div><dt>人数</dt><dd>${booking.guests}人</dd></div>
        <div><dt>お名前</dt><dd>${esc(booking.name)}</dd></div>
        <div><dt>メールアドレス</dt><dd>${esc(booking.email)}</dd></div>
        ${booking.note ? `<div><dt>備考</dt><dd>${esc(booking.note)}</dd></div>` : ""}
        <div><dt>合計（目安）</dt><dd><strong>${yen(bookingTotal())}</strong></dd></div>
      </dl>
      <p class="demo-note" style="margin-top:1.2rem">これはポートフォリオ用の予約デモです。ボタンを押しても、実際の予約や決済は行われません。</p>
      <div class="booking-actions">
        <button type="button" class="btn btn--ghost" id="bkBack">戻る</button>
        <button type="button" class="btn btn--primary" id="bkConfirm">デモ予約を確定する</button>
      </div>`;
  }else{
    body = `
      <div class="complete-box">
        <div class="complete-mark" aria-hidden="true">✓</div>
        <h2>予約デモが完了しました</h2>
        <p>ありがとうございます、${esc(booking.name)}さん。<br>
        ${esc(spot.name)}（${esc(plan.name)}）<br>
        ${formatDateJP(booking.date)}・${esc(booking.days)}・${booking.guests}人・合計 ${yen(bookingTotal())}</p>
        <p class="reservation-number">予約番号（デモ用）：${esc(booking.number)}</p>
        <p class="demo-note">実際の予約・決済は行われていません。予約内容はこの端末のブラウザに保存され、お気に入りページで確認できます。</p>
        <div class="booking-actions">
          <a class="btn btn--ghost" href="#/favorites">お気に入り・履歴を見る</a>
          <a class="btn btn--primary" href="#/search">ほかの旅先も探す</a>
        </div>
      </div>`;
  }

  container.innerHTML = `
    <div class="booking-head">
      <h1>予約デモ</h1>
      <p class="demo-note">ポートフォリオ用のデモ画面です。実際の予約・決済は行われず、入力内容が外部に送信されることもありません。</p>
      <ol class="steps">${stepsHTML}</ol>
    </div>
    <div class="booking-layout">
      <div class="booking-card">${body}</div>
      <aside class="summary-card" aria-label="予約内容のまとめ">
        <img src="${spot.image}" alt="${esc(spot.alt)}">
        <h2>${esc(spot.name)}</h2>
        <p style="margin:.3rem 0 0;opacity:.92">${esc(spot.area)}</p>
        <ul class="summary-list">
          <li><span>プラン</span><span>${esc(plan.name)}</span></li>
          <li><span>日程</span><span>${booking.date ? formatDateJP(booking.date) : "未定"}</span></li>
          <li><span>日数</span><span>${esc(booking.days)}</span></li>
          <li><span>人数</span><span>${booking.guests}人</span></li>
          <li><span>1人あたり</span><span>${yen(plan.price)}</span></li>
        </ul>
        <div class="summary-total"><span>合計（目安）</span><strong>${yen(bookingTotal())}</strong></div>
      </aside>
    </div>`;

  const back = container.querySelector("#bkBack");
  if(back) back.addEventListener("click", () => { booking.step--; renderBooking(); window.scrollTo({top:0}); });

  const next = container.querySelector("#bkNext");
  if(next) next.addEventListener("click", () => {
    if(booking.step === 1){
      const dateInput = container.querySelector("#bkDate");
      booking.date = dateInput.value;
      booking.guests = Number(container.querySelector("#bkGuests").value);
      booking.days = container.querySelector("#bkDays").value;
      const field = container.querySelector('[data-field="date"]');
      if(!booking.date || booking.date < todayISO()){
        field.classList.add("has-error");
        dateInput.focus();
        return;
      }
      field.classList.remove("has-error");
    }else if(booking.step === 2){
      const chosen = container.querySelector('input[name="bkPlan"]:checked');
      if(chosen) booking.planId = chosen.value;
    }else if(booking.step === 3){
      booking.name = container.querySelector("#bkName").value.trim();
      booking.email = container.querySelector("#bkEmail").value.trim();
      booking.note = container.querySelector("#bkNote").value.trim();
      let valid = true;
      const nameField = container.querySelector('[data-field="name"]');
      const emailField = container.querySelector('[data-field="email"]');
      nameField.classList.toggle("has-error", !booking.name);
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(booking.email);
      emailField.classList.toggle("has-error", !emailOk);
      if(!booking.name){ container.querySelector("#bkName").focus(); valid = false; }
      else if(!emailOk){ container.querySelector("#bkEmail").focus(); valid = false; }
      if(!valid) return;
    }
    booking.step++;
    renderBooking();
    window.scrollTo({top:0});
  });

  const confirm = container.querySelector("#bkConfirm");
  if(confirm) confirm.addEventListener("click", () => {
    const rand = Math.random().toString(36).slice(2,6).toUpperCase();
    booking.number = "YR-" + booking.date.replace(/-/g,"") + "-" + rand;
    const reservations = loadJSON("yurariReservations", []);
    reservations.push({
      number:booking.number, spotId:spot.id, spotName:spot.name, planName:plan.name,
      date:booking.date, days:booking.days, guests:booking.guests,
      total:bookingTotal(), name:booking.name
    });
    saveJSON("yurariReservations", reservations);
    renderBooking();
    window.scrollTo({top:0});
    showToast("予約デモが完了しました");
  });

  /* ステップ1・2の変更をサマリーへ即時反映 */
  container.querySelectorAll("#bkDate,#bkGuests,#bkDays").forEach(input => {
    input.addEventListener("change", () => {
      booking.date = container.querySelector("#bkDate").value;
      booking.guests = Number(container.querySelector("#bkGuests").value);
      booking.days = container.querySelector("#bkDays").value;
      renderBooking();
    });
  });
  container.querySelectorAll('input[name="bkPlan"]').forEach(radio => {
    radio.addEventListener("change", () => { booking.planId = radio.value; renderBooking(); });
  });
}

/* 画面切替（URLハッシュ） */
function currentView(){
  const hash = location.hash || "#/";
  if(hash.startsWith("#/search")) return "search";
  if(hash.startsWith("#/spot/")) return "detail";
  if(hash.startsWith("#/course")) return "course";
  if(hash.startsWith("#/season/")) return "season";
  if(hash.startsWith("#/favorites")) return "favorites";
  if(hash.startsWith("#/booking")) return "booking";
  return "home";
}
function route(){
  const view = currentView();
  const hash = location.hash || "#/";
  ["home","search","detail","course","season","favorites","booking"].forEach(name => {
    document.getElementById("view-" + name).hidden = name !== view;
  });
  document.body.dataset.view = view;
  document.querySelectorAll("[data-nav]").forEach(link => {
    if(link.dataset.nav === view) link.setAttribute("aria-current","page");
    else link.removeAttribute("aria-current");
  });
  if(view === "search") renderResults();
  if(view === "detail") renderDetail(decodeURIComponent(hash.replace("#/spot/","")));
  if(view === "course") renderCourses();
  if(view === "season") renderSeason(decodeURIComponent(hash.replace("#/season/","")));
  if(view === "favorites") renderFavorites();
  if(view === "booking") renderBooking();
  window.scrollTo({top:0});
  observeReveals(document);
}

/* スクロールでのフェードイン */
let revealObserver = null;
function observeReveals(root){
  const targets = root.querySelectorAll(".reveal:not(.is-visible)");
  if(!("IntersectionObserver" in window) ||
     window.matchMedia("(prefers-reduced-motion: reduce)").matches){
    targets.forEach(el => el.classList.add("is-visible"));
    return;
  }
  if(!revealObserver){
    revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if(entry.isIntersecting){
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, {threshold:.12});
  }
  targets.forEach(el => revealObserver.observe(el));
}

/* 初期化 */
function init(){
  const homeSearch = document.getElementById("homeSearch");
  homeSearch.innerHTML = searchFormHTML("home");
  bindSearchForm(homeSearch, () => {
    if(currentView() === "search") renderResults();
    else location.hash = "#/search";
  });

  const searchForm = document.getElementById("searchForm");
  searchForm.innerHTML = searchFormHTML("search");
  bindSearchForm(searchForm, () => renderResults());

  document.getElementById("sortSelect").addEventListener("change", e => {
    state.sort = e.target.value;
    renderResults();
  });
  document.getElementById("resetFiltersBtn").addEventListener("click", resetFilters);

  renderHome();
(function initHeroExcitement(){
  const badge = document.getElementById("weekendBadge");
  if (badge) {
    const day = new Date().getDay();
    const untilSat = (6 - day + 7) % 7;
    badge.textContent = untilSat === 0 ? "今日は土曜日。週末の旅に出かけよう" :
      untilSat === 1 ? "明日は土曜日。週末の旅を計画しよう" :
      `週末まであと${untilSat}日。旅の計画を立てよう`;
  }
  const backBtn = document.getElementById("backToTop");
  if (backBtn) {
    window.addEventListener("scroll", () => { backBtn.hidden = window.scrollY < 600; }, {passive:true});
    backBtn.addEventListener("click", () => window.scrollTo({top:0, behavior:"smooth"}));
  }
  document.querySelectorAll("[data-hero-activity]").forEach(btn => {
    btn.addEventListener("click", () => {
      state.activities = new Set([btn.dataset.heroActivity]);
      refreshSearchForms();
      location.hash = "#/search";
    });
  });
})();
  updateFavCount();
  window.addEventListener("hashchange", route);
  route();
}
document.addEventListener("DOMContentLoaded", init);
