// Small 3-D viewer on a canvas, and the structures it shows. Coordinates in Å, idealised from published bond lengths and angles.
{
const V=(...a)=>a, rad=d=>d*Math.PI/180;
const COL={H:"#f2f2f2",He:"#d9ffff",Li:"#b06ae0",Be:"#9acd32",B:"#f0a58f",C:"#4a4a4a",N:"#3558d6",O:"#dd2015",F:"#6fd04a",Na:"#8d57d8",Mg:"#54b82e",Al:"#a9a2ac",Si:"#d9b38a",P:"#ee8418",S:"#e8c61c",Cl:"#2bbf3a",K:"#7f3fc0",Ca:"#3f9f4c",Ga:"#b98080",As:"#a868c8",Br:"#9a2c22",I:"#7b1f8e",Xe:"#3f95ad",Cs:"#5a2788",Pb:"#5c6470"};
const RAD={H:.31,Li:1.0,Be:.75,B:.84,C:.76,N:.71,O:.66,F:.6,Na:1.2,Mg:1.1,Al:1.21,Si:1.11,P:1.07,S:1.05,Cl:1.02,K:1.5,Ca:1.35,Ga:1.22,As:1.19,Br:1.2,I:1.39,Xe:1.4,Cs:1.7,Pb:1.46};
const cube=(basis,a,n=1)=>{const o=[];for(const [s,x,y,z] of basis)for(let i=0;i<=n;i++)for(let j=0;j<=n;j++)for(let k=0;k<=n;k++){const p=[x+i,y+j,z+k];if(p.every(v=>v<=n+1e-6))o.push([s,...p.map(v=>(v-n/2)*a)])}return o};
const fcc=(s,d=0)=>[[s,d,d,d],[s,d,.5+d,.5+d],[s,.5+d,d,.5+d],[s,.5+d,.5+d,d]];
const near=(at,a,b,max,min=.5)=>{const o=[];at.forEach((p,i)=>at.forEach((q,j)=>{if(j<=i)return;if(!((p[0]==a&&q[0]==b)||(p[0]==b&&q[0]==a)))return;const d=Math.hypot(p[1]-q[1],p[2]-q[2],p[3]-q[3]);if(d<max&&d>min)o.push([i,j])}));return o};
const star=(c,x,dirs)=>({at:[[c,0,0,0],...dirs.map(d=>[d[3]||x,d[0],d[1],d[2]])],bo:dirs.map((_,i)=>[0,i+1])});
const T3=1/Math.sqrt(3), PHI=(1+Math.sqrt(5))/2;
const ico=[];for(const a of [1,-1])for(const b of [PHI,-PHI])ico.push([0,a,b],[a,b,0],[b,0,a]);
const S={};
const add=(k,n,f,note,g)=>S[k]={n,f,note,...g};
let at,r;
at=cube([...fcc("Na"),...fcc("Cl").map(([s,x,y,z])=>[s,(x+.5)%1,y,z])],5.64);
add("NaCl","Rock salt","NaCl","Each ion has six neighbours of the other kind. Most halides MX and the oxides MgO to BaO share this structure.",{at,bo:near(at,"Na","Cl",2.9),cell:5.64});
at=cube([["Cl",0,0,0],["Cs",.5,.5,.5]],4.12);
add("CsCl","Caesium chloride","CsCl","The large Cs^+ has room for eight Cl^− around it, at the corners of a cube.",{at,bo:near(at,"Cs","Cl",3.7),cell:4.12});
at=cube([...fcc("O"),...[.25,.75].flatMap(x=>[.25,.75].flatMap(y=>[.25,.75].map(z=>["Li",x,y,z])))],4.61);
add("Li2O","Antifluorite","Li_2O","The fluorite structure with the places exchanged: Li^+ sits in every tetrahedral hole of the oxide lattice.",{at,bo:near(at,"Li","O",2.1),cell:4.61});
at=cube([...fcc("Ca"),...[.25,.75].flatMap(x=>[.25,.75].flatMap(y=>[.25,.75].map(z=>["F",x,y,z])))],5.46);
add("CaF2","Fluorite","CaF_2","F^− has four Ca^{2+} neighbours and Ca^{2+} has eight F^−. The mineral is the source of all fluorine.",{at,bo:near(at,"Ca","F",2.5),cell:5.46});
at=cube([...fcc("Ga"),...fcc("As",.25)],5.65);
add("GaAs","Zinc blende","GaAs","The diamond structure with two kinds of atom. Each has four bonds, 245 pm long. Phone amplifiers and red LEDs use it.",{at,bo:near(at,"Ga","As",2.6),cell:5.65});
at=cube([...fcc("C"),...fcc("C",.25)],3.57);
add("diamond","Diamond","C","Four σ bonds of 154 pm per atom, all through the crystal. Si, Ge and grey tin have the same structure.",{at,bo:near(at,"C","C",1.7),cell:3.57});
at=[];for(let L=-1;L<=1;L++)for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++)for(const b of [0,1]){const x=2.46*(i+j/2)+(L?1.23:0)+(b?1.23:0),y=2.13*j+(L?.71:0)+(b?.71:0);if(Math.hypot(x-.6,y-.6)<4.6)at.push(["C",x-.6,y-.6,L*3.35])}
add("graphite","Graphite","C","Flat sheets with bonds of 142 pm, 335 pm apart. Electrons move along the sheets, and the sheets slide over each other.",{at,bo:near(at,"C","C",1.6)});
at=[];{const cyc=(x,y,z)=>[[x,y,z],[z,x,y],[y,z,x]],q=[];for(const a of [1,-1])for(const b of [1,-1]){q.push(...cyc(0,a,b*3*PHI));for(const c of [1,-1])q.push(...cyc(a,b*(2+PHI),c*2*PHI),...cyc(a*PHI,b*2,c*(2*PHI+1)))}q.forEach(p=>{if(!at.some(o=>Math.hypot(o[1]-p[0]*.71,o[2]-p[1]*.71,o[3]-p[2]*.71)<.05))at.push(["C",...p.map(v=>v*.71)])})}
add("C60","Buckminsterfullerene","C_{60}","Twelve pentagons and twenty hexagons. Bonds between two hexagons (139 pm) are shorter than those in a pentagon (145 pm); the model uses one length.",{at,bo:near(at,"C","C",1.6)});
at=cube([...fcc("Si"),...fcc("Si",.25)],7.16);{const b=near(at,"Si","Si",3.3),n=at.length;const bo=[];b.forEach(([i,j])=>{at.push(["O",...[1,2,3].map(k=>(at[i][k]+at[j][k])/2)]);bo.push([i,at.length-1],[j,at.length-1])});
add("SiO2","Cristobalite","SiO_2","Silicon in the places of diamond, with an oxygen between each pair. Every corner of each SiO_4 tetrahedron is shared. Drawn with straight Si–O–Si; the real links bend.",{at,bo,cell:7.16})}
at=cube([["Cs",0,0,0],["Pb",.5,.5,.5],["I",.5,.5,0],["I",.5,0,.5],["I",0,.5,.5]],6.2);
add("CsPbI3","Halide perovskite","CsPbI_3","Lead inside an octahedron of iodide, caesium in the gaps. Solar cells use its relatives with CH_3NH_3^+ or formamidinium.",{at,bo:near(at,"Pb","I",3.3),cell:6.2});
r=[2.8,3.7];at=[["K",0,0,0]];{const bo=[];for(let i=0;i<6;i++){const s=i%2?1:-1,a=i*60;at.push(["O",2.8*Math.cos(rad(a)),2.8*Math.sin(rad(a)),.22*s]);bo.push([0,at.length-1,1])}const nO=i=>1+(i%6);for(let i=0;i<6;i++){const s=i%2?1:-1;for(const d of [1,-1]){const a=i*60+d*19.6;at.push(["C",3.7*Math.cos(rad(a)),3.7*Math.sin(rad(a)),(d>0?1:-1)*.32*s*-1*(d>0?-1:1)]);bo.push([nO(i),at.length-1])}}bo.push(...near(at,"C","C",1.75));
add("Kcrown","Potassium in 18-crown-6","[K(18-crown-6)]^+","Six oxygen atoms hold K^+ in the ring by ion–dipole attraction. Na^+ is a little small for this ring and Cs^+ too large. Hydrogen atoms are left out.",{at,bo})}
at=[["O",0,0,.25]];{const bo=[];for(let i=0;i<3;i++){const c=Math.cos(rad(120*i+90)),s=Math.sin(rad(120*i+90));const n=at.length;at.push(["H",.98*c,.98*s,0],["O",2.5*c,2.5*s,-.25],["H",2.5*c+.6*c-.76*s,2.5*s+.6*s+.76*c,-.25],["H",2.5*c+.6*c+.76*s,2.5*s+.6*s-.76*c,-.25]);bo.push([0,n],[n,n+1,1],[n+1,n+2],[n+1,n+3])}
add("H9O4","Hydrated proton","[H_9O_4]^+","H_3O^+ holds three water molecules by short, strong hydrogen bonds (O···O about 250 pm).",{at,bo})}
{const at=[],bo=[];for(let i=0;i<5;i++){at.push(["Be",(i-2)*2.65,0,0])}for(let i=0;i<4;i++){const x=(i-1.5)*2.65,o=1.52;const p=i%2?[[0,o],[0,-o]]:[[o,0],[-o,0]];p.forEach(q=>{at.push(["Cl",x,...q]);bo.push([i,at.length-1],[i+1,at.length-1])})}
add("BeCl2","Beryllium chloride chain","BeCl_2","In the solid each Be shares four Cl atoms with its neighbours: Lewis acid and base in one chain. The vapour holds linear BeCl_2 molecules.",{at,bo})}
{const at=[["Mg",0,0,0]],bo=[];for(const [i,d] of [[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]].entries()){const n=at.length,u=[d[1],d[2],d[0]].map(Math.abs);at.push(["O",...d.map(v=>v*2.1)],["H",...d.map((v,k)=>v*2.68+u[k]*.77)],["H",...d.map((v,k)=>v*2.68-u[k]*.77)]);bo.push([0,n],[n,n+1],[n,n+2])}
add("MgAq","Hydrated magnesium","[Mg(H_2O)_6]^{2+}","Six water molecules in an octahedron, held so firmly that each stays for about a microsecond, long for a main-group ion.",{at,bo})}
{const at=[["B",.885,0,0],["B",-.885,0,0],["H",0,0,.98],["H",0,0,-.98]];for(const s of [1,-1])for(const t of [1,-1])at.push(["H",s*(.885+1.19*Math.cos(rad(61))),t*1.19*Math.sin(rad(61)),0]);
add("B2H6","Diborane","B_2H_6","Two hydrogen bridges, above and below the plane of the other four. B–H is 119 pm at the ends and 133 pm in the bridges.",{at,bo:[[0,2],[1,2],[0,3],[1,3],[0,4],[0,5],[1,6],[1,7]]})}
{const k=1.69/Math.hypot(1,PHI),at=[];ico.forEach(p=>at.push(["B",...p.map(v=>v*k)]));ico.forEach(p=>at.push(["H",...p.map(v=>v*k*(1.69+1.19)/1.69)]));
add("B12H12","Closo-dodecaborate","[B_{12}H_{12}]^{2−}","A complete icosahedron with 13 skeletal pairs for 12 vertices. The B_{12} unit is also the building block of elemental boron.",{at,bo:[...near(at,"B","B",1.95),...near(at,"B","H",1.4)]})}
{const at=[["B",0,0,.83]],bo=[],R=1.273;for(let i=0;i<4;i++){const a=rad(90*i+45);at.push(["B",R*Math.cos(a),R*Math.sin(a),-.28])}at.push(["H",0,0,2.0]);bo.push([0,5]);for(let i=0;i<4;i++){const a=rad(90*i+45);bo.push([0,i+1],[i+1,(i+1)%4+1]);at.push(["H",2.42*Math.cos(a),2.42*Math.sin(a),.0]);bo.push([i+1,at.length-1])}for(let i=0;i<4;i++){const a=rad(90*i+90);at.push(["H",1.32*Math.cos(a),1.32*Math.sin(a),-1.17]);bo.push([i+1,at.length-1],[(i+1)%4+1,at.length-1])}
add("B5H9","Pentaborane(9)","B_5H_9","An octahedron that has lost one corner: nido. Four bridging H atoms close the open face.",{at,bo})}
{const at=[["B",.86,0,0],["B",0,1.41,.84],["B",-.86,0,0],["B",0,-1.41,.84],["H",1.4,0,-1.06],["H",-1.4,0,-1.06],["H",0,2.55,.5],["H",0,1.55,2.02],["H",0,-2.55,.5],["H",0,-1.55,2.02],["H",1.15,1.15,.55],["H",-1.15,1.15,.55],["H",1.15,-1.15,.55],["H",-1.15,-1.15,.55]];
add("B4H10","Tetraborane(10)","B_4H_{10}","A butterfly, or an octahedron with two neighbouring corners missing: arachno. One B–B bond and four B–H–B bridges.",{at,bo:[[0,2],[0,4],[2,5],[1,6],[1,7],[3,8],[3,9],[0,10],[1,10],[2,11],[1,11],[0,12],[3,12],[2,13],[3,13]]})}
{const at=[["Al",1.6,0,0],["Al",-1.6,0,0],["Cl",0,1.58,0],["Cl",0,-1.58,0]];for(const s of [1,-1])for(const t of [1,-1])at.push(["Cl",s*(1.6+2.06*Math.cos(rad(61))),0,t*2.06*Math.sin(rad(61))]);
add("Al2Cl6","Aluminium chloride dimer","Al_2Cl_6","In the vapour, a lone pair on one Cl of each AlCl_3 fills the gap at the other Al. The bridges are ordinary two-electron bonds, unlike those in B_2H_6.",{at,bo:[[0,2],[1,2],[0,3],[1,3],[0,4],[0,5],[1,6],[1,7]]})}
{const at=[],bo=[];for(let i=0;i<6;i++){const a=rad(60*i);at.push([i%2?"N":"B",1.44*Math.cos(a),1.44*Math.sin(a),0])}for(let i=0;i<6;i++){const a=rad(60*i),R=1.44+(i%2?1.02:1.19);at.push(["H",R*Math.cos(a),R*Math.sin(a),0]);bo.push([i,(i+1)%6],[i,i+6])}
add("borazine","Borazine","B_3N_3H_6","Flat, with six equal bonds of 144 pm, like benzene. But the charge sits mostly on nitrogen, so HCl adds at once.",{at,bo})}
const TE=[[1,1,1],[1,-1,-1],[-1,1,-1],[-1,-1,1]];
at=TE.map(d=>["P",...d.map(v=>v*.781)]);
add("P4","White phosphorus","P_4","A tetrahedron with six P–P bonds of 221 pm. The 60° angles strain it, and it ignites in air.",{at,bo:near(at,"P","P",2.4)});
at=[...TE.map(d=>["P",...d]),...[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]].map(d=>["O",...d.map(v=>v*1.75)]),...TE.map(d=>["O",...d.map(v=>v*(1+1.43*T3))])];
add("P4O10","Phosphorus(V) oxide","P_4O_{10}","The P_4 tetrahedron opened by an oxygen on every edge, plus one P=O at each corner. P_4O_6 is the same without the outer four.",{at,bo:near(at,"P","O",1.8)});
{const c=Math.cos(rad(67.5))*1.19,s=Math.sin(rad(67.5))*1.19;at=[["N",.875,0,0],["N",-.875,0,0],["O",.875+c,s,0],["O",.875+c,-s,0],["O",-.875-c,s,0],["O",-.875-c,-s,0]];
add("N2O4","Dinitrogen tetroxide","N_2O_4","Two NO_2 radicals joined by a long weak N–N bond (175 pm), which breaks on gentle warming.",{at,bo:[[0,1],[0,2],[0,3],[1,4],[1,5]]})}
add("PCl5","Phosphorus pentachloride","PCl_5","A trigonal bipyramid in the gas: axial bonds 214 pm, equatorial 202 pm. The solid is [PCl_4]^+[PCl_6]^−.",star("P","Cl",[[0,0,2.14],[0,0,-2.14],...[0,120,240].map(a=>[2.02*Math.cos(rad(a)),2.02*Math.sin(rad(a)),0])]));
{const at=[],bo=[];for(let i=0;i<6;i++)at.push([i%2?"N":"P",1.58*Math.cos(rad(60*i)),1.58*Math.sin(rad(60*i)),0]);for(let i=0;i<6;i++){bo.push([i,(i+1)%6]);if(i%2)continue;const R=1.58+2*Math.cos(rad(50.7));for(const s of [1,-1]){at.push(["Cl",R*Math.cos(rad(60*i)),R*Math.sin(rad(60*i)),s*2*Math.sin(rad(50.7))]);bo.push([i,at.length-1])}}
add("N3P3Cl6","Hexachlorocyclotriphosphazene","(NPCl_2)_3","A flat ring of six equal P–N bonds (158 pm). Heating opens the ring to a rubber.",{at,bo})}
{const at=[];const p=[[-2.8,-.5],[-1.75,-.05],[-.6,.42],[.6,-.42],[1.75,.05],[2.8,.5]];p.forEach(([a,b])=>at.push(["N",a,b,0]));
add("N6","Hexanitrogen","N_6","Two azide-like groups joined back to back, made in 2025 from Cl_2 and AgN_3. An approximate model.",{at,bo:[[0,1],[1,2],[2,3],[3,4],[4,5]]})}
at=[];for(let i=0;i<8;i++)at.push(["S",2.34*Math.cos(rad(45*i)),2.34*Math.sin(rad(45*i)),i%2?.5:-.5]);
add("S8","Sulfur crown","S_8","Eight atoms in a crown with S–S bonds of 206 pm. Heating opens the ring and the ends join into long chains.",{at,bo:near(at,"S","S",2.2)});
const OCT=r=>[[r,0,0],[-r,0,0],[0,r,0],[0,-r,0],[0,0,r],[0,0,-r]];
add("SF6","Sulfur hexafluoride","SF_6","A perfect octahedron. Six F atoms leave no way in for a water molecule.",star("S","F",OCT(1.56)));
add("SF4","Sulfur tetrafluoride","SF_4","A see-saw: the lone pair takes an equatorial place and pushes the bonds away (101° and 173°).",star("S","F",[[.1,0,1.65],[.1,0,-1.65],...[50.5,-50.5].map(a=>[1.55*Math.cos(rad(a)),1.55*Math.sin(rad(a)),0])]));
{const at=[],bo=[];for(let i=0;i<6;i++)at.push([i%2?"O":"S",1.58*Math.cos(rad(60*i)),1.58*Math.sin(rad(60*i)),i%2?-.22:.22]);for(let i=0;i<6;i++){bo.push([i,(i+1)%6]);if(i%2)continue;const c=Math.cos(rad(60*i)),s=Math.sin(rad(60*i));at.push(["O",1.7*c+.2*c,1.9*s,1.6],["O",2.8*c,2.8*s,-.45]);bo.push([i,at.length-2],[i,at.length-1])}
add("S3O9","Sulfur trioxide trimer","S_3O_9","Solid SO_3 forms rings (γ) or long chains (α, β). In the gas SO_3 is a flat triangle.",{at,bo})}
{const d=.7375,o=.95,a=rad(97),t=rad(55.7);at=[["O",d,0,0],["O",-d,0,0],["H",d-o*Math.cos(a),o*Math.sin(a)*Math.cos(t),o*Math.sin(a)*Math.sin(t)],["H",-d+o*Math.cos(a),o*Math.sin(a)*Math.cos(t),-o*Math.sin(a)*Math.sin(t)]];
add("H2O2","Hydrogen peroxide","H_2O_2","Twisted like an open book, with a dihedral angle of 111° in the gas, so that the lone pairs avoid each other.",{at,bo:[[0,1],[0,2],[1,3]]})}
{const c=1.28*Math.cos(rad(31.7)),s=1.28*Math.sin(rad(31.7));at=[["O",0,s,0],["O",c,0,0],["O",-c,0,0]].map(([e,x,y,z])=>[e,x*1,y-.3,z]);
add("O3","Ozone","O_3","Bent, 117°, with two equal bonds of 128 pm, between a single and a double bond.",{at,bo:[[0,1],[0,2]]})}
add("ClF3","Chlorine trifluoride","ClF_3","A bent T: two lone pairs in the equatorial plane. One of the most aggressive fluorinating agents.",star("Cl","F",[[1.6,0,0],[1.7*Math.cos(rad(87.5)),1.7*Math.sin(rad(87.5)),0],[1.7*Math.cos(rad(87.5)),-1.7*Math.sin(rad(87.5)),0]]));
{const e=rad(-5);const z=1.77*Math.sin(rad(5));add("BrF5","Bromine pentafluoride","BrF_5","A square pyramid. The lone pair under the base pushes the four basal F atoms up, so Br lies below the base.",star("Br","F",[[0,0,1.69],...[0,90,180,270].map(a=>[1.77*Math.cos(e)*Math.cos(rad(a)),1.77*Math.cos(e)*Math.sin(rad(a)),z])]))}
add("IF7","Iodine heptafluoride","IF_7","A pentagonal bipyramid: seven neighbours, possible only around the largest halogen.",star("I","F",[[0,0,1.79],[0,0,-1.79],...[0,72,144,216,288].map(a=>[1.86*Math.cos(rad(a)),1.86*Math.sin(rad(a)),0])]));
add("I3","Triiodide","I_3^−","Linear, 292 pm on each side. Three lone pairs lie around the middle atom. Its colour is the brown of iodine in KI.",star("I","I",[[2.92,0,0],[-2.92,0,0]]));
{const at=[["I",2,0,0],["I",-2,0,0],["Cl",0,1.81,0],["Cl",0,-1.81,0]];for(const s of [1,-1])for(const t of [1,-1])at.push(["Cl",s*(2+2.38*Math.cos(rad(47))),t*2.38*Math.sin(rad(47)),0]);
add("I2Cl6","Iodine trichloride dimer","I_2Cl_6","Completely flat: each iodine is square planar with two lone pairs, above and below.",{at,bo:[[0,2],[1,2],[0,3],[1,3],[0,4],[0,5],[1,6],[1,7]]})}
{const at=[],bo=[];const dx=2.16,dy=.62;for(let i=0;i<5;i++){const y=i%2?dy:-dy;at.push(["F",(i-2)*dx,y,0]);const t=.95/2.5;at.push(["H",(i-2)*dx+dx*t,y-2*y*t,0]);bo.push([i*2,i*2+1]);if(i)bo.push([i*2-1,i*2,1])}
add("HF","Hydrogen fluoride chain","(HF)_n","Zigzag chains held by hydrogen bonds, the reason HF is a liquid just below room temperature.",{at,bo})}
add("XeF2","Xenon difluoride","XeF_2","Linear: three lone pairs in the equatorial plane. A white solid that can be bought in a bottle.",star("Xe","F",[[0,0,2],[0,0,-2]]));
add("XeF4","Xenon tetrafluoride","XeF_4","Square planar: two lone pairs on opposite sides. First made in 1962.",star("Xe","F",[[1.95,0,0],[-1.95,0,0],[0,1.95,0],[0,-1.95,0]]));
add("XeF6","Xenon hexafluoride","XeF_6","The lone pair moves from face to face and distorts the octahedron. One snapshot, with the lone pair at the top.",star("Xe","F",[...[0,120,240].map(a=>[1.94*Math.sin(rad(67))*Math.cos(rad(a)),1.94*Math.sin(rad(67))*Math.sin(rad(a)),1.94*Math.cos(rad(67))]),...[60,180,300].map(a=>[1.85*Math.sin(rad(50))*Math.cos(rad(a)),1.85*Math.sin(rad(50))*Math.sin(rad(a)),-1.85*Math.cos(rad(50))])]));
{const s=Math.sin(rad(51.5))/Math.sin(rad(60)),c=Math.sqrt(1-s*s);add("XeO3","Xenon trioxide","XeO_3","A pyramid with O–Xe–O angles of 103°, like NH_3. The dry solid explodes.",star("Xe","O",[0,120,240].map(a=>[1.76*s*Math.cos(rad(a)),1.76*s*Math.sin(rad(a)),-1.76*c])))}
add("XeO4","Xenon tetroxide","XeO_4","A tetrahedron with xenon in oxidation state +8. It explodes above −36 °C.",star("Xe","O",TE.map(d=>d.map(v=>v*1.74*T3))));
self.STRUCT=S;

// mount(canvas,{at,bo,cell,ghost}) → {set,fill,stop}
const mix=(h,t,k)=>{const a=parseInt(h.slice(1),16);return"rgb("+[16,8,0].map(s=>Math.round(((a>>s)&255)*(1-k)+t*k)).join()+")"};
const still=matchMedia("(prefers-reduced-motion:reduce)");
self.mount3D=(cv,mol,opt={})=>{
 const g=cv.getContext("2d");let M=[1,0,0,0,1,0,0,0,1],drag=null,spin=!still.matches,fill=!!opt.fill,labels=!!opt.labels,alive=true,zoom=1,raf=0,last=0;
 const rot=(ax,ay)=>{const cx=Math.cos(ax),sx=Math.sin(ax),cy=Math.cos(ay),sy=Math.sin(ay),R=[cy,0,sy,sx*sy,cx,-sx*cy,-cx*sy,sx,cx*cy],o=[];for(let i=0;i<3;i++)for(let j=0;j<3;j++)o.push(R[i*3]*M[j]+R[i*3+1]*M[j+3]+R[i*3+2]*M[j+6]);M=o};
 rot(-1.15,0);rot(0,.45);
 const draw=()=>{
  const w=cv.clientWidth,h=cv.clientHeight,d=Math.min(devicePixelRatio||1,2);if(!w)return;if(cv.width!=w*d|0||cv.height!=h*d|0){cv.width=w*d;cv.height=h*d}
  g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,w,h);
  let R=1;mol.at.forEach(a=>R=Math.max(R,Math.hypot(a[1],a[2],a[3])+(RAD[a[0]]||.8)*(fill?1.2:.5)));if(mol.cell)R=Math.max(R,mol.cell*.88);
  const k=Math.min(w,h)/2/R*.95*zoom,D=R*5;
  const P=p=>{const x=M[0]*p[0]+M[1]*p[1]+M[2]*p[2],y=M[3]*p[0]+M[4]*p[1]+M[5]*p[2],z=M[6]*p[0]+M[7]*p[1]+M[8]*p[2],f=D/(D-z);return[w/2+x*k*f,h/2-y*k*f,z,f]};
  const ink=getComputedStyle(cv).color,q=mol.at.map(a=>P([a[1],a[2],a[3]])),L=[];
  const rr=(a,f)=>(RAD[a[0]]||.8)*(fill?1.25:a[0]=="H"?.62:.36)*k*f*(a[4]?.9:1);
  if(mol.cell){const c=mol.cell/2,v=[-c,c].flatMap(x=>[-c,c].flatMap(y=>[-c,c].map(z=>P([x,y,z]))));[[0,1],[0,2],[0,4],[1,3],[1,5],[2,3],[2,6],[3,7],[4,5],[4,6],[5,7],[6,7]].forEach(([i,j])=>L.push([(v[i][2]+v[j][2])/2,()=>{g.globalAlpha=.35;g.strokeStyle=ink;g.lineWidth=1;g.beginPath();g.moveTo(v[i][0],v[i][1]);g.lineTo(v[j][0],v[j][1]);g.stroke();g.globalAlpha=1}]))}
  if(mol.faces)mol.faces.forEach(f=>{const p=f.map(i=>q[i]);L.push([(p[0][2]+p[1][2]+p[2][2])/3-.02,()=>{g.globalAlpha=.13;g.fillStyle=ink;g.beginPath();p.forEach((a,i)=>i?g.lineTo(a[0],a[1]):g.moveTo(a[0],a[1]));g.fill();g.globalAlpha=1}])});
  if(!fill)mol.bo.forEach(([i,j,t])=>{const a=q[i],b=q[j],m=[(a[0]+b[0])/2,(a[1]+b[1])/2],lw=Math.max(1.5,k*.17*(a[3]+b[3])/2);
   for(const [p,e,o] of [[a,mol.at[i],b],[b,mol.at[j],a]])L.push([(p[2]*3+o[2])/4-.01,()=>{g.lineCap="butt";if(t){g.setLineDash([4,4]);g.strokeStyle=ink;g.globalAlpha=.7;g.lineWidth=1.5}else{g.strokeStyle=mix(COL[e[0]]||"#888888",0,.18);g.lineWidth=lw}g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(...m);g.stroke();g.setLineDash([]);g.globalAlpha=1}])});
  mol.at.forEach((a,i)=>{const p=q[i],r=rr(a,p[3]);L.push([p[2],()=>{g.beginPath();g.arc(p[0],p[1],r,0,7);if(a[4]){g.setLineDash([4,3]);g.strokeStyle=ink;g.lineWidth=1.5;g.stroke();g.setLineDash([]);return}
   const c=COL[a[0]]||"#888888",G=g.createRadialGradient(p[0]-r*.35,p[1]-r*.4,r*.1,p[0],p[1],r);G.addColorStop(0,mix(c,255,.6));G.addColorStop(.45,c);G.addColorStop(1,mix(c,0,.35));g.fillStyle=G;g.fill();g.strokeStyle="rgba(0,0,0,.35)";g.lineWidth=.7;g.stroke();
   if(labels&&r>7){const n=parseInt(c.slice(1),16),l=.3*(n>>16)+.59*(n>>8&255)+.11*(n&255);g.fillStyle=l>140?"#111":"#fff";g.font="600 "+Math.max(10,Math.min(15,r))+"px Barlow,sans-serif";g.textAlign="center";g.textBaseline="middle";g.fillText(a[0],p[0],p[1])}}])});
  L.sort((a,b)=>a[0]-b[0]).forEach(l=>l[1]())};
 const tick=t=>{raf=0;if(!alive||!cv.isConnected){alive=false;return}if(spin&&!drag){rot(0,Math.min(50,t-last)*.0004)}last=t;if(cv.getBoundingClientRect().bottom>0)draw();if(spin&&!still.matches)raf=requestAnimationFrame(tick)};
 const kick=()=>{if(!raf)raf=requestAnimationFrame(tick)};
 cv.style.touchAction="pan-y";
 cv.addEventListener("pointerdown",e=>{drag=[e.clientX,e.clientY];spin=false;try{cv.setPointerCapture(e.pointerId)}catch{}});
 cv.addEventListener("pointermove",e=>{if(!drag)return;rot((e.clientY-drag[1])*.01,(e.clientX-drag[0])*.01);drag=[e.clientX,e.clientY];kick()});
 for(const n of ["pointerup","pointercancel"])cv.addEventListener(n,()=>drag=null);
 cv.tabIndex=0;cv.addEventListener("keydown",e=>{const m={ArrowLeft:[0,-.15],ArrowRight:[0,.15],ArrowUp:[-.15,0],ArrowDown:[.15,0]}[e.key];if(m){e.preventDefault();spin=false;rot(...m);kick()}});
 const resize=new ResizeObserver(kick);resize.observe(cv);kick();
 return{set(m){mol=m;zoom=1;kick()},fill(v){fill=v;kick()},labels(v){labels=v;kick()},zoom(f){zoom=Math.max(.6,Math.min(3,zoom*f));kick()},spin(v){spin=v;kick()},stop(){alive=false;resize.disconnect()}}};
self.ATOMCOL=COL;

// Deltahedra for Wade's rules: vertices spread on a sphere, triangular faces from the convex hull
const cache={};
self.deltahedron=n=>{
 if(cache[n])return cache[n];let p;
 if(n==8){const A=rad(36.9),B=rad(69.5),s=Math.sin,c=Math.cos;p=[[s(A),0,c(A)],[-s(A),0,c(A)],[0,s(A),-c(A)],[0,-s(A),-c(A)],[0,s(B),c(B)],[0,-s(B),c(B)],[s(B),0,-c(B)],[-s(B),0,-c(B)]]}
 else{p=[];for(let i=0;i<n;i++){const y=1-2*(i+.5)/n,t=i*2.39996+.3*i*i%1;p.push([Math.sqrt(1-y*y)*Math.cos(t),y,Math.sqrt(1-y*y)*Math.sin(t)])}
  for(let k=0;k<4000;k++){const f=p.map((a,i)=>{const v=[0,0,0];p.forEach((b,j)=>{if(i==j)return;const d=[a[0]-b[0],a[1]-b[1],a[2]-b[2]],r=Math.hypot(...d);for(let m=0;m<3;m++)v[m]+=d[m]/r**3});return v});p=p.map((a,i)=>{const v=a.map((x,m)=>x+f[i][m]*.03),r=Math.hypot(...v);return v.map(x=>x/r)})}}
 const faces=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){const a=p[i],u=p[j].map((v,m)=>v-a[m]),w=p[k].map((v,m)=>v-a[m]),N=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]];let s=0,ok=true;for(let m=0;m<n&&ok;m++){if(m==i||m==j||m==k)continue;const d=N[0]*(p[m][0]-a[0])+N[1]*(p[m][1]-a[1])+N[2]*(p[m][2]-a[2]);if(Math.abs(d)<1e-4){if(m<k)ok=false;continue}if(!s)s=Math.sign(d);else if(Math.sign(d)!=s)ok=false}if(ok)faces.push([i,j,k])}
 const E=new Set();faces.forEach(([a,b,c])=>{E.add(a+","+b);E.add(b+","+c);E.add(a+","+c)});const edges=[...E].map(s=>s.split(",").map(Number)),deg=p.map((_,i)=>edges.filter(e=>e.includes(i)).length);
 return cache[n]={p,faces,edges,deg}};
}
