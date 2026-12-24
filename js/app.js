"use strict";
const C=window.RIDGE_GOURD;
let lang=localStorage.getItem("ridge-gourd-lang")||"en";
let tab="guide";
const T={
en:{title:"Ridge Gourd BD — ঝিঙা",sub:"Offline bilingual guide to ridge gourd (ঝিঙা jhinga, Luffa acutangula) in Bangladesh — the 10-ridged fruit, BBS 2021-22 production, BARI Jhinga-1 and Jhinga-2, sponge/snake/bitter gourd look-alikes, BAMIS growing notes, planner, nutrition, harvest log and quiz. Disagreeing figures shown apart, never merged. No live prices, no medical claims, no pesticide doses.",
tabs:{guide:"Guide",types:"Varieties & look-alikes",planner:"Planner",nutrition:"Nutrition",log:"Harvest log",quiz:"Quiz"},
search:"Search varieties…",all:"All",bari:"BARI varieties",improved:"Improved (BAMIS-listed)",local:"Local landraces",lookalike:"Look-alikes (not ridge gourd)",favOnly:"Favourites only",fav:"Favourite",empty:"No variety matches. Try another search.",
source:"Source",field:"Field planner (labelled yield levels)",decimal:"Land (decimal / শতক)",yieldLevel:"Expected yield level",calc:"Calculate",
estYield:"Estimated harvest at chosen level",range:"Full labelled range (national implied → Jhinga-2 table top)",
seed:"Seed (BAMIS 12-15 g per shatak/decimal)",
ha:"hectares",estimate:"Yield levels are labelled and kept apart: national implied ~5.9 t/ha (BBS 2021-22: 59,000 t on 24,827 acres, derived), BAMIS band 40-60 kg/shatak (~9.9-14.8 t/ha, derived), BARI Jhinga-1 16-20 t/ha and Jhinga-2 23-24 t/ha (herbarium table). Estimates for planning, not promises. 1 decimal = 40.4686 m²; 1 ha = 247.105 decimal; 1 acre = 100 decimal. Note: the BAMIS page machine-translates 'shatak' as 'century' — the unit is shatak/decimal.",
sow:"Sowing date helper",sowDate:"Sowing date",harvestOn:"First harvest (~+42 days / 6 weeks, Banglapedia)",
bamisWin:"Inside the BAMIS Feb-Mar (Magh-Chaitra) sowing window; Banglapedia calls Mar-Apr optimum. Another source says grown year-round — see Guide.",
banglaWin:"April: inside Banglapedia's Mar-Apr optimum, just after the BAMIS Feb-Mar window. Another source says grown year-round — see Guide.",
outWin:"Outside the BAMIS Feb-Mar window and Banglapedia's Mar-Apr optimum. One source describes year-round growing, so check local practice before sowing — see Guide.",
err:"Please check the values — land and grams must be above 0 (land max 100,000 decimal, grams max 5,000), and the date must be a real date.",
nutT:"Nutrition scaler (BAMIS per 100 g — 5 nutrients only)",grams:"Ridge gourd (grams)",per:"Nutrient",amount:"Amount",
nutNote:"BAMIS per 100 g: protein 0.5 g, beta-carotene 33.6 mcg, vitamin C 5 mg, calcium 18 mg, phosphorus 27 mg. USDA has no exact ridge gourd entry — its towelgourd is sponge gourd (Luffa aegyptiaca, ~20 kcal, protein 1.2 g/100 g), a different species shown only as a labelled proxy conflict, never used here. Nutrient contents only — no medical claims.",
logT:"Harvest log (saved on this device only)",date:"Date",kg:"Harvested (kg)",noteL:"Note (optional, max 120 chars)",add:"Add entry",export:"Export JSON",import:"Import JSON",erase:"Erase all",eraseHint:"Type DELETE to erase",total:"entries",emptyLog:"No entries yet. Add your first harvest above.",badLog:"Entry rejected: a real date (not in the future) and kg above 0 are required.",
quizT:"Quiz — 8 questions",score:"Best score",check:"Check answers",again:"Try again",foot:"Ridge Gourd BD · factory run #735 · works fully offline · facts web-checked 2026-12-24, sources on every card."},
bn:{title:"ঝিঙা BD — Ridge Gourd",sub:"বাংলাদেশে ঝিঙার (Luffa acutangula) অফলাইন দ্বিভাষিক গাইড — ১০-খাঁজের ফল, BBS ২০২১-২২ উৎপাদন, বারি ঝিঙা-১ ও ঝিঙা-২, ধুন্দুল/চিচিঙ্গা/করলা মিল-ভুল, BAMIS চাষ-নোট, প্ল্যানার, পুষ্টি, তোলার লগ ও কুইজ। মতভেদ থাকা হিসাব আলাদা করে দেখানো, কখনো এক করা নয়। লাইভ দাম নেই, চিকিৎসার দাবি নেই, কীটনাশকের মাত্রা নেই।",
tabs:{guide:"গাইড",types:"জাত ও মিল-ভুল",planner:"প্ল্যানার",nutrition:"পুষ্টি",log:"তোলার লগ",quiz:"কুইজ"},
search:"জাত খুঁজুন…",all:"সব",bari:"বারি জাত",improved:"উন্নত (BAMIS-তালিকাভুক্ত)",local:"স্থানীয় ল্যান্ডরেস",lookalike:"মিল-ভুল (ঝিঙা নয়)",favOnly:"শুধু প্রিয়",fav:"প্রিয়",empty:"কোনো জাত মেলেনি। অন্য শব্দে খুঁজুন।",
source:"সূত্র",field:"জমির প্ল্যানার (লেবেলযুক্ত ফলনের স্তর)",decimal:"জমি (শতক / decimal)",yieldLevel:"প্রত্যাশিত ফলনের স্তর",calc:"হিসাব করুন",
estYield:"বেছে নেওয়া স্তরে আনুমানিক ফলন",range:"পূর্ণ লেবেলযুক্ত পরিসর (জাতীয় গড় → ঝিঙা-২ তালিকার শীর্ষ)",
seed:"বীজ (BAMIS শতকপ্রতি ১২-১৫ গ্রাম)",
ha:"হেক্টর",estimate:"ফলনের স্তর লেবেলসহ আলাদা রাখা: জাতীয় গড় ~৫.৯ টন/হেক্টর (BBS ২০২১-২২: ২৪,৮২৭ একরে ৫৯,০০০ টন, derived), BAMIS ব্যান্ড ৪০-৬০ কেজি/শতক (~৯.৯-১৪.৮ টন/হেক্টর, derived), বারি ঝিঙা-১ ১৬-২০ টন/হেক্টর ও ঝিঙা-২ ২৩-২৪ টন/হেক্টর (হারবেরিয়াম তালিকা)। পরিকল্পনার অনুমান, প্রতিশ্রুতি নয়। ১ শতক = ৪০.৪৬৮৬ বর্গমিটার; ১ হেক্টর = ২৪৭.১০৫ শতক; ১ একর = ১০০ শতক। নোট: BAMIS পৃষ্ঠায় ‘শতক’ যন্ত্র-অনুবাদে ‘century’ — এককটি শতক/decimal।",
sow:"বপনের তারিখ সহায়ক",sowDate:"বপনের তারিখ",harvestOn:"প্রথম তোলা (~+৪২ দিন / ৬ সপ্তাহ, বাংলাপিডিয়া)",
bamisWin:"BAMIS-এর ফেব্রুয়ারি-মার্চ (মাঘ-চৈত্র) বপন-সময়ের ভিতরে; বাংলাপিডিয়ায় মার্চ-এপ্রিল উপযুক্ত। অন্য সূত্রে সারা বছর চাষ — গাইড দেখুন।",
banglaWin:"এপ্রিল: বাংলাপিডিয়ার মার্চ-এপ্রিল উপযুক্ত সময়ের ভিতরে, BAMIS-এর ফেব্রুয়ারি-মার্চ সময়ের ঠিক পরে। অন্য সূত্রে সারা বছর চাষ — গাইড দেখুন।",
outWin:"BAMIS-এর ফেব্রুয়ারি-মার্চ সময় ও বাংলাপিডিয়ার মার্চ-এপ্রিল উপযুক্ত সময়ের বাইরে। এক সূত্রে সারা বছর চাষের কথা আছে, তাই বপনের আগে স্থানীয় প্রচলন যাচাই করুন — গাইড দেখুন।",
err:"মান যাচাই করুন — জমি ও গ্রাম ০-এর বেশি হতে হবে (জমি সর্বোচ্চ ১,০০,০০০ শতক, গ্রাম সর্বোচ্চ ৫,০০০), তারিখ হতে হবে আসল তারিখ।",
nutT:"পুষ্টি হিসাব (BAMIS প্রতি ১০০ গ্রামে — শুধু ৫ পুষ্টি)",grams:"ঝিঙা (গ্রাম)",per:"পুষ্টি উপাদান",amount:"পরিমাণ",
nutNote:"BAMIS প্রতি ১০০ গ্রামে: প্রোটিন ০.৫ গ্রাম, বিটা-ক্যারোটিন ৩৩.৬ মাইক্রোগ্রাম, ভিটামিন C ৫ মিগ্রা, ক্যালসিয়াম ১৮ মিগ্রা, ফসফরাস ২৭ মিগ্রা। USDA-তে ঝিঙার হুবহু এন্ট্রি নেই — এর towelgourd হলো ধুন্দুল (Luffa aegyptiaca, ~২০ কিলোক্যালরি, প্রোটিন ১.২ গ্রাম/১০০ গ্রাম), আলাদা প্রজাতি, শুধু লেবেলযুক্ত proxy-বিরোধ হিসেবে দেখানো, এখানে কখনো ব্যবহৃত নয়। শুধু পুষ্টির পরিমাণ — চিকিৎসার দাবি নয়।",
logT:"তোলার লগ (শুধু এই ডিভাইসে সংরক্ষিত)",date:"তারিখ",kg:"তুলেছেন (কেজি)",noteL:"নোট (ঐচ্ছিক, সর্বোচ্চ ১২০ অক্ষর)",add:"যোগ করুন",export:"JSON রপ্তানি",import:"JSON আমদানি",erase:"সব মুছুন",eraseHint:"মুছতে DELETE লিখুন",total:"এন্ট্রি",emptyLog:"এখনো এন্ট্রি নেই। প্রথম তোলা উপরে যোগ করুন।",badLog:"এন্ট্রি বাতিল: আসল তারিখ (ভবিষ্যতের নয়) ও ০-এর বেশি কেজি লাগবে।",
quizT:"কুইজ — ৮ প্রশ্ন",score:"সেরা স্কোর",check:"উত্তর যাচাই",again:"আবার চেষ্টা",foot:"Ridge Gourd BD · ফ্যাক্টরি রান #735 · সম্পূর্ণ অফলাইন · তথ্য যাচাই ২০২৬-১২-২৪, প্রতি কার্ডে সূত্র।"}
};
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const num=v=>lang==="bn"?C.bnNum(v):String(v);
const fmt=v=>num(Number(v).toLocaleString("en-IN"));
const range=r=>r[0]===r[1]?fmt(r[0]):fmt(r[0])+"–"+fmt(r[1]);
function card(x){const d=x[lang];return `<article class="card"><h3>${esc(d.t)}</h3><p>${esc(d.b)}</p><p class="src">${T[lang].source}: ${esc(d.s)}</p></article>`;}
function render(){
  const t=T[lang];
  document.documentElement.lang=lang==="bn"?"bn":"en";
  $("title").textContent=t.title;$("subtitle").textContent=t.sub;$("foot").textContent=t.foot;
  $("langBtn").textContent=lang==="en"?"বাংলা":"English";
  $("tabs").innerHTML=Object.keys(t.tabs).map(k=>`<button type="button" role="tab" data-tab="${k}" aria-selected="${tab===k}" class="${tab===k?"on":""}">${t.tabs[k]}</button>`).join("");
  document.querySelectorAll("#tabs button").forEach(b=>b.onclick=()=>{tab=b.dataset.tab;render();});
  const app=$("app");
  if(tab==="guide"){app.innerHTML=`<div class="grid">${C.FACTS.map(card).join("")}</div>`;}
  else if(tab==="types"){
    let favs=[];try{favs=JSON.parse(localStorage.getItem("ridge-gourd-favs")||"[]");}catch(e){favs=[];}
    app.innerHTML=`<div class="bar"><input id="q" type="search" placeholder="${t.search}" aria-label="${t.search}">
    <select id="kind" aria-label="kind"><option value="">${t.all}</option><option value="bari">${t.bari}</option><option value="improved">${t.improved}</option><option value="local">${t.local}</option><option value="lookalike">${t.lookalike}</option></select>
    <label class="row"><input id="favOnly" type="checkbox"> ${t.favOnly}</label></div><div id="list" class="grid"></div>`;
    const draw=()=>{const q=$("q").value.toLowerCase(),k=$("kind").value,fo=$("favOnly").checked;
      const rows=C.TYPES.filter(x=>(!k||x.kind===k)&&(!fo||favs.includes(x.id))&&(!q||(x.en.n+" "+x.bn.n+" "+x.en.d+" "+x.bn.d).toLowerCase().includes(q)));
      $("list").innerHTML=rows.length?rows.map(x=>`<article class="card"><button type="button" class="fav${favs.includes(x.id)?" on":""}" data-fav="${x.id}" aria-pressed="${favs.includes(x.id)}">★ ${t.fav}</button><h3>${esc(x[lang].n)}</h3><p>${esc(x[lang].d)}</p></article>`).join(""):`<p class="empty">${t.empty}</p>`;
      document.querySelectorAll("[data-fav]").forEach(b=>b.onclick=()=>{const id=b.dataset.fav;
        favs=favs.includes(id)?favs.filter(f=>f!==id):[...favs,id];
        localStorage.setItem("ridge-gourd-favs",JSON.stringify(favs));draw();});};
    $("q").oninput=draw;$("kind").onchange=draw;$("favOnly").onchange=draw;draw();
  }
  else if(tab==="planner"){
    app.innerHTML=`<section class="card"><h3>${t.field}</h3>
    <label>${t.decimal}<input id="dec" type="number" min="0" step="any" value="100"></label>
    <label>${t.yieldLevel}<select id="yLevel">${C.YIELD_LEVELS.map(y=>`<option value="${y.key}">${esc(y[lang])}</option>`).join("")}</select></label>
    <button id="fBtn" type="button">${t.calc}</button><div id="fOut" class="out"></div></section>
    <section class="card"><h3>${t.sow}</h3>
    <label>${t.sowDate}<input id="sowDate" type="date" value="2026-02-01"></label>
    <button id="sBtn" type="button">${t.calc}</button><div id="sOut" class="out"></div></section>
    <p class="src">${t.estimate}</p>`;
    $("fBtn").onclick=()=>{const r=C.planner(parseFloat($("dec").value),$("yLevel").value);
      $("fOut").innerHTML=r.error?`<p class="err">${t.err}</p>`:`<p>${num(r.ha)} ${t.ha} (${fmt(r.m2)} m²)<br>
      ${t.estYield}: <b>${range(r.yieldKg)} kg</b><br>
      ${t.range}: <b>${range(r.rangeKg)} kg</b><br>
      ${t.seed}: <b>${range([r.seedLowG,r.seedHighG])} g</b></p>`;};
    $("sBtn").onclick=()=>{const r=C.sowingHelper($("sowDate").value);
      const note=r.season==="bamis"?t.bamisWin:r.season==="banglapedia"?t.banglaWin:t.outWin;
      $("sOut").innerHTML=r.error?`<p class="err">${t.err}</p>`:`<p>${t.harvestOn}: <b>${num(r.firstHarvest)}</b><br><span class="${r.inWindow?"why good":"why bad"}">${note}</span></p>`;};
  }
  else if(tab==="nutrition"){
    app.innerHTML=`<section class="card"><h3>${t.nutT}</h3>
    <label>${t.grams}<input id="grams" type="number" min="0" step="any" value="200"></label>
    <button id="nBtn" type="button">${t.calc}</button><div id="nOut" class="out"></div>
    <p class="src">${t.nutNote}</p></section>`;
    $("nBtn").onclick=()=>{const r=C.nutrition(parseFloat($("grams").value));
      $("nOut").innerHTML=r.error?`<p class="err">${t.err}</p>`:`<table><tr><th>${t.per}</th><th>${t.amount}</th></tr>${r.rows.map(x=>`<tr><td>${esc(x[lang])}</td><td><b>${num(x.amount)}</b> ${esc(x.unit)}</td></tr>`).join("")}</table>`;};
  }
  else if(tab==="log"){
    let list=[];try{list=JSON.parse(localStorage.getItem("ridge-gourd-log")||"[]");}catch(e){list=[];}
    const save=()=>localStorage.setItem("ridge-gourd-log",JSON.stringify(list));
    const today=new Date().toLocaleDateString("en-CA");
    app.innerHTML=`<section class="card"><h3>${t.logT}</h3>
    <label>${t.date}<input id="lDate" type="date" max="${today}"></label>
    <label>${t.kg}<input id="lKg" type="number" min="0" step="any"></label>
    <label>${t.noteL}<input id="lNote" type="text" maxlength="120"></label>
    <button id="lAdd" type="button">${t.add}</button><div id="lMsg" class="out"></div>
    <div id="lList"></div>
    <div class="bar"><button id="lExp" type="button">${t.export}</button>
    <label class="file">${t.import}<input id="lImp" type="file" accept="application/json"></label></div>
    <div class="bar"><input id="lDel" type="text" placeholder="${t.eraseHint}" aria-label="${t.eraseHint}"><button id="lErase" type="button">${t.erase}</button></div></section>`;
    const draw=()=>{const tot=C.logTotals(list);
      $("lList").innerHTML=list.length?`<p><b>${num(tot.count)} ${t.total} · ${num(tot.kg)} kg</b></p>`+list.map((e,i)=>`<p class="row">${num(e.date)} · ${num(e.kg)} kg ${e.note?"· "+esc(e.note):""} <button type="button" data-del="${i}" aria-label="delete">×</button></p>`).join(""):`<p class="empty">${t.emptyLog}</p>`;
      document.querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{list.splice(Number(b.dataset.del),1);save();draw();});};
    draw();
    $("lAdd").onclick=()=>{const e={date:$("lDate").value,kg:parseFloat($("lKg").value),note:$("lNote").value.trim()};
      if(C.validateLog(e,today).error){$("lMsg").innerHTML=`<p class="err">${t.badLog}</p>`;return;}
      list.push(e);save();$("lMsg").innerHTML="";draw();};
    $("lExp").onclick=()=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(list,null,2)],{type:"application/json"}));a.download="ridge-gourd-harvest-log.json";a.click();};
    $("lImp").onchange=ev=>{const f=ev.target.files[0];if(!f)return;f.text().then(txt=>{try{const arr=JSON.parse(txt);
      if(C.validateImport(arr,today).error)throw new Error("bad");
      list=arr;save();draw();}catch(e){$("lMsg").innerHTML=`<p class="err">${t.badLog}</p>`;}});};
    $("lErase").onclick=()=>{if($("lDel").value!=="DELETE"){$("lMsg").innerHTML=`<p class="err">${t.eraseHint}</p>`;return;}list=[];save();draw();};
  }
  else if(tab==="quiz"){
    const best=localStorage.getItem("ridge-gourd-quiz-best");
    app.innerHTML=`<section class="card"><h3>${t.quizT}${best!==null?` · ${t.score}: ${num(best)}/${num(C.QUIZ.length)}`:""}</h3>
    ${C.QUIZ.map((q,i)=>`<fieldset><legend>${num(i+1)}. ${esc(q[lang].q)}</legend>${q[lang].o.map((o,j)=>`<label class="opt"><input type="radio" name="q${i}" value="${j}"> ${esc(o)}</label>`).join("")}<p class="why" id="why${i}" hidden></p></fieldset>`).join("")}
    <button id="qBtn" type="button">${t.check}</button> <button id="qAgain" type="button">${t.again}</button><div id="qOut" class="out"></div></section>`;
    $("qBtn").onclick=()=>{let score=0;C.QUIZ.forEach((q,i)=>{const sel=document.querySelector(`input[name="q${i}"]:checked`);
      const ok=sel&&Number(sel.value)===q.answer;if(ok)score++;
      const w=$("why"+i);w.hidden=false;w.textContent=(ok?"✓ ":"✗ ")+q[lang].why;w.className="why "+(ok?"good":"bad");});
      const prev=Number(localStorage.getItem("ridge-gourd-quiz-best")||-1);
      if(score>prev)localStorage.setItem("ridge-gourd-quiz-best",String(score));
      $("qOut").innerHTML=`<p><b>${num(score)}/${num(C.QUIZ.length)}</b></p>`;};
    $("qAgain").onclick=render;
  }
}
$("langBtn").onclick=()=>{lang=lang==="en"?"bn":"en";localStorage.setItem("ridge-gourd-lang",lang);render();};
render();
