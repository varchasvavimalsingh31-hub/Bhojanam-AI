let vendors=[];let flt="all";
try{const s=localStorage.getItem("bhojanam_extra");vendors=SEED.concat(s?JSON.parse(s):[])}catch(e){vendors=SEED.slice()}
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const minP=v=>Math.min(...v.items.map(i=>i[1]));

function render(){
  const mp=parseInt($("maxp").value)||Infinity, ar=$("area").value.trim().toLowerCase();
  let out=vendors.map(v=>({...v,items:v.items.filter(i=>(flt==="all"||(flt==="veg"?i[2]:!i[2]))&&i[1]<=mp)}))
    .filter(v=>v.items.length&&(!ar||v.area.toLowerCase().includes(ar)));
  const s=$("sort").value;
  out.sort((a,b)=>s==="cheap"?minP(a)-minP(b):s==="name"?a.name.localeCompare(b.name):b.rating-a.rating);
  $("list").innerHTML=out.length?out.map(card).join(""):'<div class="empty" style="grid-column:1/-1">No vendors match. Try loosening the filters.</div>';
  $("count").textContent=out.length+" vendor"+(out.length===1?"":"s")+" listed";
}
function card(v){
  return `<article class="v"><h3>${esc(v.name)}</h3>
  <div class="meta"><span class="tag">${esc(v.type)}</span>📍 ${esc(v.area)} · ⭐ ${v.rating||"New"} · ${esc(v.hours||"")}
  ${v.phone?` · <a class="call" href="tel:${esc(v.phone)}">Call</a>`:""}</div>
  ${v.items.map(i=>`<div class="item"><span><i class="dot ${i[2]?"":"nv"}"></i>${esc(i[0])}</span><span class="price">₹${i[1]}</span></div>`).join("")}</article>`;
}

/* AI-style assistant: parses budget, diet, and keywords from plain language */
function ask(){
  const q=$("q").value.trim().toLowerCase(); if(!q)return;
  const bm=q.match(/(?:under|below|within|less than|upto|up to|<)\s*(?:₹|rs\.?|rupees)?\s*(\d+)/)||q.match(/(?:₹|rs\.?)\s*(\d+)/);
  const budget=bm?+bm[1]:Infinity;
  const nonveg=/non[\s-]?veg|chicken|egg|mutton|fish/.test(q), veg=!nonveg&&/\bveg|vegetarian|paneer|jain/.test(q);
  const cheap=/cheap|cheapest|budget|affordable|sasta/.test(q);
  const stop=new Set("the a an for me best good cheap cheapest under below within less than upto up to veg vegetarian non nonveg food near find show want need rs rupees and with in at of to some".split(" "));
  const words=q.replace(/[^a-z0-9\s]/g,"").split(/\s+/).filter(w=>w&&!stop.has(w)&&!/^\d+$/.test(w));
  let hits=[];
  vendors.forEach(v=>v.items.forEach(i=>{
    if(i[1]>budget)return; if(veg&&!i[2])return; if(nonveg&&i[2])return;
    const hay=(i[0]+" "+v.name+" "+v.type+" "+v.area).toLowerCase();
    let sc=words.filter(w=>hay.includes(w)).length;
    if(words.length&&!sc)return;
    hits.push({v,i,sc:sc*10+(v.rating||0)});
  }));
  hits.sort((a,b)=>cheap?a.i[1]-b.i[1]:b.sc-a.sc);
  hits=hits.slice(0,6);
  const box=$("ai");box.hidden=false;
  if(!hits.length){box.innerHTML="<p>I couldn’t find a match. Try a dish name, a lower-than budget, or fewer words.</p>";return}
  const t=hits[0];
  box.innerHTML=`<p><strong>Top pick:</strong> ${esc(t.i[0])} at ${esc(t.v.name)} (${esc(t.v.area)}) for ₹${t.i[1]}.
  ${budget<Infinity?`Everything below is within ₹${budget}.`:""}${veg?" Veg only.":""}${nonveg?" Non-veg only.":""}</p>`+
  hits.map(h=>`<div class="hit"><span><i class="dot ${h.i[2]?"":"nv"}"></i>${esc(h.i[0])} <span class="note">· ${esc(h.v.name)}, ${esc(h.v.area)}</span></span><span class="price">₹${h.i[1]}</span></div>`).join("");
}

document.querySelectorAll("#seg button").forEach(b=>b.onclick=()=>{
  flt=b.dataset.f;document.querySelectorAll("#seg button").forEach(x=>x.classList.toggle("on",x===b));render()});
["maxp","sort","area"].forEach(id=>$(id).addEventListener("input",render));
$("go").onclick=ask;$("q").addEventListener("keydown",e=>{if(e.key==="Enter")ask()});
["veg thali under 100","cheap non-veg","best chaat","sweets under 40","dosa"].forEach(t=>{
  const b=document.createElement("button");b.className="chip";b.textContent=t;b.onclick=()=>{$("q").value=t;ask()};$("chips").appendChild(b)});
$("toggleAdd").onclick=()=>$("add").classList.toggle("open");

$("saveV").onclick=()=>{
  const name=$("fName").value.trim(),area=$("fArea").value.trim();
  const items=$("fItems").value.split("\n").map(l=>l.split("-").map(s=>s.trim())).filter(p=>p[0]&&parseInt(p[1])>0)
    .map(p=>[p[0],parseInt(p[1]),/non/i.test(p[2]||"")?0:1]);
  if(!name||!area||!items.length){$("fMsg").textContent="Please add a name, area and at least one item with a price.";return}
  const v={id:Date.now(),name,type:$("fType").value,area,rating:0,hours:"",phone:$("fPhone").value.trim(),items};
  vendors.push(v);
  try{localStorage.setItem("bhojanam_extra",JSON.stringify(vendors.filter(x=>x.id>1e6)))}catch(e){}
  ["fName","fArea","fPhone","fItems"].forEach(id=>$(id).value="");
  $("fMsg").textContent="Added! Your listing is now visible below.";render();
};
render();
