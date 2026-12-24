/* Camera, light, picking and motion. Knows nothing about a particular experiment. */
import * as T from './three.module.min.js';
import{build,bake,envScene}from'./room.js';
export const V=(x,y,z)=>new T.Vector3(x,y,z);
export const lerp=(a,b,t)=>a+(b-a)*t,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),ease=t=>t<.5?4*t*t*t:1-(-2*t+2)**3/2;
export const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
export function engine(cv,stations){
 const R=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=.95;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.shadowMap.autoUpdate=false;
 const scene=new T.Scene();scene.background=new T.Color('#dfe4e4');const pm=new T.PMREMGenerator(R);scene.environment=pm.fromScene(envScene(),.03).texture;scene.environmentIntensity=.72;
 scene.add(new T.HemisphereLight("#ffffff","#d2cdc3",.92));
 const sun=new T.DirectionalLight('#fff3df',1.5);sun.position.set(-3.2,6.2,2.4);sun.target.position.set(.1,.6,-.4);sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-5.2,right:5.2,top:4.6,bottom:-4.6,near:1,far:13});sun.shadow.mapSize.set(4096,4096);sun.shadow.bias=-.0004;sun.shadow.normalBias=.012;sun.shadow.radius=5;scene.add(sun,sun.target);
 const hl=new T.PointLight('#f4fbff',.5,2.6,1.8);hl.position.set(-2.72,1.9,-2.45);scene.add(hl);
 build(scene);bake(scene);
 const cam=new T.PerspectiveCamera(46,1,.05,30);let yaw=0,pitch=0,zoom=1,pos=V(3,1.68,2.1),walk=null,at='';const view={x:0,y:0};
 const aim=(p,t)=>{const d=t.clone().sub(p);return[Math.atan2(-d.x,-d.z),Math.atan2(d.y,Math.hypot(d.x,d.z))]};
 function size(){const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;R.setPixelRatio(E.pr);R.setSize(w,h,false);cam.aspect=w/h;const fw=w-Math.abs(view.x),fh=h-Math.abs(view.y);let f=46;if(fw/fh<1.2)f=clamp(2*Math.atan(Math.tan(23*Math.PI/180)*1.2/(fw/fh))*180/Math.PI,46,68);E.fov=2*Math.atan(Math.tan(f*Math.PI/360)*h/fh)*180/Math.PI;cam.setViewOffset(w,h,-view.x/2,view.y/2,w,h);E.dirty=2}
 const E={T,scene,cam,R,pr:Math.min(devicePixelRatio||1,1.75),fov:46,dirty:2,frame:[],tw:new Set(),speed:1,fast:still,items:[],
  get at(){return at},inset(x,y){if(view.x===x&&view.y===y)return;view.x=x;view.y=y;size()},
  goto(k,quick){const s=stations[k],p=V(...s.p),[y,q]=aim(p,V(...s.t));at=k;zoom=s.z||1;const y0=yaw;let dy=((y-y0+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;const a=pos.clone(),p0=pitch,d=a.distanceTo(p);E.onstation&&E.onstation(k);
   const b=(a.z>1.3)!==(p.z>1.3)&&Math.abs(a.x-p.x)<3.2?V(a.x+p.x>0?1.75:-1.45,1.6,.6):null,cv3=new T.QuadraticBezierCurve3(a,b||a.clone().lerp(p,.5),p);
   return E.tween(quick?0:clamp(d*.55,.7,2.2),t=>{pos.copy(cv3.getPoint(t));yaw=y0+dy*t;pitch=lerp(p0,q,t)})},
  tween(d,f,e=ease){if(E.fast||d<=0){f(1);E.dirty=2;return Promise.resolve()}return new Promise(res=>{E.tw.add({t:0,d,f,e,res})})},
  add(name,lab,o,hb,st){const h=new T.Mesh(new T.BoxGeometry(...hb.slice(0,3)),new T.MeshBasicMaterial({visible:false}));h.position.set(hb[3]||0,hb[4]??hb[1]/2,hb[5]||0);o.add(h);scene.add(o);const it={name,lab,o,h,st,hb};h.userData.it=it;E.items.push(it);E[name]=it;return it},
  move(it,p,d=.7,ry){const o=it.o,a=o.position.clone(),r=o.rotation.y,q=o.quaternion.clone(),e=new T.Quaternion().setFromEuler(new T.Euler(0,ry??r,0)),up=Math.max(a.y,p.y)+.1;return E.tween(d,t=>{o.position.lerpVectors(a,p,t);o.position.y+=4*t*(1-t)*(up-Math.max(a.y,p.y))*.8;o.quaternion.slerpQuaternions(q,e,t)})},
  hand:null,take(it){E.hand=it;it.held=0},drop(){E.hand=null},
  pick(x,y){const r=cv.getBoundingClientRect(),rc=new T.Raycaster();scene.updateMatrixWorld();rc.setFromCamera(new T.Vector2((x-r.left)/r.width*2-1,1-(y-r.top)/r.height*2),cam);const h=rc.intersectObjects(E.items.filter(i=>i.o.visible&&i!==E.hand).map(i=>i.h),false);const w=E.want&&E.want();return h.length?(h.find(a=>a.object.userData.it===w)||h[0]).object.userData.it:null},
  mark:null,render(){R.shadowMap.needsUpdate=true;R.render(scene,cam)},step};
 /* pointer: drag looks round, tap chooses, wheel or pinch zooms */
 const P=new Map();let mv=0,pd=0;
 cv.addEventListener('pointerdown',e=>{P.set(e.pointerId,[e.clientX,e.clientY]);cv.setPointerCapture(e.pointerId);if(P.size===1)mv=0;if(P.size===2){const[a,b]=[...P.values()];pd=Math.hypot(a[0]-b[0],a[1]-b[1])}});
 cv.addEventListener('pointermove',e=>{const p=P.get(e.pointerId);if(!p){if(e.pointerType==='mouse')E.hover&&E.hover(E.pick(e.clientX,e.clientY),e);return}const dx=e.clientX-p[0],dy=e.clientY-p[1];p[0]=e.clientX;p[1]=e.clientY;mv+=Math.abs(dx)+Math.abs(dy);if(P.size===2){const[a,b]=[...P.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);zoom=clamp(zoom*d/pd,.75,2.6);pd=d;E.dirty=2;return}if(mv>7&&!E.lock){const k=cam.fov/900*Math.PI/180*1.7;yaw+=dx*k;pitch=clamp(pitch+dy*k,-1.25,1.1);E.dirty=2}});
 const up=e=>{if(P.delete(e.pointerId)&&e.type==='pointerup'&&mv<=7&&!P.size)E.tap&&E.tap(E.pick(e.clientX,e.clientY),e)};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
 cv.addEventListener('wheel',e=>{e.preventDefault();zoom=clamp(zoom*Math.exp(-e.deltaY*.0012),.75,2.6);E.dirty=2},{passive:false});
 const K=new Set();cv.tabIndex=0;cv.addEventListener('keydown',e=>{if(/^(Arrow|Key[WASD])/.test(e.code)){K.add(e.code);E.dirty=2;e.preventDefault()}if(e.key==='+'||e.key==='='||e.key==='-'){zoom=clamp(zoom*(e.key==='-'?.9:1.1),.75,2.6);E.dirty=2}});addEventListener('keyup',e=>K.delete(e.code));cv.addEventListener('blur',()=>K.clear());
 const free=(x,z)=>x>-3.7&&x<3.05&&z>-1.95&&z<2.15&&!(x>-1.25&&x<1.65&&z>-.3&&z<1.45);
 function step(dt){for(const w of[...E.tw]){w.t+=dt*E.speed/w.d;const q=Math.min(1,w.t);w.f(w.e(q));if(q>=1){E.tw.delete(w);w.res()}E.dirty=2}
  if(K.size){const c=(a,b)=>(K.has(a)?1:0)-(K.has(b)?1:0);yaw+=c('ArrowLeft','ArrowRight')*dt*1.4;pitch=clamp(pitch+c('ArrowUp','ArrowDown')*dt*1.1,-1.25,1.1);const f=c('KeyW','KeyS')*dt*1.6,s=c('KeyD','KeyA')*dt*1.6,nx=pos.x-Math.sin(yaw)*f+Math.cos(yaw)*s,nz=pos.z-Math.cos(yaw)*f-Math.sin(yaw)*s;if(free(nx,pos.z)||!free(pos.x,pos.z))pos.x=nx;if(free(pos.x,nz)||!free(pos.x,pos.z))pos.z=nz;E.dirty=2}
  for(const f of E.frame)f(dt);
  cam.position.copy(pos);cam.rotation.set(pitch,yaw,0,'YXZ');const f=2*Math.atan(Math.tan(E.fov*Math.PI/360)/zoom)*180/Math.PI;if(cam.fov!==f){cam.fov=f;cam.updateProjectionMatrix()}cam.updateMatrixWorld();
  if(E.hand){const it=E.hand,fw=(cv.clientWidth-Math.abs(view.x))/(cv.clientHeight-Math.abs(view.y)),t=cam.localToWorld(V(Math.min(.2,.13*fw)/zoom,-.14/zoom,-.55));it.held=Math.min(1,it.held+dt*2.2);if(E.fast)it.held=1;it.o.position.lerp(t,E.fast?1:Math.min(1,dt*9*it.held+.02));const q=new T.Quaternion().setFromEuler(new T.Euler(0,yaw+(it.ry||0),0));it.o.quaternion.slerp(q,E.fast?1:Math.min(1,dt*8));if(it.o.position.distanceTo(t)>.002)E.dirty=2}
 }
 let last=0,slow=0;E.manual=false;
 const loop=t=>{requestAnimationFrame(loop);const dt=Math.min(.05,(t-last)/1000||0);const real=(t-last);last=t;if(E.manual||document.hidden)return;step(dt);if(E.dirty>0){E.dirty--;E.render();if(real>45&&real<400){if(++slow>25&&E.pr>.8){E.pr=Math.max(.8,E.pr*.8);slow=0;size()}}else slow=Math.max(0,slow-1)}};
 new ResizeObserver(size).observe(cv);size();E.start=()=>requestAnimationFrame(loop);return E}
