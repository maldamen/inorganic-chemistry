{
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)], main=$("#main");
// Formulas: _x _{..} subscript, ^x ^{..} superscript, **bold**
self.F=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/\*\*([^*]+)\*\*/g,"<b>$1</b>").replace(/_\{([^}]*)\}/g,"<sub>$1</sub>").replace(/\^\{([^}]*)\}/g,"<sup>$1</sup>").replace(/_(.)/g,"<sub>$1</sub>").replace(/\^(.)/g,"<sup>$1</sup>");
const SUB="₀₁₂₃₄₅₆₇₈₉",SUP="⁰¹²³⁴⁵⁶⁷⁸⁹",conv=(t,m)=>[...t].map(c=>c=="+"?(m==SUP?"⁺":"₊"):c=="−"?(m==SUP?"⁻":"₋"):m[c]??c).join("");
self.U=s=>s.replace(/_\{([^}]*)\}|_(.)/g,(_,a,b)=>conv(a||b,SUB)).replace(/\^\{([^}]*)\}|\^(.)/g,(_,a,b)=>conv(a||b,SUP));
const E={};ELS.forEach(a=>E[a[1]]={z:a[0],s:a[1],n:a[2],m:a[3],g:a[4],p:a[5],b:a[6],c:a[7],en:a[8],ie:a[9],mp:a[10],bp:a[11],d:a[12],r:a[13],y:a[14],o:a[15],ox:a[16],...(MAIN[a[1]]?{M:MAIN[a[1]]}:{})});
self.elName=s=>E[s].n;
const G=Object.fromEntries(GROUPS.map(g=>[g.id,g])),gOf=s=>GROUPS.find(g=>g.m.includes(s));
let S={mode:"g",T:25,tools:{},st:"C60",qs:null,res:"all"};
const minus=n=>String(n).replace("-","−"),nf=(n,d=0)=>minus(n.toLocaleString("en",{maximumFractionDigits:d}));
const YT='<svg viewBox="0 0 34 24" aria-hidden="true"><rect width="34" height="24" rx="6" fill="#e01b24"/><path d="M13.5 6.5v11l9.5-5.5z" fill="#fff"/></svg>';
const vid=(id,t)=>`<a class="yt" href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener">${YT}<span>${F(t)}</span></a>`, vk=k=>VID[k]?vid(...VID[k]):"";
const eq=q=>`<span class="eq">${F(q)}</span>`;
let stops=[];

/* periodic table */
const MODES={g:"Groups",st:"Solid, liquid, gas",en:"Electronegativity",ie:"Ionization energy",r:"Radius",mp:"Melting point",d:"Density",y:"Year found"};
const UN={en:["Pauling scale",v=>v.toFixed(1)],ie:["kJ mol⁻¹",v=>nf(v)],r:["pm, main groups",v=>nf(v)],mp:["K",v=>nf(v)],d:["g cm⁻³",v=>v<.1?v.toFixed(4):v.toFixed(1)],y:["",v=>String(v)]};
const ramp=t=>{const s=[[255,250,235],[240,130,60],[90,14,40]],i=t<.5?0:1,f=t<.5?t*2:t*2-1;return`rgb(${s[i].map((v,k)=>Math.round(v+(s[i+1][k]-v)*f)).join()})`};
const state=(e,K)=>{if(e.z>99&&e.z<119||["At","Fr"].includes(e.s))return"?";if(e.s=="He")return K>=4.2?"gas":"liquid";if(e.s=="As")return K>=887?"gas":"solid";if(e.mp==null)return"?";return K<e.mp?"solid":e.bp==null||K<e.bp?"liquid":"gas"};
const val=(e,m)=>m=="r"&&!e.M?null:e[m];
const paint=()=>{const m=S.mode,K=S.T+273.15,num=UN[m]&&Object.values(E).map(e=>val(e,m)).filter(v=>v!=null),lg=m=="d",f=v=>lg?Math.log10(v):v,lo=num&&Math.min(...num.map(f)),hi=num&&Math.max(...num.map(f));
 $$(".pt a").forEach(a=>{const e=E[a.dataset.s],g=gOf(e.s);let bg="#ffdc66",c="#1b1712",t="";
  if(m=="g"){if(g){bg=g.col;c="#fff"}t=String(Math.round(e.m*10)/10)}
  else if(m=="st"){const s=state(e,K);[bg,c]={solid:["#1b1712","#fff"],liquid:["#d3122f","#fff"],gas:["#fff","#1b1712"],"?":["#ffdc66","#1b1712"]}[s];t=s}
  else{const v=val(e,m);if(v!=null){let q=(f(v)-lo)/(hi-lo);if(m=="y")q=Math.max(0,(v-1650)/(2010-1650));bg=ramp(q);c=q>.42?"#fff":"#1b1712";t=UN[m][1](v)}else t=m=="y"?"ancient":"–"}
  a.style.background=bg;a.style.color=c;$("span",a).textContent=t});
 $("#tT").hidden=m!="st";
 $("#key").innerHTML=m=="g"?"<span>Coloured blocks belong to this course. Each opens a page, and so do the others.</span>":m=="st"?[["#1b1712","solid"],["#d3122f","liquid"],["#fff","gas"],["#ffdc66","not known"]].map(([c,l])=>`<span><i style="background:${c}"></i>${l}</span>`).join(""):`<span><i style="background:${ramp(0)}"></i>low <i style="background:${ramp(.5)};margin-left:12px"></i>middle <i style="background:${ramp(1)};margin-left:12px"></i>high${UN[m][0]?", "+UN[m][0]:""}</span>`};
const read=e=>{const o=e.M,x=o?o.u[0]:OTHER[e.s][1];$("#read").innerHTML=`<div class="s">${e.s}</div><b>${e.n} <span class="ar" lang="ar" dir="rtl" style="font-size:19px">${o?o.ar:OTHER[e.s][0]}</span></b><p>${F(o?o.k:e.c)}</p><p>${F(x)}</p>`;$("#mread").innerHTML=`<b>${e.n}.</b> ${F(o?o.k:x)}`};
const vTable=()=>{const pos=e=>e.b=="f"&&e.g==0||e.g==0?[e.p+3,3+(e.p==6?e.z-57:e.z-89)]:[e.p,e.g];
 main.innerHTML=`<div class="hero"><div class="wrap"><h1 tabindex="-1">Meet the elements</h1><p>Point at one to see it. Open it for its reactions, uses and videos.</p>
 <div class="modes" role="group" aria-label="Colour the table by">${Object.entries(MODES).map(([k,l])=>`<button type="button" data-m="${k}" aria-pressed="${k==S.mode}">${l}</button>`).join("")}</div>
 <div id="tT" hidden><label class="sl"><span>Temperature <output id="tTo"></output></span><input type="range" id="tTi" min="-270" max="4000" step="5" value="${S.T}"></label></div>
 <p class="mread" id="mread"></p><div class="ptw"><div class="pt"><div class="read" id="read"></div>${Object.values(E).map(e=>{const [r,c]=pos(e);return`<a href="#el-${e.s.toLowerCase()}" data-s="${e.s}" style="grid-area:${r>8?r+0:r}/${c}" aria-label="${e.n}, ${e.z}"><small>${e.z}</small><b>${e.s}</b><span></span></a>`}).join("")}<div class="gap"></div></div></div>
 <div class="key" id="key"></div></div></div>
 <section><div class="wrap"><h2>Nine families</h2><div class="grid nine">${GROUPS.map(gTile).join("")}</div></div></section>
 <section class="soft"><div class="wrap"><h2>Try it yourself</h2><div class="grid">${Object.entries(TOOLS).map(lTile).join("")}</div></div></section>
 <section><div class="wrap two"><div><h2>From this year’s papers</h2>${RES.slice(0,2).map(paper).join("")}<p><a href="#research">All ${RES.length} papers</a></p></div><div><h2>Close to home</h2>${JO().map(app).join("")}</div></div></section>`;
 // Lu and Lr sit in group 3; the f block hangs below
 const T=()=>$("#tTo").textContent=nf(S.T)+" °C";T();paint();read(E.Na);
 $(".modes").onclick=e=>{const b=e.target.closest("button");if(!b)return;S.mode=b.dataset.m;$$(".modes button").forEach(x=>x.setAttribute("aria-pressed",x==b));paint()};
 $("#tTi").oninput=e=>{S.T=+e.target.value;T();paint()};
 for(const n of ["pointerover","focusin"])$(".pt").addEventListener(n,e=>{const a=e.target.closest("a");if(a)read(E[a.dataset.s])})};
const gTile=g=>`<a class="tile" style="background:${g.col}" href="#${g.id}"><h3>${g.n}</h3><p>${F(g.lead.split(". ")[0].replace(/\.$/,""))}.</p><span class="sy">${g.sub}: ${g.m.join(" ")}</span></a>`;
const lTile=([k,t])=>`<a class="lab" href="#lab-${k}"><h3>${F(t.n)}</h3><p>${F(t.b)}</p></a>`;
const app=a=>`<div style="margin-bottom:22px"><h3>${F(a[0])}</h3><p>${F(a[1])}${a[2]?` <a href="${a[2]}" target="_blank" rel="noopener">${a[3]}</a>`:""}</p></div>`;
const JO=()=>GROUPS.flatMap(g=>g.apps).filter(a=>/Aqaba|Jordan|Dead Sea/.test(a[0]));
const paper=r=>`<div class="paper"><b>${r[0]}</b><div><p>${F(r[2])}</p><p class="sm">${r[3]}, <i>${r[4]}</i>. <a href="https://doi.org/${r[5]}" target="_blank" rel="noopener">Read the paper</a> · <a href="#${r[1]}">${G[r[1]].n}</a></p></div></div>`;

/* groups */
const PR={ie:["First ionization energy","kJ mol⁻¹"],r:["Atomic radius","pm"],mp:["Melting point","K"],en:["Electronegativity",""],hyd:["Hydration, −ΔH° of the ion","kJ mol⁻¹"],E:["Standard potential E°","V"],ea:["Electron affinity","kJ mol⁻¹"]};
const vGroup=g=>{const d=Object.keys(PR).filter(k=>g.why[k]);
 main.innerHTML=`<div style="--g:${g.col}"><div class="band"><div class="wrap"><p class="crumb">${g.sub}</p><h1 tabindex="-1">${g.n}</h1><p>${F(g.lead)}</p><div class="mem">${g.m.map(s=>`<a href="#el-${s.toLowerCase()}">${s}<small>${E[s].n}</small></a>`).join("")}</div></div></div>
 ${d.length?`<section><div class="wrap"><h2>Trends down the group</h2><div class="seg" id="gt" role="group" aria-label="Property">${d.map((k,i)=>`<button type="button" data-v="${k}" aria-pressed="${!i}">${PR[k][0]}</button>`).join("")}</div><div class="two"><div id="gb"></div><div id="gw" aria-live="polite"></div></div></div></section>`:`<section><div class="wrap"><h2>Three hydrides boil far too high</h2><div class="two wide"><div id="hy"></div><div><p>From the third period down, heavier hydrides boil higher, as dispersion forces grow. If H<sub>2</sub>O followed the line of its group it would boil near −80 °C.</p><p>NH<sub>3</sub>, H<sub>2</sub>O and HF break the pattern because N, O and F attract a neighbour’s hydrogen strongly. Methane has no lone pair and stays on its line.</p>${vk("hbond")}</div></div></div></section>`}
 <section class="soft"><div class="wrap"><h2>What to understand</h2><div class="topics">${g.t.map((t,i)=>`<article><h3>${F(t[0])}</h3><p>${F(t[1])}</p>${t[2].map(eq).join("")}${figLinks(g.id,i)}${vk(t[3])}</article>`).join("")}</div></div></section>
 <section><div class="wrap"><h2>What it really looks like</h2>${(L=>gallery(L.slice(0,12))+(L.length>12?`<p style="margin-top:22px"><button class="btn" id="gph" type="button">All ${L.length} photos of ${g.n.toLowerCase()}</button></p>`:""))(PHOTOS.filter(p=>inG(p,g.id)))}</div></section>
 <section class="soft"><div class="wrap"><h2>The history</h2>${histOf(g.id)}</div></section>
 <section><div class="wrap"><h2>From the textbooks</h2>${FIG[g.id].map(figRow).join("")}</div></section>
 <section class="soft"><div class="wrap"><h2>Going deeper</h2><div class="topics">${NOTES[g.id].map(note).join("")}</div></div></section>
 <section><div class="wrap"><h2>Reaction map of ${F(g.hub.c=="M"?"the metals, M":g.hub.c)}</h2><div class="two"><div class="hub" id="hub"></div><div id="hd" aria-live="polite" style="align-self:center"></div></div></div></section>
 <section class="soft"><div class="wrap"><h2>Structures</h2><div id="sv"></div></div></section>
 <section><div class="wrap two"><div><h2>In use today</h2>${g.apps.map(app).join("")}</div><div><h2>From the journals</h2>${RES.filter(r=>r[1]==g.id).slice(0,5).map(paper).join("")||""}<p><a href="#research">All papers</a></p></div></div></section>
 <section class="soft"><div class="wrap"><h2>Watch</h2><div class="vids">${g.vid.map(vk).join("")}</div><p style="margin-top:26px"><button class="btn" id="gq" type="button">Quiz on ${g.n.toLowerCase()}</button></p></div></section></div>`;
 if(d.length){const show=k=>{const L=g.m.map(s=>[s,TREND[k]?TREND[k][s]:k=="mp"&&s=="C"?3823:E[s][k]]).filter(v=>v[1]!=null),mx=Math.max(0,...L.map(v=>v[1])),mn=Math.min(0,...L.map(v=>v[1])),z=-mn/(mx-mn)*100;
  $("#gb").innerHTML=L.map(([s,v])=>`<div class="bar"><a href="#el-${s.toLowerCase()}">${s}</a><div class="t"><i style="${v<0?`right:${100-z}%`:`left:${z}%`};width:${Math.abs(v)/(mx-mn)*100}%"></i></div><span>${k=="E"?(v>0?"+":"−")+Math.abs(v).toFixed(2):nf(v,1)}</span></div>`).join("");
  $("#gw").innerHTML=`<h3>${PR[k][0]}${PR[k][1]?` <span class="sm">${PR[k][1]}</span>`:""}</h3><p>${F(g.why[k])}</p>${k=="mp"&&g.id=="g15"?'<p class="sm">Arsenic is missing: it sublimes at 887 K. Phosphorus is the white form.</p>':k=="mp"&&g.id=="g18"?'<p class="sm">Helium is missing: at normal pressure it never freezes.</p>':k=="mp"&&g.id=="g14"?'<p class="sm">Carbon: diamond, above 3800 K.</p>':k=="r"?'<p class="sm">Metallic radii for metals, covalent radii for non-metals.</p>':k=="E"&&g.id=="g13"?'<p class="sm">M³⁺ to M.</p>':k=="E"&&g.id=="g14"?'<p class="sm">M²⁺ to M.</p>':""}`};
  show(d[0]);$("#gt").onclick=e=>{const b=e.target.closest("button");if(!b)return;$$("#gt button").forEach(x=>x.setAttribute("aria-pressed",x==b));show(b.dataset.v)}}
 else{const H={"Group 14":["#3d434a",[112,161,185,221]],"Group 15":["#0f8a90",[240,185.5,210.5,256]],"Group 16":["#a08300",[373,214,232,271]],"Group 17":["#8d3fb5",[293,188,207,238]]},N=["CH₄","NH₃","H₂O","HF"],n2=["SnH₄","SbH₃","H₂Te","HI"];
  const dr=()=>lineChart($("#hy"),{h:360,l:48,r:58,x:[1.8,5.1],y:[100,400],xk:1,yk:50,xl:"Period of the element; boiling point / K",xf:v=>v,alt:"Boiling points of the hydrides of groups 14 to 17",s:Object.values(H).map(([c,p])=>({c:c=="#3d434a"?"var(--ink)":c,pts:p.map((y,i)=>[i+2,y])})),over:(X,Y)=>Object.values(H).map(([c,p],i)=>p.map((y,j)=>`<circle cx="${X(j+2)}" cy="${Y(y)}" r="5" fill="${i?c:"var(--ink)"}"/>`).join("")+`<text class="lb halo" x="${X(2)+10}" y="${Y(p[0])+(i==1?16:i==0?18:-6)}">${N[i]}</text><text class="lb" x="${X(5)+9}" y="${Y(p[3])+5+(i==3?4:0)}">${n2[i]}</text>`).join("")});dr();redraw=dr}
 hub(g);structs($("#sv"),g.st,g.st[0]);
 $("#gph")?.addEventListener("click",()=>{S.ph=g.id;location.hash="photos"});
 $("#gq").onclick=()=>{newQuiz(g.id,"all");location.hash="quiz"}};
const hub=g=>{const h=g.hub,n=h.s.length,P=h.s.map((_,i)=>{const a=(i/n*360-90)*Math.PI/180;return[50+38*Math.cos(a),50+41*Math.sin(a)]});let cur=0;
 $("#hub").innerHTML=`<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${P.map(p=>`<line x1="50" y1="50" x2="${p[0]}" y2="${p[1]}" stroke="${g.col}" stroke-width="2" vector-effect="non-scaling-stroke"/>`).join("")}</svg><strong><span>${F(h.c)}</span></strong>${h.s.map((s,i)=>`<button type="button" data-i="${i}" style="left:${P[i][0]}%;top:${P[i][1]}%">${F(s[0]=="CuO"||s[0]=="R_2C=O"?s[0]:"+ "+s[0])}</button>`).join("")}`;
 const show=i=>{cur=i;$$("#hub button").forEach((b,j)=>b.setAttribute("aria-pressed",i==j));const s=h.s[i];$("#hd").innerHTML=`<p class="sm">${F(h.c)} with ${F(s[0])} gives</p><p class="big" style="font-size:38px">${F(s[1])}</p>${eq(s[2])}<p style="margin-top:12px">${F(s[3])}</p>`};
 show(0);$("#hub").onclick=e=>{const b=e.target.closest("button");if(b)show(+b.dataset.i)}};
const structs=(box,list,cur)=>{if(!list.includes(cur))cur=list[0];box.innerHTML=`<div class="pick" role="group" aria-label="Structure">${list.map(k=>`<button type="button" data-k="${k}">${STRUCT[k].f=="C"?STRUCT[k].n:F(STRUCT[k].f)}</button>`).join("")}</div><div class="two wide"><div class="vbox"><canvas class="v3" aria-label="Rotating model. Drag or use the arrow keys to turn it."></canvas><div class="ctl"><button type="button" data-a="fill" aria-pressed="false">Full-size atoms</button><button type="button" data-a="lab" aria-pressed="false">Labels</button><button type="button" data-a="in" aria-label="Zoom in">+</button><button type="button" data-a="out" aria-label="Zoom out">−</button></div></div><div class="nt" aria-live="polite" style="align-self:center"></div></div>`;
 const cv=$("canvas",box),v=mount3D(cv,STRUCT[cur]);stops.push(v.stop);
 const show=k=>{cur=k;v.set(STRUCT[k]);$$(".pick button",box).forEach(b=>b.setAttribute("aria-pressed",b.dataset.k==k));const s=STRUCT[k],el=[...new Set(s.at.map(a=>a[0]))];$(".nt",box).innerHTML=`<p class="big" style="font-size:34px">${F(s.f)}</p><h3>${s.n}</h3><p>${F(s.note)}</p><div class="key">${el.map(e=>`<span><i style="background:${ATOMCOL[e]};border-radius:50%"></i>${E[e].n}</span>`).join("")}</div>`;return k};show(cur);
 box.onclick=e=>{const b=e.target.closest("button");if(!b)return;if(b.dataset.k){const k=show(b.dataset.k);if(box.id=="all3")S.st=k;return}const a=b.dataset.a;if(a=="in"||a=="out")return v.zoom(a=="in"?1.2:1/1.2);const on=b.getAttribute("aria-pressed")!="true";b.setAttribute("aria-pressed",on);a=="fill"?v.fill(on):v.labels(on)}};

/* textbook excerpts */
const cite=f=>`${BOOKS[f[1]][0]}, ${f[2].replace(/^Fig(s?)\./,"Fig$1.")}, p.\u00a0${f[3]}`,figAll=()=>Object.values(FIG).flat();
const figBtn=f=>`<button type="button" class="fig pg" data-fig="${f[0]}" aria-label="About ${f[2]}: ${f[7]}"><b>${f[2]}</b><span>page ${f[3]}</span><small>${BOOKS[f[1]][0]}</small></button>`;
const figRow=f=>`<figure class="fr">${figBtn(f)}<figcaption><h3>${F(f[5])}</h3><p>${F(f[6])}</p><p class="sm">${cite(f)}</p></figcaption></figure>`;
const figLinks=(id,i)=>FIG[id].filter(f=>f[4]==i).map(f=>`<button type="button" class="see" data-fig="${f[0]}">${f[2]}, ${BOOKS[f[1]][0].split(" ")[0].replace(",","")} p. ${f[3]}</button>`).join("");
const note=n=>`<article><h3>${F(n[0])}</h3><p>${F(n[1])}</p><p class="sm">${n[2]}</p></article>`;
const dlg=document.createElement("dialog");dlg.className="big-fig";dlg.setAttribute("aria-labelledby","dh");document.body.append(dlg);
const openFig=k=>{const f=figAll().find(x=>x[0]==k);dlg.innerHTML=`<div class="dt"><h2 id="dh">${F(f[5])}</h2><button type="button" class="x">Close</button></div><p><b>Open your book at page ${f[3]}.</b> ${f[7]}.</p><p>${F(f[6])}</p><p class="sm">${BOOKS[f[1]][1]}. ${f[2]}, page ${f[3]}.</p>`;dlg.showModal();dlg.scrollTop=0};
document.addEventListener("click",e=>{const b=e.target.closest("[data-fig]");if(b)return openFig(b.dataset.fig);if(e.target==dlg||e.target.closest(".big-fig .x"))dlg.close()});
addEventListener("hashchange",()=>dlg.open&&dlg.close());
const vBook=()=>{const L=figAll();main.innerHTML=head("From the textbooks",`${L.length} figures and tables worth knowing. Open your own book at the page shown and read it with the notes here.`)+`<section><div class="wrap">${chips("bf",S.bk??="all")}<div id="bl"></div></div></section>`;const show=v=>{S.bk=v;$("#bl").innerHTML=GROUPS.filter(g=>v=="all"||g.id==v).map(g=>`<h2 style="margin-top:26px"><a href="#${g.id}">${g.n}</a></h2><div class="shelf">${FIG[g.id].map(f=>`<figure>${figBtn(f)}<figcaption><b>${F(f[5])}</b><br><span class="sm">${cite(f)}</span></figcaption></figure>`).join("")}</div>`).join("")};show(S.bk);chipOn("bf",show)};

/* real photographs and history */
const PH=Object.fromEntries(PHOTOS.map(p=>[p[0],p])),phAlt=p=>U(p[3]+". "+p[4]).replace(/"/g,"&quot;"),credit=p=>p[6]?`<a href="${p[6]}" target="_blank" rel="noopener">${p[5]}</a>`:p[5];
const phBtn=(p,l=1)=>`<button type="button" class="ph${p[7]/p[8]<.85||p[7]/p[8]>1.9?" fit":""}" data-ph="${p[0]}" aria-label="Enlarge: ${phAlt(p)}"><img src="photo/${p[0]}.webp" alt="${phAlt(p)}" width="${p[7]}" height="${p[8]}"${l?' loading="lazy"':""}></button>`;
const phTile=p=>`<figure>${phBtn(p)}<figcaption><b>${F(p[3])}</b><p>${F(p[4])}</p><p class="cr">${credit(p)}</p></figcaption></figure>`;
const inG=(p,id)=>p[2].split(" ").includes(id),inE=(p,s)=>p[1].split(" ").includes(s),gallery=L=>`<div class="gal">${L.map(phTile).join("")}</div>`;
const openPh=k=>{const p=PH[k],el=p[1].split(" ").filter(Boolean);dlg.innerHTML=`<div class="dt"><h2 id="dh">${F(p[3])}</h2><button type="button" class="x">Close</button></div><img class="pi" src="photo/${k}.webp" alt="${phAlt(p)}" width="${p[7]}" height="${p[8]}"><p>${F(p[4])}</p><p class="sm">${credit(p)}</p>${el.length?`<div class="go">${el.map(s=>`<a href="#el-${s.toLowerCase()}">${E[s].n}</a>`).join("")}</div>`:""}`;dlg.showModal();dlg.scrollTop=0};
document.addEventListener("click",e=>{const b=e.target.closest("[data-ph]");if(b)openPh(b.dataset.ph)});
const hist=h=>`<li><b class="when">${h[1]}</b><div class="ht"><h3>${F(h[3])}</h3><p>${F(h[4])}</p>${h[7]?`<p class="fix"><b>Note.</b> ${F(h[7])}</p>`:""}<p class="cr">${h[6]?`Course slides, ${G[h[0]].n.toLowerCase()}, slide ${h[6]}`:"Added here, not in the slides"}</p></div>${h[5]?phBtn(PH[h[5]]):""}</li>`;
const histOf=id=>`<ol class="hist">${HIST.filter(h=>h[0]==id).map(hist).join("")}</ol>`;
const vPhotos=()=>{main.innerHTML=head("Real photographs",`${PHOTOS.length} photos of elements, minerals, uses and people. Every one shows its source.`)+`<section><div class="wrap">${chips("pf",S.ph??="all")}<div id="pl"></div></div></section>`;const show=v=>{S.ph=v;$("#pl").innerHTML=gallery(PHOTOS.filter(p=>v=="all"||inG(p,v)))};show(S.ph);chipOn("pf",show)};
const vHist=()=>{main.innerHTML=head("The history","The story told in the course slides, with dates checked and a few steps added.")+`<section><div class="wrap">${chips("hf",S.hg??="all")}<div class="seg" id="ho" role="group" aria-label="Order"><button type="button" data-v="s" aria-pressed="${S.ho!="d"}">Slide order</button><button type="button" data-v="d" aria-pressed="${S.ho=="d"}">By date</button></div><div id="hl"></div></div></section>`;
 const show=()=>{const L=HIST.filter(h=>S.hg=="all"||h[0]==S.hg);$("#hl").innerHTML=S.ho=="d"?`<ol class="hist">${[...L].sort((a,b)=>a[2]-b[2]).map(hist).join("")}</ol>`:GROUPS.filter(g=>S.hg=="all"||g.id==S.hg).map(g=>`<h2 style="margin-top:26px"><a href="#${g.id}">${g.n}</a></h2>${histOf(g.id)}`).join("")};show();chipOn("hf",v=>{S.hg=v;show()});chipOn("ho",v=>{S.ho=v;show()})};

/* one element */
const vEl=e=>{const o=e.M,g=gOf(e.s),pics=PHOTOS.filter(p=>inE(p,e.s)),pic=pics.find(p=>p[0].startsWith("e-")),P=ELS[e.z-2],N=ELS[e.z],fact=(l,v)=>v!=null&&v!==""?`<div><dt>${l}</dt><dd>${v}</dd></div>`:"",K=v=>v==null?null:`${nf(v)} K (${nf(Math.round(v-273.15))} °C)`;
 const col=g?g.col:"#57493a",cfg=e.c.replace(/([spdf])(\d+)/g,"$1<sup>$2</sup>").replace(/([spdf])(?=\s|$)/g,"$1<sup>1</sup>"),ox=e.ox.filter(Boolean).map(x=>(x>0?"+":"−")+Math.abs(x)).join(", ");
 const rel=o?RES.filter(r=>r[1]==g.id&&(new RegExp("\\b"+e.n+"|"+({Al:"alumin|Alumin",B:"[Bb]or[aio]",H:".",C:"[Cc]arbon|fullerene",Si:"[Ss]ilicon",N:"nitrogen|N_|[Aa]mmonia",P:"phosph",Bi:"[Bb]ismuth",Xe:"xenon",Kr:"krypton",Ar:"HArF",He:"helium",Pb:"[Ll]ead",F:"[Ff]luor",S:"sulf",Na:"sodium",Li:"lithium",Ca:"calcium",Mg:"agnesium",Be:"eryll",Ra:"Radium",In:"Indium",As:"arsenide",Ga:"$^"}[e.s]||"$^"),"")).test(r[2])).slice(0,3):[];
 main.innerHTML=`<div style="--g:${col}"><div class="band"><div class="wrap eh"><div class="sq"><span>${e.z}</span><b>${e.s}</b><span>${e.m}</span></div><div><p class="crumb">${g?`<a href="#${g.id}">${g.n}</a>`:e.g==0?(e.p==6?"Lanthanoids":"Actinoids"):"Group "+e.g+", d block"}</p><h1 tabindex="-1">${e.n}</h1><div class="ar" lang="ar" dir="rtl" style="text-align:left">${o?o.ar:OTHER[e.s][0]}</div><p>${F(o?o.k:OTHER[e.s][1])}</p></div>${pic?`<figure class="hp">${phBtn(pic,0)}<figcaption>${F(pic[3])}</figcaption></figure>`:""}</div></div>
 <section><div class="wrap"><dl>${fact("Configuration",cfg)}${fact("Main oxidation states",ox)}${fact("Electronegativity",e.en&&e.en.toFixed(1))}${fact("First ionization energy",e.ie&&nf(e.ie,1)+" kJ mol⁻¹")}${e.s=="As"?fact("Sublimes at",K(887)):e.s=="C"?fact("Melting point","diamond: above 3800 K"):fact("Melting point",K(e.mp))}${e.s=="As"?"":fact("Boiling point",K(e.bp))}${fact("Density",e.d&&(e.d<.1?nf(e.d*1000,3)+" g L⁻¹":e.d+" g cm⁻³"))}${fact(o?"Radius":"Covalent radius",e.r&&Math.round(e.r)+" pm")}${fact("Discovered",o?F(o.f):e.y||"known since antiquity")}${fact("Name",F(o?o.nm:e.o.replace(/\.$/,"")))}</dl></div></section>
 ${o?`<section class="soft"><div class="wrap two"><div><h2>Where it is and how it is won</h2><p>${F(o.oc)}</p><p>${F(o.ex)}</p><h2 style="margin-top:34px">Used for</h2><ul>${o.u.map(u=>`<li>${F(u)}</li>`).join("")}</ul></div><div>${o.r.length?`<h2>Reactions to know</h2>${o.r.map(eq).join("")}`:""}<h2 style="margin-top:34px">Worth knowing</h2><p>${F(o.x)}</p></div></div></section>`:""}
 ${pics.length?`<section><div class="wrap"><h2>Real photographs</h2>${gallery(pics)}</div></section>`:""}
 <section${pics.length?' class="soft"':""}><div class="wrap two"><div><h2>Watch</h2>${o&&o.v?vid(o.v,(e.s=="Si"?"From sand to silicon chip, how its made":e.n+", Periodic Table of Videos")):vidSearch(e)}${o?Object.entries(VID).filter(([k,v])=>g.vid.includes(k)&&v[0]!=o.v&&new RegExp(e.n.slice(0,5),"i").test(v[1])).map(([k])=>"<br>"+vk(k)).join(""):""}</div>${rel.length?`<div><h2>From the journals</h2>${rel.map(paper).join("")}</div>`:""}</div></section>
 <div class="wrap pn">${P?`<a href="#el-${P[1].toLowerCase()}">← ${P[2]}</a>`:"<span></span>"}<a href="#table">Table</a>${N?`<a href="#el-${N[1].toLowerCase()}">${N[2]} →</a>`:"<span></span>"}</div></div>`};
const vidSearch=e=>`<a class="yt" href="https://www.youtube.com/results?search_query=${encodeURIComponent(e.n+" Periodic Table of Videos")}" target="_blank" rel="noopener">${YT}<span>Search YouTube for ${e.n.toLowerCase()} in the Periodic Table of Videos</span></a>`;

/* lists */
const head=(t,p)=>`<div class="hero"><div class="wrap"><h1 tabindex="-1">${t}</h1><p>${p}</p></div></div>`;
const chips=(id,cur)=>`<div class="seg" id="${id}" role="group" aria-label="Group"><button type="button" data-v="all" aria-pressed="${cur=="all"}">All</button>${GROUPS.map(g=>`<button type="button" data-v="${g.id}" aria-pressed="${cur==g.id}">${g.n}</button>`).join("")}</div>`;
const chipOn=(id,f)=>$("#"+id).onclick=e=>{const b=e.target.closest("button");if(!b)return;$$("#"+id+" button").forEach(x=>x.setAttribute("aria-pressed",x==b));f(b.dataset.v)};
const vGroups=()=>main.innerHTML=head("Nine families","Hydrogen, seven main groups from the course, and the noble gases.")+`<section><div class="wrap grid nine">${GROUPS.map(gTile).join("")}</div></section>`;
const vLabs=()=>main.innerHTML=head("Eight labs","Change one thing, see what the chemistry does.")+`<section><div class="wrap grid">${Object.entries(TOOLS).map(lTile).join("")}</div></section>`;
const vLab=k=>{const t=TOOLS[k],s=S.tools[k]??={};main.innerHTML=head(F(t.n),F(t.b))+`<section><div class="wrap" id="lab">${t.h(s)}<div style="margin-top:22px">${vk(t.v)}</div></div></section><section class="soft"><div class="wrap"><h2>Other labs</h2><div class="grid">${Object.entries(TOOLS).filter(x=>x[0]!=k).map(lTile).join("")}</div></div></section>`;
 const r=$("#lab"),out=()=>$$("input[type=range]",r).forEach(i=>{const o=$("#"+i.id+"-o");if(o)o.textContent=nf(+i.value)+(i.dataset.u?" "+i.dataset.u:"")});
 r.addEventListener("input",()=>requestAnimationFrame(out));t.on(r,s);out();redraw=t.draw||null};
const vStr=()=>{main.innerHTML=head("Structures you can turn",Object.keys(STRUCT).length+" models. Drag to rotate.")+`<section><div class="wrap" id="all3"></div></section>`;structs($("#all3"),Object.keys(STRUCT),S.st)};
const vRes=()=>{main.innerHTML=head("From the journals","Papers from 1985 to 2026 that changed what these elements can do.")+`<section><div class="wrap">${chips("rf",S.res)}<div id="rl"></div></div></section>`;const show=v=>{S.res=v;$("#rl").innerHTML=RES.filter(r=>v=="all"||r[1]==v).map(paper).join("")};show(S.res);chipOn("rf",show)};
const vVid=()=>{const L=[...GROUPS.map(g=>[g.n,g.col,[...new Set([...g.t.map(t=>t[3]),...g.vid])].map(k=>VID[k]).concat(g.m.filter(s=>MAIN[s].v&&s!="Si").map(s=>[MAIN[s].v,E[s].n+" - Periodic Table of Videos"]))]),["Labs","",["born","frost","elling"].map(k=>VID[k])]];
 main.innerHTML=head("Videos","Demonstrations, plants and explanations on YouTube. They open in a new tab.")+`<section><div class="wrap"><label class="sm" for="vf" style="display:block">Search the titles</label><input class="find" id="vf" type="search" autocomplete="off"><div id="vl"></div></div></section>`;
 const show=()=>{const q=$("#vf").value.trim().toLowerCase(),done=new Set();$("#vl").innerHTML=L.map(([n,c,v])=>{const x=v.filter(i=>!done.has(i[0])&&(n+" "+i[1]).toLowerCase().includes(q)&&done.add(i[0]));return x.length?`<h2 style="margin-top:28px">${n}</h2><div class="vids">${x.map(i=>vid(...i)).join("")}</div>`:""}).join("")||"<p>No title matches. Try the name of an element.</p>"};show();$("#vf").oninput=show};

/* quiz */
const LV={B:"● Basic",I:"▲ Intermediate",A:"◆ Advanced"};
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const newQuiz=(g,l)=>{const q=mix(QUIZ.map((x,i)=>i).filter(i=>(g=="all"||QUIZ[i][0]==g)&&(l=="all"||QUIZ[i][1]==l))).slice(0,10);S.qs={g,l,q,i:0,ok:0,a:null,o:q.map(()=>mix([0,1,2,3])),miss:[]}};
const vQuiz=()=>{S.qs||newQuiz("all","all");const Q=S.qs;main.innerHTML=head("Quiz","Ten questions at a time, from any group.")+`<section><div class="wrap">${chips("qg",Q.g)}<div class="seg" id="ql" role="group" aria-label="Level"><button type="button" data-v="all" aria-pressed="${Q.l=="all"}">All levels</button>${Object.entries(LV).map(([k,l])=>`<button type="button" data-v="${k}" aria-pressed="${Q.l==k}">${l}</button>`).join("")}</div><div id="qb" style="max-width:760px"></div></div></section>`;
 chipOn("qg",v=>{newQuiz(v,S.qs.l);ask()});chipOn("ql",v=>{newQuiz(S.qs.g,v);ask()});ask()};
const ask=()=>{const Q=S.qs,b=$("#qb"),n=Q.q.length;if(Q.i>=n){b.innerHTML=`<p class="big" style="font-size:40px">${Q.ok} of ${n} right</p>${Q.miss.length?`<h3>Look at these again</h3>${Q.miss.map(i=>`<p><b>${F(QUIZ[i][2])}</b><br>${F(QUIZ[i][3][0])}. ${F(QUIZ[i][4])} <a href="#${QUIZ[i][0]}">${G[QUIZ[i][0]].n}</a></p>`).join("")}`:"<p>Every one. Try a harder level.</p>"}<button class="btn" type="button">New questions</button>`;$(".btn",b).onclick=()=>{newQuiz(Q.g,Q.l);ask()};return}
 const q=QUIZ[Q.q[Q.i]];b.innerHTML=`<p class="sm">Question ${Q.i+1} of ${n}, ${G[q[0]].n}, ${LV[q[1]]}</p><div class="prog"><i style="width:${Q.i/n*100}%"></i></div><h2>${F(q[2])}</h2>${Q.o[Q.i].map(k=>`<button class="opt" type="button" data-k="${k}">${F(q[3][k])}</button>`).join("")}<div id="qa" aria-live="polite"></div>`;
 const done=()=>{$$(".opt",b).forEach(x=>{x.disabled=true;if(x.dataset.k=="0")x.classList.add("r");else if(+x.dataset.k==Q.a)x.classList.add("w")});$("#qa").innerHTML=`<p style="margin-top:14px"><b>${Q.a==0?"Right.":"Not this one."}</b> ${F(q[4])}</p><button class="btn" type="button">${Q.i+1<n?"Next question":"See the result"}</button>`;$("#qa .btn").onclick=()=>{Q.i++;Q.a=null;ask()}};
 if(Q.a!=null)done();b.onclick=e=>{const x=e.target.closest(".opt");if(!x||Q.a!=null)return;Q.a=+x.dataset.k;if(Q.a==0)Q.ok++;else Q.miss.push(Q.q[Q.i]);done()}};

/* routing */
let redraw=null,first=true;
const R={table:vTable,groups:vGroups,photos:vPhotos,history:vHist,textbook:vBook,labs:vLabs,structures:vStr,research:vRes,videos:vVid,quiz:vQuiz};
const route=()=>{let h=location.hash.slice(1);if(h=="main"){main.focus();return}stops.forEach(f=>f());stops=[];redraw=null;
 const el=h.startsWith("el-")&&Object.values(E).find(e=>e.s.toLowerCase()==h.slice(3)),lab=h.startsWith("lab-")&&TOOLS[h.slice(4)];let nav=h;
 if(el){vEl(el);nav="table"}else if(lab){vLab(h.slice(4));nav="labs"}else if(G[h]){vGroup(G[h]);nav="groups"}else{if(!R[h])h=nav="table";R[h]()}
 $$("#nav a").forEach(a=>a.getAttribute("href")=="#"+nav?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current"));
 const c=$("#nav [aria-current]");if(c)$("#nav").scrollLeft=c.offsetLeft-$("#nav").offsetLeft-60;
 if(!first){scrollTo(0,0);$("h1",main)?.focus({preventScroll:true})}first=false};
let W=0;const wide=new ResizeObserver(()=>{if(main.clientWidth!=W){W=main.clientWidth;redraw?.()}});
const start=d=>{if(d&&d.mode)S={...S,...d};route();addEventListener("hashchange",route);W=main.clientWidth;wide.observe(main);window.claude?.hot?.snapshot?.(()=>JSON.parse(JSON.stringify(S)))};
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data??{});
}
