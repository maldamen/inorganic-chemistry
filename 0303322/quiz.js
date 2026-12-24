/* Daily quiz (5 questions a day) and unlimited practice. Load after the chN.js files and before the qN.js files.
   A chapter with no qN.js still works: it uses its quiz slides only. How to write a qN.js: README.md, "Daily quiz". */
(()=>{'use strict';
/* ---------- formatting ---------- */
const mi=s=>String(s).replace(/-/g,'−');
const th=v=>{const s=mi(Math.round(v));return Math.abs(v)>=9999.5?s.replace(/\B(?=(\d{3})+$)/g,' '):s};
const fx=(v,d=0)=>{const s=(+v).toFixed(d);return d?mi(/^-0\.?0*$/.test(s)?s.slice(1):s):th(v)};
const sg=(v,n=3)=>{if(!v)return'0';const a=Math.abs(v);if(a>=1e5||a<1e-3){const[m,e]=v.toExponential(n-1).split('e');return mi(m)+' × 10^{'+mi(+e)+'}'}
  const p=+v.toPrecision(n);return Math.abs(p)>=10**(n-1)?th(p):mi(v.toPrecision(n))};
const pm=(v,d=0)=>(v>0?'+':'')+fx(v,d);
const chg=q=>q?'^{'+(Math.abs(q)>1?Math.abs(q):'')+(q>0?'+':'−')+'}':'';
const sub=n=>n>1?'_{'+n+'}':'';
const html=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/_\{([^}]*)\}/g,'<sub>$1</sub>').replace(/\^\{([^}]*)\}/g,'<sup>$1</sup>')
  .replace(/_(.)/gu,'<sub>$1</sub>').replace(/\^(.)/gu,'<sup>$1</sup>').replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\*(.+?)\*/g,'<i>$1</i>').replace(/(\d) (?=\d{3}(?!\d))/g,'$1&nbsp;').replace(/(\S)–(?=\S)/g,'$1\u2060–\u2060').replace(/\n/g,'<br>');
/* ---------- elements 1 to 54 ---------- */
const SY='H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe'.split(' ');
const ORD=[[1,0],[2,0],[2,1],[3,0],[3,1],[4,0],[3,2],[4,1],[5,0],[4,2],[5,1]],EXC={24:[5,1],29:[10,1],41:[4,1],42:[5,1],44:[7,1],45:[8,1],46:[10,0],47:[10,1]};
function shells(Z,q=0){let c=[],n=q<0?Z-q:Z;for(const[a,l]of ORD){const e=Math.min(n,4*l+2);if(e>0)c.push([a,l,e]);n-=e}
  const x=EXC[q<0?Z-q:Z];if(x){const s=Z<40?4:5;c=c.filter(o=>!(o[0]==s&&o[1]==0||o[0]==s-1&&o[1]==2));if(x[1])c.push([s,0,x[1]]);c.push([s-1,2,x[0]])}
  for(let k=q;k>0;k--){c.sort((a,b)=>b[0]-a[0]||b[1]-a[1]);if(!--c[0][2])c.shift()}
  return c.sort((a,b)=>a[0]-b[0]||a[1]-b[1])}
const CORE=[[36,'Kr'],[18,'Ar'],[10,'Ne'],[2,'He']];
function config(Z,q=0){const c=shells(Z,q),e=Z-q;let pre='',out=c;for(const[n,y]of CORE)if(e==n&&Z!=n&&String(shells(n))==String(c))return'['+y+']';for(const[n,s]of CORE)if(e>n&&Z>n){const k=shells(n);if(k.every(a=>c.some(b=>b[0]==a[0]&&b[1]==a[1]&&b[2]==a[2]))){pre='['+s+']';out=c.filter(b=>!k.some(a=>a[0]==b[0]&&a[1]==b[1]));break}}
  return pre+out.map(([n,l,e])=>n+'spd'[l]+'^{'+e+'}').join('')}
const unpaired=(Z,q=0)=>shells(Z,q).reduce((s,[,l,e])=>s+(e<=2*l+1?e:4*l+2-e),0);
const period=Z=>[2,10,18,36,54].findIndex(n=>Z<=n)+1;
const group=Z=>{if(Z<3)return Z==1?1:18;const p=period(Z),k=Z-[0,2,10,18,36][p-1];return p<4?(k<3?k:k+10):k};
const Zof=s=>SY.indexOf(s)+1;
/* ---------- random numbers from a seed ---------- */
const hash=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.codePointAt(0),16777619);return h>>>0};
function R(seed){let a=hash(String(seed));const f=()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
  const r={f,i:(a,b)=>a+Math.floor(f()*(b-a+1)),                                 // whole number a..b
    x:(a,b,s)=>+(a+s*Math.floor(f()*(Math.round((b-a)/s)+1))).toFixed(8),         // a..b in steps of s
    p:l=>l[Math.floor(f()*l.length)],sh:l=>{l=[...l];for(let i=l.length-1;i>0;i--){const j=Math.floor(f()*(i+1));[l[i],l[j]]=[l[j],l[i]]}return l},k:(l,n)=>r.sh(l).slice(0,n),
    // words: right answer, wrong answers (three are used), explanation
    M:(q,a,w,e)=>({q,e,o:r.sh([[a,1],...r.sh([...new Set(w)].filter(x=>x!==a)).slice(0,3).map(x=>[x,0])])}),
    // number: right value, values that come from typical mistakes, format, explanation
    N:(q,v,w,fm,e)=>{const t=[[v,1]],seen=[fm(v)];const add=x=>{if(t.length<4&&isFinite(x)&&Math.abs(x-v)>.03*Math.abs(v)&&!seen.includes(fm(x))){t.push([x,0]);seen.push(fm(x))}};w.forEach(add);r.sh([.5,2,1.5,.7,3,.3]).forEach(k=>add(v*k));return{q,e,o:t.sort((a,b)=>a[0]-b[0]).map(([x,k])=>[fm(x),k])}},
    // whole number, never below lo
    I:(q,v,w,e,fm=mi,lo=0)=>{const s=[...new Set([...w,...r.sh([v-1,v+1,v+2,v-2]),v+3,v+4])].filter(x=>x!==v&&x>=lo&&Number.isInteger(x)).slice(0,3);return{q,e,o:[v,...s].sort((a,b)=>a-b).map(x=>[fm(x),+(x===v)])}},
    // "which of these ...": one from yes, three from no
    W:(q,yes,no,e)=>{const a=r.p(yes);return r.M(q,a,no.filter(x=>x!==a),typeof e=='function'?e(a):e)},
    // put in order: l already in the right order
    S:(q,l,e,sep=' < ')=>{const a=l.join(sep),w=new Set([[...l].reverse().join(sep)]);for(let i=0;i<40&&w.size<4;i++){const s=r.sh(l).join(sep);if(s!==a)w.add(s)}return{q,e,o:r.sh([[a,1],...[...w].slice(0,3).map(x=>[x,0])])}}};return r}
const lib=self.QL={mi,th,fx,sg,pm,chg,sub,SY,Zof,shells,config,unpaired,period,group};
if(typeof document=='undefined'){self.QZ={R,html,lib};return}
/* ---------- choosing questions ---------- */
const C=self.COURSE,LV={B:'● Basic',I:'▲ Intermediate',A:'◆ Advanced'},PLAN=['B','B','I','I','A'];
const pool=ch=>{const D=self.CH[ch],s=[];D.parts.forEach((p,i)=>p.s.forEach(x=>{if(x.k=='quiz')s.push([x.lv,i+1,r=>({raw:1,q:x.q,e:'',o:r.sh(x.o.map(o=>[o[0],o[1]?1:0,o[2]]))})])}));return[...((self.Q||{})[ch]||[]),...s]};
const make=(g,seed)=>{const r=R(seed),x=g[2](r),h=x.raw?t=>t:html;return{lv:g[0],part:g[1],q:h(x.q),e:h(x.e),o:x.o.map(o=>[h(o[0]),o[1],o[2]||''])}};
const today=()=>{try{return new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Amman',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date())}catch(e){return new Date().toISOString().slice(0,10)}};
const dayNo=d=>Math.round(Date.parse(d+'T00:00:00Z')/864e5),dayStr=n=>new Date(n*864e5).toISOString().slice(0,10);
// every level walks through its own shuffled list, so a question type returns only after the others were used
function daily(ch,d){const P=pool(ch),n=dayNo(d),used=new Set();return PLAN.map((lv,j)=>{let L=P.map((g,i)=>i).filter(i=>P[i][0]==lv);if(!L.length)L=P.map((g,i)=>i);const per=PLAN.filter(x=>x==lv).length;let p=n*per+PLAN.slice(0,j).filter(x=>x==lv).length,i,t=0;
  let x;do{const l=R(C.code+ch+lv+Math.floor(p/L.length)).sh(L);i=l[p%L.length];p++;x=make(P[i],C.code+'/'+ch+'/'+d+'/'+j)}while((used.has(i)||used.has(x.q))&&++t<L.length);used.add(i).add(x.q);return x})}
/* ---------- memory on this device ---------- */
const KEY='z'+C.code;let S={d:{},p:{}};try{S=Object.assign(S,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const got=(ch,d)=>((S.d[ch]||{})[d])||[];                       // list of 1 or 0, with the option picked: [[right,option],...]
const score=l=>l.filter(x=>x[0]).length;
const streak=ch=>{let n=dayNo(today()),k=0;if(got(ch,dayStr(n)).length<5)n--;while(got(ch,dayStr(n)).length>=5){k++;n--}return k};
const status=ch=>{const l=got(ch,today());return l.length>=5?`${score(l)} of 5 today`:l.length?`${l.length} of 5 answered`:'5 new questions'};
/* ---------- pages ---------- */
document.head.insertAdjacentHTML('beforeend',`<style>
.qz{max-width:860px!important}.qz .opts{display:grid;gap:10px;margin:18px 0}.qz .opts button{display:flex;gap:14px;align-items:baseline;text-align:left;border-radius:14px;background:var(--lblue);color:var(--ink);font:clamp(17px,1.4vw,20px)/1.45 "Nunito Sans",sans-serif;padding:12px 18px;overflow-wrap:anywhere}
.qz .opts button:disabled{opacity:1}.qz .opts b{font-family:Jost,sans-serif}.qz .opts .ok{background:var(--lteal);outline:2px solid var(--teal)}.qz .opts .no{background:var(--lcoral);outline:2px solid var(--coral)}.qz .opts .dim{background:var(--card)}
.map button{flex-wrap:wrap}.map button>span:first-child{flex:1 1 150px}.qz .box,.qz summary{overflow-wrap:anywhere}.qz .qq{overflow-wrap:anywhere;font-size:clamp(19px,1.9vw,25px);line-height:1.45;font-weight:700;margin-top:14px}.dots{display:flex;gap:8px;align-items:center}.dots i{width:30px;height:30px;border-radius:50%;background:var(--lgrey);display:grid;place-items:center;font:600 15px Jost,sans-serif}.dots .r{background:var(--teal);color:var(--fix)}.dots .w{background:var(--coral);color:var(--fix)}.dots .now{outline:3px solid var(--blue)}
.qz .bar2{display:flex;gap:12px 18px;flex-wrap:wrap;align-items:center;justify-content:space-between}.qz .bar2 label{margin:0;font-size:15px;flex:1 1 200px}.qz .big{font:700 clamp(40px,7vw,64px)/1 Jost,sans-serif}.qz details{border-radius:14px;background:var(--card);padding:12px 18px;margin-bottom:10px}.qz summary{cursor:pointer;min-height:28px}.qz .acts{display:flex;gap:12px;flex-wrap:wrap;margin-top:18px}
.qcards{display:grid;gap:14px;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));margin:18px 0 26px}.qcards button{display:block;text-align:left;border-radius:18px;padding:18px 22px;color:#fff;font-size:22px}.qcards small{display:block;font:16px/1.4 "Nunito Sans",sans-serif;margin-top:4px}.qday{background:var(--dteal-f)}.qprac{background:var(--navy-f)}
</style>`);
const cards=ch=>`<div class="qcards"><button class="qday" data-qz="${ch}-daily">Daily quiz<small>${status(ch)}${streak(ch)>1?` · ${streak(ch)} days in a row`:''}</small></button><button class="qprac" data-qz="${ch}-practice">Unlimited practice<small>${S.p[ch]?`${S.p[ch][0]} right of ${S.p[ch][1]} so far`:'New questions, as many as you like'}</small></button></div>`;
const homeCards=(F)=>`<h2 style="margin:30px 0 4px">Today’s questions</h2><p>Five for each chapter. They change every day at midnight, Amman time.</p><div class="map">${C.chapters.filter(c=>self.CH[c[0]]).map((c,k)=>`<button style="background:var(--${F[k%4]})" data-qz="${c[0]}-daily"><span>${/^\d/.test(c[2]||c[0])?'Chapter ':''}${c[2]||c[0]}<small>${c[1]}</small></span><span>${status(c[0])}</span></button>`).join('')}</div>`;
const pill=l=>`<span class="pill ${l}">${LV[l]}</span>`;
const nice=d=>new Date(d+'T12:00:00Z').toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long',timeZone:'UTC'});
function body(x,pick){const done=pick!=null;return`<p class="qq">${x.q}</p><div class="opts">${x.o.map((o,n)=>`<button data-k="${n}" ${done?'disabled':''} class="${!done?'':o[1]?'ok':n==pick?'no':'dim'}"><b>${'ABCD'[n]}</b><span>${o[0]}</span></button>`).join('')}</div>`}
function why(x,pick){const o=x.o[pick],a=x.o.findIndex(p=>p[1]);return`<div class="box txt" style="background:var(--${o[1]?'lteal':'lcoral'})" role="status"><b>${o[1]?'✓ Correct.':`✗ The answer is ${'ABCD'[a]}.`}</b> ${o[2]&&!o[1]?o[2]+' ':''}${x.e||x.o[a][2]}</div>`}
let keys=null;
const after=box=>{box.querySelector('[data-nx]').focus({preventScroll:true});box.querySelector('.acts').scrollIntoView({block:'nearest'})};
function open(m,ch,mode,go){const D=self.CH[ch],lab=D.label||`Chapter ${D.lab||D.num||ch}`;let end=()=>{};
  const box=document.createElement('div');box.className='qz';m.replaceChildren(box);
  if(mode=='daily'){const d=today(),Q=daily(ch,d);let show=null;if(got(ch,d).some((l,j)=>l[2]!=hash(Q[j].q))){delete S.d[ch][d];save()}   // the questions were edited after this device answered: start again
    
    const draw=()=>{const l=got(ch,d),n=show!=null?show:l.length,dots=`<div class="dots">${Q.map((_,j)=>`<i class="${l[j]?(l[j][0]?'r':'w'):''} ${j==n?'now':''}" aria-label="Question ${j+1}">${l[j]?(l[j][0]?'✓':'✗'):j+1}</i>`).join('')}</div>`;
      const head=`<div class="top"><h2>Daily quiz: ${lab}</h2>${dots}</div><p>${nice(d)}</p>`;
      if(n>=5){const s=score(l),k=streak(ch);box.innerHTML=head+`<div class="box note" style="display:flex;gap:10px 26px;align-items:center;flex-wrap:wrap"><span class="big">${s}/5</span><p class="txt" style="flex:1 1 240px">${s==5?'All five correct.':s>=3?'Good work. Read the ones you missed below.':'Read the answers below, then practise this chapter.'}${k>1?` You have done this chapter ${k} days in a row.`:''} Five new questions come tomorrow.</p></div><div style="margin-top:20px">${Q.map((x,j)=>`<details><summary>${l[j][0]?'✓':'✗'} &ensp;${x.q}</summary>${body(x,l[j][1])}${why(x,l[j][1])}</details>`).join('')}</div><div class="acts"><button data-qz="${ch}-practice">Practise this chapter</button><button class="q" data-qz="${ch}">Chapter map</button><button class="q" data-qz="home">Other chapters</button></div>`;return}
      const x=Q[n],p=show!=null?l[n][1]:null;box.innerHTML=head+`<div style="margin-top:14px">${pill(x.lv)} <span style="margin-left:8px;color:var(--mut)">${D.parts[x.part-1]?D.parts[x.part-1].t:''}</span></div>`+body(x,p)+(p!=null?why(x,p)+`<div class="acts"><button data-nx>${n<4?'Next question':'See my result'}</button></div>`:'')};
    const pick=k=>{if(show!=null)return;const l=[...got(ch,d)];if(l.length>=5||!Q[l.length].o[k])return;l.push([Q[l.length].o[k][1],k,hash(Q[l.length].q)]);(S.d[ch]=S.d[ch]||{})[d]=l;save();show=l.length-1;draw();after(box)};
    const next=()=>{if(show==null)return;show=null;draw();m.scrollTop=0};keys={pick,next};draw();end=()=>keys=null}
  else{const P=pool(ch);let part=0,lv='',bag=[],x,p=null,recent=[],run=0;
    const fit=()=>P.filter(g=>(!part||g[1]==part)&&(!lv||g[0]==lv));
    const fresh=()=>{for(let t=0;t<30;t++){if(!bag.length)bag=R(Math.random()).sh(fit());x=make(bag.pop(),Math.random());const k=x.q+x.o.map(o=>o[0]).sort();if(!recent.includes(k)){recent.push(k);if(recent.length>80)recent.shift();break}}p=null};
    const draw=()=>{const t=S.p[ch]||[0,0],has=l=>P.some(g=>(!part||g[1]==part)&&g[0]==l);
      box.innerHTML=`<div class="top"><h2>Practice: ${lab}</h2><p class="txt">${t[1]?`${t[0]} right of ${t[1]}`:''}${run>2?` · ${run} in a row`:''}</p></div><div class="bar2"><label>Topic<select data-f="part"><option value="0">All topics</option>${D.parts.map((q,j)=>P.some(g=>g[1]==j+1)?`<option value="${j+1}" ${part==j+1?'selected':''}>${j+1}. ${q.t.replace(/<[^>]+>/g,'')}</option>`:'').join('')}</select></label><label>Level<select data-f="lv"><option value="">All levels</option>${['B','I','A'].map(l=>`<option value="${l}" ${lv==l?'selected':''} ${has(l)?'':'disabled'}>${LV[l]}</option>`).join('')}</select></label></div><div style="margin-top:20px">${pill(x.lv)} <span style="margin-left:8px;color:var(--mut)">${D.parts[x.part-1].t}</span></div>`+body(x,p)+(p!=null?why(x,p)+`<div class="acts"><button data-nx>New question</button></div>`:`<div class="acts"><button class="q" data-nx>Skip</button></div>`)};
    box.onchange=e=>{const f=e.target.dataset.f;if(f=='part'){part=+e.target.value;if(lv&&!P.some(g=>(!part||g[1]==part)&&g[0]==lv))lv=''}else if(f=='lv')lv=e.target.value;else return;bag=[];fresh();draw();box.querySelector(`[data-f=${f}]`).focus()};
    const pick=k=>{if(p!=null||!x.o[k])return;p=k;const t=S.p[ch]||[0,0],ok=x.o[k][1];S.p[ch]=[t[0]+ok,t[1]+1];run=ok?run+1:0;save();draw();after(box)};
    const next=()=>{fresh();draw();m.scrollTop=0};keys={pick,next:()=>p!=null&&next()};fresh();draw();box.addEventListener('click',e=>{if(e.target.closest('[data-nx]')&&p==null)next()});end=()=>keys=null}
  box.addEventListener('click',e=>{const b=e.target.closest('button');if(b&&b.dataset.k!=null)keys.pick(+b.dataset.k);else if(b&&b.dataset.nx!=null&&keys)keys.next()});
  return()=>end()}
document.addEventListener('keydown',e=>{if(!keys||/INPUT|SELECT/.test(e.target.tagName)||e.ctrlKey||e.metaKey||e.altKey)return;const k='abcd'.indexOf(e.key.toLowerCase()),n='1234'.indexOf(e.key);if(e.key.length==1&&(k>=0||n>=0))keys.pick(k>=0?k:n)});
document.addEventListener('click',e=>{const b=e.target.closest('[data-qz]');if(b)location.hash=b.dataset.qz=='home'?'home':'ch'+b.dataset.qz});
self.QZ={open,cards,homeCards,daily,pool,make,today,R,html,lib};
})();
