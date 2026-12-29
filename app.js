{
const $ = (s, w = document) => w.querySelector(s), $$ = (s, w = document) => [...w.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const zh = (s, tag = "span", k = "") => `<${tag} lang="zh-Hant" class="zh ${k}">${esc(s)}</${tag}>`;
const DATEN = window.MAERCHEN || {}, BILD = window.BILD;

/* ---------- Startseite: Reihenfolge und Fragen hier ändern ---------- */
const KURS = [
  { id: "rotkaeppchen", t: "Rotkäppchen", z: "小紅帽", b: "kappe", f: "Wem kann ich vertrauen?", fz: "我可以相信誰？" },
  { id: "dornroeschen", t: "Dornröschen", z: "睡美人（玫瑰公主）", b: "rose", f: "Kann man Kinder vor allem schützen?", fz: "父母能保護孩子不受任何傷害嗎？" },
  { id: "fitchers-vogel", t: "Fitchers Vogel", z: "費切爾的怪鳥", b: "ei", f: "Eine Tür ist verboten. Machst du sie auf?", fz: "有一扇門不准打開。你會打開嗎？" },
  { id: "der-arme-und-der-reiche", t: "Der Arme und der Reiche", z: "窮人與富人", b: "haus", f: "Was wünschst du dir wirklich?", fz: "如果有三個願望，你真正想要的是什麼？" },
  { id: "hans-im-glueck", t: "Hans im Glück", z: "幸運的漢斯", b: "gold", f: "Macht Besitz glücklich – oder macht er das Leben schwer?", fz: "擁有東西讓人快樂，還是讓人生變得沉重？" },
  { id: "die-bremer-stadtmusikanten", t: "Die Bremer Stadtmusikanten", z: "布萊梅的城市樂手", b: "hahn", f: "Kann man auch im Alter neu anfangen?", fz: "老了、沒有用了，還能重新開始嗎？" },
  { id: "die-kluge-else", t: "Die kluge Else", z: "聰明的愛爾莎", b: "krug", f: "Warum haben wir Angst vor Dingen, die noch nicht passiert sind?", fz: "為什麼我們會害怕還沒發生的事？" },
  { id: "der-blonde-eckbert", kunst: true, t: "Der blonde Eckbert", z: "金髮的艾克貝特", von: "Ludwig Tieck, 1797", b: "vogel", f: "Kann man vor seiner Vergangenheit weglaufen?", fz: "人能逃離自己的過去嗎？" }
];
const zeile = m => {
  const da = !!DATEN[m.id];
  return `<li class="${da ? "fertig" : ""}">${BILD[m.b]}<div><h3>${da ? `<a href="#${m.id}">${esc(m.t)}</a>` : esc(m.t)}</h3><p class="n"><span lang="zh-Hant">${esc(m.z)}</span>${m.von ? " · " + esc(m.von) : ""}</p></div>
  <div class="q"><p class="f">${esc(m.f)}</p>${zh(m.fz, "p")}</div><span class="stand">${da ? `Lesen <span lang="zh-Hant">開始閱讀</span>` : `<span lang="zh-Hant">準備中</span>`}</span></li>`;
};
$("#held-start").insertAdjacentHTML("afterbegin", BILD.wald);
$("#liste").innerHTML = KURS.filter(m => !m.kunst).map(zeile).join("");
$("#liste-kunst").innerHTML = KURS.filter(m => m.kunst).map(zeile).join("");

/* ---------- Speicher: nur im Browser der Leserin / des Lesers ---------- */
let M = null, ID = "", S = null, G = new Map();
const laden = id => { try { return JSON.parse(localStorage.getItem("mk:" + id)) || {}; } catch { return {}; } };
const sichern = () => { try { localStorage.setItem("mk:" + ID, JSON.stringify({ ...S, gesehen: [...S.gesehen], stern: [...S.stern], gelesen: [...S.gelesen] })); } catch {} };

/* ---------- Schreibung und Textaufbau ---------- */
let schreibRx = null;
const neu = t => schreibRx ? t.replace(schreibRx, m => M.schreibung[m]) : t;
const form = t => S.alt ? t : neu(t);
const nurText = o => neu(o.replace(/\[([^\]#]+)#\w+\]/g, "$1").replace(/~/g, ""));
const absatz = o => o.split("\n").map(z => {
  const vers = z.startsWith("~");
  const h = z.replace(/^~/, "").split(/(\[[^\]]+\])/).map(p => {
    const m = p.match(/^\[([^\]#]+)#(\w+)\]$/);
    return m ? `<span role="button" tabindex="0" class="w ${G.get(m[2]).typ}${S.gesehen.has(m[2]) ? " gesehen" : ""}" data-w="${m[2]}">${esc(form(m[1]))}</span>` : esc(form(p));
  }).join("");
  return vers ? `<span class="vers">${h}</span>` : h + " ";
}).join("");

/* ---------- Vorlesen ---------- */
const kannReden = "speechSynthesis" in window;
let redeNr = 0, reden = [];
/* Natürliche Stimmen zuerst; Spaßstimmen von Apple und einfache Stimmen zuletzt */
const guete = v => (/natural/i.test(v.name) ? 50 : /premium/i.test(v.name) ? 40 : /enhanced|erweitert|siri/i.test(v.name) ? 30 : /google/i.test(v.name) ? 20 : /^(eddy|flo|grandma|grandpa|oma|opa|reed|rocko|sandy|shelley)\b/i.test(v.name) ? 0 : 10) + (/^de[-_]DE/i.test(v.lang) ? 5 : 0);
const deStimmen = () => kannReden ? speechSynthesis.getVoices().filter(v => /^de(?:[-_]|$)/i.test(v.lang)).sort((a, b) => guete(b) - guete(a)) : [];
const gewaehlt = () => { try { return localStorage.getItem("mk:stimme2") || ""; } catch { return ""; } };
const deStimme = () => { const L = deStimmen(), g = gewaehlt(); return L.find(v => v.voiceURI === g) || L[0]; };
/* Aufnahme mit echter Stimme: Vorgabe, wenn es eine gibt und niemand eine Computerstimme gewählt hat */
const AUFN = window.AUFNAHME || {};
let ton = null, tonTakt = 0, tonFehlt = false;
const aufnahme = () => { const g = gewaehlt(); return AUFN[ID] && !tonFehlt && (!g || g === "aufnahme" || !deStimmen().some(v => v.voiceURI === g)) ? AUFN[ID] : null; };
const markiere = n => $$(".abs").forEach(a => { const an = +a.dataset.n === n; a.classList.toggle("liest", an); $("[data-hoer]", a).textContent = an ? "■ Stopp 停止" : "▶ Anhören 聽"; });
const spiele = (n, ganz, ersatz) => {
  still(); const nr = redeNr, A = AUFN[ID], ab = A.ab[n - 1], bis = ganz ? A.ende : (A.ab[n] ?? A.ende) - .1;
  const src = `audio/${ID}.mp3`;
  if (!ton || ton.dataset.src !== src) { ton = new Audio(); ton.preload = "auto"; ton.dataset.src = src; ton.src = src; }
  const t = ton; let bereit = false;
  const los = () => { if (nr !== redeNr) return; t.currentTime = ab; bereit = true; };
  const fehler = () => { if (nr !== redeNr) return; tonFehlt = true; ton = null; still(); stimmenListe(); ersatz(); };
  t.onerror = fehler; t.onended = () => { if (nr === redeNr) still(); };
  t.defaultPlaybackRate = t.playbackRate = S.langsam ? .8 : 1; t.preservesPitch = true;
  if (t.readyState) los(); else t.onloadedmetadata = los;
  const pruefe = () => {
    if (nr !== redeNr || !bereit || t.seeking) return;
    if (t.currentTime >= bis) return still();
    if (ganz) { let k = 1; while (k < A.ab.length && t.currentTime >= A.ab[k]) k++; if (!$(`#a${k}`).classList.contains("liest")) markiere(k); }
  };
  t.ontimeupdate = pruefe; tonTakt = setInterval(pruefe, 40);
  markiere(n); if (ganz) $("[data-ganz]").textContent = "■ Stopp 停止";
  t.play().catch(f => { if (f.name === "NotAllowedError") { if (nr === redeNr) still(); } else if (f.name !== "AbortError") fehler(); });
};
const stimmenListe = () => {
  const s = $("#stimme"); if (!s) return;
  const L = deStimmen(), v = deStimme(), A = aufnahme();
  s.innerHTML = (AUFN[ID] && !tonFehlt ? `<option value="aufnahme"${A ? " selected" : ""}>真人朗讀 · ${esc(AUFN[ID].von)}</option>` : "") + L.map(x => `<option value="${esc(x.voiceURI)}"${!A && x === v ? " selected" : ""}>${esc(x.name.replace(/^Microsoft /, "").replace(/ Online/, "").replace(/ - .*$/, ""))}${guete(x) >= 30 ? " ★" : ""}</option>`).join("");
  $("#stimmwahl").hidden = !s.options.length;
  $("[data-ganz]").hidden = $("#aufn-hinweis").hidden = !A; $("[data-probe]").hidden = $("#edge-hinweis").hidden = !!A;
};
if (kannReden) { speechSynthesis.getVoices(); speechSynthesis.addEventListener?.("voiceschanged", stimmenListe); }
/* Grimms setzen vor wörtlicher Rede oft kein Zeichen: fürs Sprechen eine Pause ergänzen */
const sprechtext = t => t
  .replace(/([A-Za-zÄÖÜäöüß])\s+(?=[»›])/g, "$1: ")
  .replace(/([.!?])([«‹]+)\s*[,.;]/g, "$1$2")
  .replace(/([A-Za-zÄÖÜäöüß])([«‹]+)(?=\s+[a-zäöü])/g, "$1$2,")
  .replace(/[»«›‹]/g, "").replace(/\s+/g, " ").trim();
/* Ganze Sätze zusammen sprechen. Google-Stimmen brechen nach etwa 15 Sekunden ab, darum dort kürzer. */
const packen = (L, max) => L.reduce((r, x) => { if (r.length && (r.at(-1) + x).length <= max) r[r.length - 1] += x; else r.push(x); return r; }, []);
const teilen = (t, max, stufen) => t.length <= max || !stufen.length ? [t] : packen((t.match(stufen[0]) || [t]).flatMap(x => teilen(x, max, stufen.slice(1))), max);
const stuecke = (text, max) => teilen(text, max, [/[^.!?]+(?:[.!?]+\s*|$)/g, /[^;:]+(?:[;:]+\s*|$)/g, /[^,–]+(?:[,–]+\s*|$)/g]).map(t => t.trim()).filter(Boolean);
const still = () => { redeNr++; reden = []; if (kannReden) speechSynthesis.cancel(); clearInterval(tonTakt); if (ton) ton.pause(); markiere(0); const g = $("[data-ganz]"); if (g) g.innerHTML = GANZ; };
const rede = (text, fertig = () => {}) => {
  still(); const nr = redeNr;
  if (!kannReden) return false;
  const v = deStimme();
  if (!v && speechSynthesis.getVoices().length) return false;
  const google = v && /google/i.test(v.name), natur = v && guete(v) >= 30;
  const ende = () => { if (nr === redeNr) fertig(); };
  reden = stuecke(sprechtext(text), google ? (S.langsam ? 110 : 160) : 600).map(t => {
    const u = new SpeechSynthesisUtterance(t);
    u.lang = v ? v.lang.replace("_", "-") : "de-DE"; if (v) u.voice = v;
    u.rate = S.langsam ? (natur ? .7 : .62) : (natur ? .92 : .85);
    u.onerror = ende;
    return u;
  });
  if (!reden.length) return false;
  reden.at(-1).onend = ende;
  reden.forEach(u => speechSynthesis.speak(u));
  return true;
};
const GANZ = `▶ Ganzes Märchen <span lang="zh-Hant">聽全文</span>`;
const KEINESTIMME = "這個瀏覽器沒有德語語音。請改用 Chrome、Edge 或 Safari，或在系統設定加入德語語音。";

/* ---------- Leseseite ---------- */
const dingBei = n => [...M.kette].reverse().find(k => k.ab <= n);
const stelle = n => `<button class="verweis" data-zu="${n}">Abschnitt ${n} <span lang="zh-Hant">看原文</span></button>`;
const kopf = (de, z) => `<h3>${esc(de)} <span lang="zh-Hant">${esc(z)}</span></h3>`;

function baue(id) {
  M = DATEN[id]; ID = id;
  const r = laden(id);
  S = { alt: false, zeig: true, ohneZh: false, langsam: false, letzter: 0, ...r, gesehen: new Set(r.gesehen), stern: new Set(r.stern), gelesen: new Set(r.gelesen) };
  G = new Map(M.glossar.trim().split("\n").map(z => { const [i, typ, w, g, de, z2] = z.split("|"); return [i, { typ, w, g, de, zh: z2 }]; }));
  const wb = Object.keys(M.schreibung).sort((a, b) => b.length - a.length);
  schreibRx = new RegExp(`(?<![A-Za-zÄÖÜäöüß])(?:${wb.join("|")})(?![A-Za-zÄÖÜäöüß])`, "g");
  const v = M.vorher;

  $("#lesen").innerHTML = `
  <header class="held hans ${M.hell ? "nacht" : ""}" data-szene="${M.bild}">${BILD[M.bild]}<div class="held-text"><a class="zurueck" href="#maerchen">← Alle Märchen  <span lang="zh-Hant">回首頁</span></a>
    <h1>${esc(M.titel)}</h1>${zh(M.zh, "p")}<p>${esc(M.frage.de)}</p><p lang="zh-Hant" style="margin-top:2px">${esc(M.frage.zh)}</p></div></header>
  <nav class="sprung" aria-label="Seite">${[["vorher", "Vor dem Lesen", "讀前"], ["text", "Der Text", "原文"], ["glossar", "Glossar", "生詞表"]].map(x => `<button data-hin="${x[0]}">${x[1]} <span lang="zh-Hant">${x[2]}</span></button>`).join("")}</nav>

  <section class="band" id="t-vorher"><h2>Vor dem Lesen <span lang="zh-Hant">讀前</span></h2>
    <ol class="kette" aria-label="${esc(M.kettenname || "")}">${M.kette.map(k => `<li><button data-zu="${k.ab}">${BILD[k.ding]}${esc(k.de)}<small lang="zh-Hant">${esc(k.zh)}</small></button></li>`).join("")}</ol>
    <div class="spalten">
      <div>${kopf("Fragen an dich", "先想一想")}<ol class="fragen">${v.fragen.map(f => `<li>${esc(f.de)}${zh(f.zh)}<span class="hilfe">${esc(f.hilfe)}</span></li>`).join("")}</ol></div>
      <div>${kopf("Das musst du wissen", "背景知識")}${v.hintergrund.map(h => `<p>${esc(h.de)}<br>${zh(h.zh)}</p>`).join("")}</div>
      <div>${kopf("Zwölf wichtige Wörter", "十二個關鍵詞")}<p class="zh" lang="zh-Hant">點一下看解釋。先認識這些字，讀起來會輕鬆很多。</p><ul class="woerter">${v.schluesselwoerter.map(w => `<li><button class="chip${S.gesehen.has(w) ? " gesehen" : ""}" data-w="${w}">${esc(G.get(w).w)}</button></li>`).join("")}</ul></div>
      <div>${kopf(v.anrede.t || "Achtung: „Ihr“", v.anrede.tz || "注意稱呼")}<p>${esc(v.anrede.de)}<br>${zh(v.anrede.zh)}</p></div>
      <div style="grid-column:1/-1">${kopf("Verben im Präteritum", "過去式動詞")}<p>${esc(v.formen.de)}<br>${zh(v.formen.zh)}</p><div class="formen">${v.formen.liste.map(f => `<div><b>${esc(f[0])}</b> ← ${esc(f[1])} ${zh(f[2])}</div>`).join("")}</div></div>
    </div></section>

  <div class="leiste"><div><div class="hat" id="hat"></div>
    <div class="topf" title="Angeklickte Wörter 點過的生詞"><svg viewBox="0 0 30 30" aria-hidden="true"><defs><clipPath id="tp"><path d="M4 11H26L23.5 25a2 2 0 0 1-2 1.5H8.500a2 2 0 0 1-2-1.500Z"/></clipPath></defs><rect id="fuell" x="4" y="27" width="22" height="0" fill="#f0b323" clip-path="url(#tp)"/><path d="M2.500 11H27.500M4 11l2.500 14a2 2 0 0 0 2 1.500h13a2 2 0 0 0 2-1.500L26 11" fill="none" stroke="#fff" stroke-width="1.600" stroke-linecap="round"/></svg><b><span class="z2" id="zahl"></span></b><span lang="zh-Hant">／${G.size} 個生詞</span></div>
    <button data-schalt="zeig"><i>Markierung</i> <span lang="zh-Hant">底線</span></button><button data-schalt="ohneZh" data-um="1"><span lang="zh-Hant">中文</span></button><button data-schalt="alt"><i>Alte Schreibung</i> <span lang="zh-Hant">舊拼法</span></button><button data-schalt="langsam"><i>Langsam</i> <span lang="zh-Hant">慢速</span></button></div></div>

  <section class="band" id="t-text"><h2>Der Text <span lang="zh-Hant">原文</span></h2>
    <p class="lead" style="margin-bottom:0" lang="zh-Hant">點選畫底線的字，就會出現德文和中文解釋。同一組的字（例如 <span lang="de">stieg … ab</span>）會一起亮起來。</p>
    <p class="legende zeig"><span><span class="w w-">Wort</span> <span lang="zh-Hant">生詞</span></span><span><span class="w f">Falle</span> <span lang="zh-Hant">容易誤解的字</span></span><span><span class="w a">alte Form</span> <span lang="zh-Hant">舊用法</span></span></p>
    <p class="stimmwahl" id="stimmwahl" hidden><label for="stimme">Stimme <span lang="zh-Hant">朗讀聲音</span></label> <select id="stimme"></select> <button class="knopf" data-ganz hidden>${GANZ}</button><button class="knopf" data-probe>▶ Probe <span lang="zh-Hant">試聽</span></button> <span id="edge-hinweis" lang="zh-Hant">有 ★ 的聲音比較自然；用 Edge 瀏覽器通常最好聽。</span><span id="aufn-hinweis" lang="zh-Hant" hidden>錄音來自 <a href="https://librivox.org/kinder-und-hausmaerchen-by-jacob-wilhelm-grimm-2/" target="_blank" rel="noopener">LibriVox</a>（公版），用的是格林童話的另一個版本，有些字句和這裡的原文不同。</span></p>
    <button class="knopf voll" id="weiter" style="margin-top:16px" hidden></button>
    ${M.abschnitte.map((a, i) => `<article class="abs" id="a${i + 1}" data-n="${i + 1}"><div class="nr">${i + 1}${BILD[dingBei(i + 1).ding]}</div>
      <div><h3>${esc(a.t)} <span lang="zh-Hant">${esc(a.tz)}</span></h3><p class="o"></p></div>
      <div class="rand"><button class="knopf" data-hoer="${i + 1}">▶ Anhören 聽</button><button class="knopf" data-gelesen="${i + 1}" aria-pressed="${S.gelesen.has(i + 1)}">✓ Gelesen <span lang="zh-Hant">讀完了</span></button>
      <details><summary lang="zh-Hant">讀完再看：大意</summary>${zh(a.z, "p")}</details></div></article>`).join("")}
    <p class="lead" style="margin:20px auto 0">${esc(M.quelle)} <span lang="zh-Hant">分段與小標題是為了課堂閱讀而加的。預設只把拼法改成今天的寫法，用字沒有更動。</span></p></section>

  <section class="band" id="t-glossar" style="background:var(--flaeche)"><h2>Glossar <span lang="zh-Hant">生詞表</span></h2>
    <input id="suche" type="search" placeholder="Suchen 搜尋德文或中文" aria-label="Glossar durchsuchen"> <button class="knopf" data-nurstern aria-pressed="false">★ <span lang="zh-Hant">我記下的</span></button><details id="gl-auf"><summary>Alle ${G.size} Einträge <span lang="zh-Hant">　展開全部生詞</span></summary><div class="gl" id="gl"></div></details></section>
  <footer class="band fuss"><p><a href="#maerchen">← Alle Märchen <span lang="zh-Hant">回首頁</span></a></p></footer>`;

  zeichneText(); schalter(); topf(); glossar(""); hatJetzt(1);
  const w = $("#weiter"); if (S.letzter > 1) { w.hidden = false; w.dataset.zu = S.letzter; w.innerHTML = `Weiter bei Abschnitt ${S.letzter} <span lang="zh-Hant">繼續上次的進度</span>`; }
  nurStern = false; stimmenListe(); scrollen();
}
const zeichneText = () => $$(".abs").forEach(a => $(".o", a).innerHTML = absatz(M.abschnitte[a.dataset.n - 1].o));
const schalter = () => { $("#t-text").classList.toggle("zeig", S.zeig); $$("[data-schalt]").forEach(b => b.setAttribute("aria-pressed", b.dataset.um ? !S[b.dataset.schalt] : !!S[b.dataset.schalt])); };
const topf = () => { const r = S.gesehen.size / G.size, h = 15.5 * r; $("#fuell").setAttribute("y", 26.5 - h); $("#fuell").setAttribute("height", h); $("#zahl").textContent = S.gesehen.size; };
let hatNr = 0;
const hatJetzt = n => { if (hatNr === n && $("#hat").innerHTML) return; hatNr = n; const d = dingBei(n); $("#hat").innerHTML = `${BILD[d.ding]}<span>${esc(d.de)}<small>${esc(M.kettenname || "")} · Abschnitt ${n} / ${M.abschnitte.length}</small></span>`; };
let takt = 0;
const scrollen = () => { takt = 0; if (!M || $("#lesen").hidden) return; let n = 1; for (const a of $$(".abs")) if (a.getBoundingClientRect().top < innerHeight * .4) n = +a.dataset.n; hatJetzt(n); };
addEventListener("scroll", () => { if (!takt) takt = requestAnimationFrame(scrollen); }, { passive: true });

/* ---------- Wortkarte ---------- */
const karte = $("#karte"); let ausloeser = null;
const TYP = { w: "Wort <span lang='zh-Hant'>生詞</span>", f: "<b>Falle</b> <span lang='zh-Hant'>容易誤解</span>", a: "<b>Alte Form</b> <span lang='zh-Hant'>舊用法</span>" };
function zu() { karte.hidden = true; $$(".w.aktiv").forEach(x => x.classList.remove("aktiv")); }
function zeige(id, el) {
  zu(); const e = G.get(id); ausloeser = el;
  karte.className = e.typ;
  karte.innerHTML = `<button class="zu" data-zuk aria-label="Schließen">×</button><p class="art">${TYP[e.typ]}</p><h3>${esc(e.w)}</h3><p class="g">${esc(e.g)}</p><p class="de">${esc(e.de)}</p>
    ${S.ohneZh ? `<button class="knopf" data-zhzeig>中文？</button><p class="z" lang="zh-Hant" hidden>${esc(e.zh)}</p>` : `<p class="z" lang="zh-Hant">${esc(e.zh)}</p>`}
    <div class="zeile"><button class="knopf" data-sag="${id}">▶ Anhören 聽</button><button class="knopf" data-stern="${id}" aria-pressed="${S.stern.has(id)}">${S.stern.has(id) ? "★ 已記下" : "☆ 記下來"}</button></div><p class="meldung" role="status"></p>`;
  karte.hidden = false;
  S.gesehen.add(id); sichern(); topf();
  $$(`[data-w="${id}"]`).forEach(x => x.classList.add("gesehen"));
  const abs = el.closest(".abs"); (abs ? $$(`.w[data-w="${id}"]`, abs) : []).forEach(x => x.classList.add("aktiv"));
  const r = (el.getClientRects()[0] || el.getBoundingClientRect()), k = karte.getBoundingClientRect();
  if (innerWidth > 640) {
    let t = r.bottom + 10; if (t + k.height > innerHeight - 10) t = r.top - k.height - 10;
    karte.style.top = Math.max(10, t) + "px"; karte.style.left = Math.min(Math.max(12, r.left - 20), innerWidth - k.width - 12) + "px";
  } else if (r.bottom > innerHeight - k.height - 10) scrollBy({ top: r.bottom - (innerHeight - k.height) + 40 });
}

const sortiert = () => [...G].map(([i, e]) => [i, e, e.w.replace(/^(der|die|das|sich|jemandem|jemanden|etwas|ein|eine)\s+(?:\(.*?\)\s*)?/i, "")]).sort((a, b) => a[2].localeCompare(b[2], "de"));
let nurStern = false;
const glossar = q => { q = q.trim().toLowerCase(); const L = sortiert().filter(([i, e]) => (!nurStern || S.stern.has(i)) && (!q || (e.w + e.zh + e.de + e.g).toLowerCase().includes(q))); $("#gl").innerHTML = L.map(([i, e]) => `<button data-gl="${i}"><b>${esc(e.w)}</b><br><span lang="zh-Hant">${esc(e.zh)}</span></button>`).join("") || `<p lang="zh-Hant">${nurStern && !q ? "還沒有記下任何字。閱讀時在解釋卡按「☆ 記下來」，字就會出現在這裡。" : "找不到這個字。"}</p>`; };
const springe = el => el.scrollIntoView({ block: "start" });

/* ---------- Ereignisse ---------- */
document.addEventListener("click", ev => {
  const b = ev.target.closest("button,.w"), d = b?.dataset;
  if (!b) { if (!ev.target.closest("#karte")) zu(); return; }
  if (d.w) return zeige(d.w, b);
  if (!b.closest("#karte")) zu();
  if ("zuk" in d) { zu(); ausloeser?.focus?.({ preventScroll: true }); }
  else if ("zhzeig" in d) { b.hidden = true; $(".z", karte).hidden = false; }
  else if (d.sag) { if (!rede(G.get(d.sag).w.replace(/\(.*?\)|,.*$|\//g, ""))) $(".meldung", karte).textContent = KEINESTIMME; }
  else if ("ganz" in d) { if (ton && !ton.paused) still(); else spiele(1, true, () => {}); }
  else if ("probe" in d) rede(nurText(M.abschnitte[0].o).match(/^.*?[.!?]/s)?.[0] || M.titel);
  else if (d.stern) { S.stern.has(d.stern) ? S.stern.delete(d.stern) : S.stern.add(d.stern); sichern(); const an = S.stern.has(d.stern); b.setAttribute("aria-pressed", an); b.textContent = an ? "★ 已記下" : "☆ 記下來"; glossar($("#suche").value); }
  else if (d.hin) springe($("#t-" + d.hin));
  else if (d.zu) springe($("#a" + d.zu));
  else if (d.schalt) { S[d.schalt] = !S[d.schalt]; sichern(); schalter(); if (d.schalt === "alt") zeichneText(); if (d.schalt === "langsam") still(); }
  else if (d.hoer) {
    const a = $("#a" + d.hoer);
    if (a.classList.contains("liest")) return still();
    const vorlesen = () => rede(nurText(M.abschnitte[d.hoer - 1].o), still) && (markiere(+d.hoer), true);
    if (aufnahme()) return spiele(+d.hoer, false, vorlesen);
    if (vorlesen()) return;
    if (!$(".meldung", a)) b.insertAdjacentHTML("afterend", `<span class="meldung" lang="zh-Hant">${KEINESTIMME}</span>`);
  }
  else if (d.gelesen) { const n = +d.gelesen; S.gelesen.has(n) ? S.gelesen.delete(n) : S.gelesen.add(n); S.letzter = S.gelesen.size ? Math.min(Math.max(...S.gelesen) + 1, M.abschnitte.length) : 0; b.setAttribute("aria-pressed", S.gelesen.has(n)); sichern(); }
  else if ("nurstern" in d) { nurStern = !nurStern; b.setAttribute("aria-pressed", nurStern); glossar($("#suche").value); $("#gl-auf").open = true; }
  else if (d.gl) { const x = $(`.abs .w[data-w="${d.gl}"]`); x.scrollIntoView({ block: "center", behavior: "auto" }); requestAnimationFrame(() => zeige(d.gl, x)); }
});
document.addEventListener("change", ev => { if (ev.target.id === "stimme") { try { localStorage.setItem("mk:stimme2", ev.target.value); } catch {} still(); } });
document.addEventListener("input", ev => { if (ev.target.id === "suche") { glossar(ev.target.value); $("#gl-auf").open = !!ev.target.value.trim(); } });
document.addEventListener("keydown", ev => { if (ev.key === "Escape") zu(); if ((ev.key === "Enter" || ev.key === " ") && ev.target.classList?.contains("w") && ev.target.dataset.w) { ev.preventDefault(); zeige(ev.target.dataset.w, ev.target); } });
addEventListener("resize", zu); addEventListener("pagehide", still);

/* ---------- Seitenwechsel über #name ---------- */
function weg() {
  let h = ""; try { h = decodeURIComponent(location.hash.slice(1)); } catch {}
  zu(); if (S) still();
  const lies = Object.hasOwn(DATEN, h);
  $("#start").hidden = lies; $("#lesen").hidden = !lies;
  if (lies) { if (ID !== h) baue(h); scrollTo({ top: 0, behavior: "instant" }); }
  else { const z = h && document.getElementById(h); z ? z.scrollIntoView() : scrollTo({ top: 0, behavior: "instant" }); }
  document.title = lies ? M.titel + " · Märchen und Kunstmärchen" : "Märchen und Kunstmärchen";
}
addEventListener("hashchange", weg); weg();
}
