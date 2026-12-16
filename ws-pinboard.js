/* Main Street Showcase workshops pinboard (built from lookws3db by make_ws_pinboard.py). Needs window.__mssTHREE and window.__mssWS from the page. */
(async()=>{const _st=document.createElement("style");_st.textContent="#ws,#wszoom{--plum:#5e2b63;--cream:#f2ead2;--ink:#1c1a17}#ws *,#wszoom *{box-sizing:border-box}#ws{padding-bottom:clamp(20px,4vw,48px);--wsTop:60px}#ws .wrap{position:relative}@media(min-width:721px){#ws .wrap h2{font-size:clamp(64px,8.4vw,132px)!important;line-height:.95!important}#ws .kick{font-size:clamp(30px,2.6vw,44px)!important}#ws .wrap>p{font-size:clamp(18px,1.55vw,24px)!important;max-width:44ch!important;line-height:1.45!important}#ws #wsmonths button{font-size:15px}}#ws .wrap{text-align:center}#ws .wrap>p{margin-left:auto!important;margin-right:auto!important}#ws #wsmonths{margin-top:18px;justify-content:center}#wszoom button{font-family:inherit}#wszoom h3{color:var(--ink)}#wszoom p{color:var(--ink)}#ws .months{display:flex;flex-wrap:wrap;gap:4px 18px}#ws .months button{background:none;border:0;color:var(--ink);font:600 13px/1 \"Work Sans\",sans-serif;letter-spacing:.18em;text-transform:uppercase;padding:8px 0;min-height:44px;cursor:pointer;opacity:.78;border-bottom:1px solid transparent}#ws .months button.on{opacity:1;border-bottom-color:var(--ink)}#ws #wsc{display:block;width:100%;touch-action:pan-y}#ws #wsbw{position:relative}#ws #wsstk{position:relative}#ws.wstall #wsstk{position:sticky;top:var(--wsTop,0px);height:calc(100vh - var(--wsTop,0px));height:calc(100svh - var(--wsTop,0px));overflow:hidden}#ws.wstall #wsc{height:100%!important}#ws #wsov{position:absolute;inset:0;pointer-events:none;overflow:hidden}#ws #wsov button{position:absolute;left:0;top:0;pointer-events:auto;cursor:pointer;border:0;margin:0;will-change:transform;transition:opacity .12s;-webkit-tap-highlight-color:transparent}#ws .tk{display:block;padding:0;background:none;transform-origin:var(--lp,50%) .7em;font:400 var(--df,13px)/1 \"Work Sans\",sans-serif;text-align:left;filter:drop-shadow(1px 2px 2px rgba(40,22,6,.45)) drop-shadow(3px 5px 7px rgba(40,22,6,.22))}#ws .tk .tg{position:relative;display:flex;flex-direction:column;align-items:flex-start;gap:.42em;padding:1.55em .85em 1.3em;color:#2a1d14;background:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .35 0 0 0 0 .24 0 0 0 0 .12 0 0 0 .55 0'/%3E%3C/filter%3E%3Crect width='120' height='120' filter='url(%23n)'/%3E%3C/svg%3E\"),linear-gradient(170deg,#efe2c2 0%,#e6d3a9 100%);clip-path:polygon(1.1em 0,calc(100% - 1.1em) 0,100% 1.1em,100% 100%,0 100%,0 1.1em)}#ws .tk .tg::before{content:\"\";position:absolute;top:.38em;left:var(--lp,50%);width:.78em;height:.78em;margin-left:-.39em;border-radius:50%;background:radial-gradient(circle,#4a2f18 0 38%,#cdb88d 42% 62%,transparent 66%)}#ws .tk::after{content:\"\";position:absolute;top:.24em;left:var(--lp,50%);width:1.15em;height:1.15em;margin-left:-.575em;border-radius:50%;background:radial-gradient(circle at 38% 32%,#fff2cf 0,#e2c27e 12%,#c49c4c 30%,#8a6526 52%,#5b3f12 61%,#b8914a 68%,#e0c07c 75%,#a57d38 88%,#4a3210 100%);box-shadow:2px 3px 2px -1px rgba(20,10,2,.55),4px 7px 6px -2px rgba(20,10,2,.35)}#ws .tk .st{display:inline-flex;align-items:baseline;gap:.4em;color:#5e2b63;border:2px solid #5e2b63;outline:1px solid #5e2b63;outline-offset:2px;padding:.28em .5em .22em;transform:rotate(var(--sr,-2deg));-webkit-mask-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='90' height='60'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.3' numOctaves='2'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -2.2 2.05'/%3E%3C/filter%3E%3Crect width='90' height='60' filter='url(%23n)'/%3E%3C/svg%3E\");mask-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='90' height='60'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.3' numOctaves='2'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -2.2 2.05'/%3E%3C/filter%3E%3Crect width='90' height='60' filter='url(%23n)'/%3E%3C/svg%3E\");margin:.1em 0 .15em .1em}#ws .tk .st i{font:700 .78em/1 \"Work Sans\",sans-serif;font-style:normal;letter-spacing:.16em}#ws .tk .m .tm{font-weight:800;color:#1f140c}#ws .tk .st b{font:900 1.5em/1 \"Playfair Display\",Georgia,serif;letter-spacing:.01em;white-space:nowrap}#ws .tk strong{font:900 1.12em/1.1 \"Playfair Display\",Georgia,serif;overflow-wrap:anywhere}#ws .tk .m{font:600 .84em/1.25 \"Work Sans\",sans-serif;color:#5a4634;overflow-wrap:anywhere}#ws .tk .bk{font:700 .8em/1 \"Work Sans\",sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#5e2b63;border-bottom:1.5px solid rgba(94,43,99,.45);padding-bottom:.18em}#ws .tk:hover .bk{border-bottom-color:#5e2b63}@media(min-width:0px){#ws .tk .st b{font-size:1.6em}#ws .tk .bk{white-space:nowrap}#ws .tk .m .tm{font-size:1.22em}#ws .tk strong{font-size:1.4em;line-height:1.08;color:#1f140c}#ws .tk .m{font-size:.98em;color:#3a2a1c}#ws .tk .bk{align-self:stretch;text-align:center;margin-top:.2em;font-size:.86em;letter-spacing:.07em;color:#f6eedb;background:#5e2b63;padding:.62em .6em;border:0;border-radius:2px;box-shadow:inset 0 -2px 0 rgba(0,0,0,.18)}#ws .tk:hover .bk{background:#4b2050}}#ws .tk .tg::after{content:\"\";position:absolute;inset:0;pointer-events:none;background:linear-gradient(165deg,rgba(255,250,235,.28) 0%,rgba(255,250,235,0) 38%,rgba(70,40,12,0) 70%,rgba(70,40,12,.16) 100%),radial-gradient(circle at var(--lp,50%) .8em,rgba(60,35,10,.22) 0,rgba(60,35,10,0) 1.6em),radial-gradient(circle at var(--p2,84%) calc(100% - .62em),rgba(60,35,10,.22) 0,rgba(60,35,10,0) 1.5em)}#ws .tk .p2{position:absolute;bottom:.2em;left:var(--p2,84%);width:1.05em;height:1.05em;margin-left:-.525em;border-radius:50%;background:radial-gradient(circle at 38% 32%,#fff2cf 0,#e2c27e 12%,#c49c4c 30%,#8a6526 52%,#5b3f12 61%,#b8914a 68%,#e0c07c 75%,#a57d38 88%,#4a3210 100%);box-shadow:2px 3px 2px -1px rgba(20,10,2,.55),4px 7px 6px -2px rgba(20,10,2,.35)}#ws .tk{transition:opacity .12s,filter .25s}#ws .tk:hover{filter:drop-shadow(0 3px 3px rgba(40,22,6,.5)) drop-shadow(0 9px 12px rgba(40,22,6,.28))}#ws .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}#ws #wsflat{display:none;padding:20px 30px 40px}#ws #wsflat a{color:var(--ink)}#ws.wsnogl #wsflat{display:block}#ws.wsnogl #wsc{display:none}#wszoom{position:fixed;inset:0;z-index:50;background:rgba(10,12,10,.84);display:flex;align-items:center;justify-content:center;padding:16px;opacity:0;pointer-events:none;transition:opacity .35s}#wszoom.open{opacity:1;pointer-events:auto}#wszoom .zc{width:min(860px,100%);max-height:94vh;overflow:auto;display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,.85fr);padding:0!important;background:#f6f0e2;color:var(--ink);border-radius:4px;padding:28px 26px;box-shadow:0 30px 60px rgba(0,0,0,.45);position:relative;transform:translateX(30px);transition:transform .4s cubic-bezier(.2,1,.3,1)}#wszoom.open .zc{transform:none}#wszoom .zc .x{position:absolute;top:10px;right:10px;width:38px;height:38px;border:0;border-radius:50%;background:rgba(0,0,0,.07);font-size:22px;cursor:pointer}#wszoom .zc .dd{font:600 12px/1 \"Work Sans\";letter-spacing:.18em;text-transform:uppercase;color:var(--plum)}#wszoom .zc h3{font:900 28px/1.1 \"Playfair Display\",Georgia,serif;margin:12px 0 8px}#wszoom .zc p{margin:0 0 6px;font-size:15px;line-height:1.45}#wszoom .zc .pr{font:900 34px/1 \"Playfair Display\",Georgia,serif;color:var(--plum);margin:14px 0 18px}#wszoom .zc a{display:block;text-align:center;background:var(--plum);color:#fff;text-decoration:none;font-weight:600;padding:14px;border-radius:2px}@media(max-width:720px){#wszoom{align-items:flex-end;padding:0}#wszoom .zc{width:100%;border-radius:12px 12px 0 0;transform:translateY(40px)}#ws .months{gap:14px}}#wszoom .zart{background:#1d1a16;display:flex;align-items:center;justify-content:center;padding:18px}#wszoom .zart img{display:block;max-width:100%;max-height:86vh;width:auto;height:auto;box-shadow:0 10px 30px rgba(0,0,0,.5)}#wszoom .zart .zp{width:100%;max-width:340px}@media(max-width:720px){#ws .tk{filter:drop-shadow(0 3px 4px rgba(40,22,6,.4))}#ws .tk:hover{filter:drop-shadow(0 3px 4px rgba(40,22,6,.4))}#ws .tk .tg{background-image:linear-gradient(170deg,#efe2c2 0%,#e6d3a9 100%)}#ws .tk .st{-webkit-mask-image:none;mask-image:none}}@media(prefers-reduced-motion:reduce){#wszoom,#wszoom .zc,#ws .tk,#ws #wsov button{transition:none!important}}#wszoom .zinfo{padding:28px 26px;position:relative;display:flex;flex-direction:column;justify-content:center}@media(max-width:720px){#wszoom .zc{grid-template-columns:1fr!important;border-radius:12px 12px 0 0}#wszoom .zart img{max-height:58vh}}#ws .tk::after,#ws .tk .p2{background:var(--tkpin) center/contain no-repeat,transparent!important;border-radius:0!important;box-shadow:none!important;filter:drop-shadow(2px 3px 1.5px rgba(20,10,2,.5)) drop-shadow(4px 7px 4px rgba(20,10,2,.25))}#wszoom{z-index:2147482000}#ws .wsl a{color:var(--ink)}";document.head.appendChild(_st);
const THREE=window.__mssTHREE,CFG=window.__mssWS||{},BASE=CFG.base||'',SC=CFG.scroller||document.scrollingElement,wsEl=document.getElementById('ws');
const SCR=SC;
let raf=0,lost=false,shDone=false,lastR=0,wind=0;
const MONS=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],FULL=['January','February','March','April','May','June','July','August','September','October','November','December'],DAYS=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const WS=(CFG.rows||[]).map(r=>Object.assign({},r,{few:r.note,id:0})).map((w,i)=>{const a=w.d.split('-').map(Number);w.date=new Date(a[0],a[1]-1,a[2]);w.m=a[1]-1;w.i=i;
w.dateLine=DAYS[w.date.getDay()]+' · '+MONS[w.m]+' '+w.date.getDate()+' · '+w.h;return w;});
const esc=s=>String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const _wrap=wsEl.querySelector('.wrap');_wrap.insertAdjacentHTML('beforeend','<div class="months" id="wsmonths"></div>');
wsEl.insertAdjacentHTML('beforeend','<div id="wsbw"><div id="wsstk"><canvas id="wsc"></canvas><div id="wsov"></div></div></div><div id="wsflat"></div><div class="sr" id="wssr"></div>');
document.body.insertAdjacentHTML('beforeend','<div id="wszoom" role="dialog" aria-modal="true"><div class="zc"><div class="zart" id="wsza"></div><div class="zinfo"><button class="x" type="button" aria-label="Close">&times;</button><div id="wszb"></div></div></div></div>');
const listHtml='<ul>'+WS.map(w=>'<li><a data-book="'+esc(w.t)+'" href="'+w.url+'" target="_blank" rel="noopener">'+esc(w.dateLine+' · '+w.t+' · $'+w.p)+'</a></li>').join('')+'</ul>';
document.getElementById('wssr').innerHTML='<h3>Workshop dates</h3>'+listHtml;document.getElementById('wsflat').innerHTML=listHtml;
const cv=document.getElementById('wsc');
let R;try{R=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true});R.setClearColor(0,0);}catch(e){wsEl.classList.add('wsnogl');throw e;}
const TQ=new URLSearchParams(location.search),TN=(k,d)=>{const v=parseFloat(TQ.get(k));return isFinite(v)?v:d;};
const TUNE={sw:TN('sw',.9),dp:TN('dp',1.45),gu:TN('gu',.85),br:TN('br',1.05),lim:TN('lim',12),tg:TN('tg',.74),ps:TN('ps',1.12)};
const phone=matchMedia('(max-width: 720px)').matches,still=matchMedia('(prefers-reduced-motion: reduce)').matches;const ANI=Math.min(4,R.capabilities.getMaxAnisotropy());
R.setPixelRatio(Math.min(devicePixelRatio,phone?1.1:2));R.outputColorSpace=THREE.SRGBColorSpace;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.0;
R.shadowMap.enabled=true;if(phone)R.shadowMap.autoUpdate=false;R.shadowMap.type=phone?THREE.PCFShadowMap:THREE.PCFSoftShadowMap;
const S=new THREE.Scene();
const cam=new THREE.PerspectiveCamera(30,1,.05,30);
await Promise.race([Promise.all([document.fonts.load('900 60px "Playfair Display"'),document.fonts.load('600 30px "Work Sans"')]),new Promise(r=>setTimeout(r,1500))]);
function corkTex(){ // dark agglomerated cork (Lili's pick): chunky brown granules with dark seams
const Z=phone?256:512,k=Z/512,N=phone?2600:10000,c=document.createElement('canvas');c.width=c.height=Z;const g=c.getContext('2d');g.fillStyle='#2b1d15';g.fillRect(0,0,Z,Z);
const C=[[58,40,29],[70,49,35],[82,58,41],[96,68,49],[64,44,31],[108,78,57]];
for(let i=0;i<N;i++){const x=Math.random()*Z,y=Math.random()*Z,r=(3+Math.random()*7)*k,n=5+(Math.random()*3|0),col=C[Math.random()*C.length|0],l=.85+Math.random()*.3;
g.fillStyle=`rgb(${col[0]*l|0},${col[1]*l|0},${col[2]*l|0})`;g.beginPath();
for(let j=0;j<n;j++){const an=j/n*6.283+Math.random()*.6,rr=r*(.55+Math.random()*.6);g.lineTo(x+Math.cos(an)*rr,y+Math.sin(an)*rr);}g.closePath();g.fill();}
const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=ANI;return t;}
function posterTex(w,aspect){const W=600,H=Math.round(600/aspect),c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');
const pal=[['#f4ead2','#1c1a17','rgba(28,26,23,.3)'],['#4a2b52','#f2ead2','rgba(242,234,210,.35)'],['#efe0e4','#2b192d','rgba(94,43,99,.35)']][w.lp];
g.fillStyle=pal[0];g.fillRect(0,0,W,H);g.strokeStyle=pal[2];g.lineWidth=4;g.strokeRect(26,26,W-52,H-52);
g.fillStyle=pal[1];g.textAlign='center';g.font='600 24px "Work Sans",sans-serif';g.globalAlpha=.8;g.fillText('MAIN STREET SHOWCASE',W/2,92);g.globalAlpha=1;
g.font='900 64px "Playfair Display",Georgia,serif';const words=w.t.split(' ');let line='',lines=[];
words.forEach(wd=>{const t=line?line+' '+wd:wd;if(g.measureText(t).width>W-120){lines.push(line);line=wd;}else line=t;});lines.push(line);
const y0=H/2-(lines.length-1)*36;lines.forEach((l,i)=>g.fillText(l,W/2,y0+i*72));
g.font='600 26px "Work Sans",sans-serif';g.fillText(w.who?'with '+w.who:'Workshop',W/2,H-80);
const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=ANI;return t;}
const PXM=1500; // canvas px per metre on the board
function bannerMesh(m){const n=WS.filter(w=>w.m===m).length,H=128,c=document.createElement('canvas'),g=c.getContext('2d');
const f1='900 '+Math.round(H*.56)+'px "Playfair Display",Georgia,serif',f2='600 '+Math.round(H*.2)+'px "Work Sans",sans-serif';
g.font=f1;const w1=g.measureText(FULL[m]).width;
const W=Math.ceil(w1+H*1.5);c.width=W;c.height=H;
g.fillStyle='#5e2b63';g.fillRect(0,0,W,H);
g.strokeStyle='rgba(246,238,219,.55)';g.lineWidth=2;g.strokeRect(9,9,W-18,H-18);
g.fillStyle='#f6eedb';g.textBaseline='middle';g.font=f1;g.fillText(FULL[m],H*.75,H*.54);
const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=ANI;
const mat=new THREE.MeshStandardMaterial({map:t,roughness:.75});
const mesh=new THREE.Mesh(new THREE.BoxGeometry(W/PXM,H/PXM,.002),mat);mesh.castShadow=true;mesh.receiveShadow=true;
return {mesh,mat,w:W/PXM,h:H/PXM};}
const COLS=phone?1:5;
const FH=phone?.5:.5*TUNE.ps, GX=phone?.14:.08, cellW=.42, TW=.477, HEAD=.085, GY=.12;
const rowH=HEAD+.11+FH+(phone?.5:.49*TUNE.tg)+(phone?GY:.04);
const rowsL=[];let cur=null;
const byMonth=[...new Set(WS.map(w=>w.m))].map(m=>({m,list:WS.filter(w=>w.m===m)}));
byMonth.forEach(gp=>{let list=gp.list.slice(),first=true;
if(phone&&cur&&list.length<=COLS&&list.length>COLS-cur.used)cur=null; // desktop: months flow on into free slots
while(list.length){if(!cur||cur.used>=COLS){cur={segs:[],used:0};rowsL.push(cur);}
const take=list.splice(0,COLS-cur.used);cur.segs.push({m:gp.m,items:take,start:cur.used,first});first=false;cur.used+=take.length;}});
const rowHs=rowsL.map(r=>rowH-(!phone&&!r.segs.some(g=>g.first)?HEAD+.05:0)),rowY=rowHs.map((h,i)=>rowHs.slice(0,i).reduce((a,b)=>a+b,0));
const MG=phone?.2:.2,BW=COLS*cellW+(COLS-1)*GX+MG;let BH=rowHs.reduce((a,b)=>a+b,0)+.26;
const colX=c=>-BW/2+MG/2+cellW/2+c*(cellW+GX);
const board=new THREE.Group();S.add(board);
const ct=corkTex();ct.repeat.set(BW/.5,BH/.5);
const cork=new THREE.Mesh(new THREE.BoxGeometry(BW,BH,.02),new THREE.MeshStandardMaterial({map:ct,roughness:.95,bumpMap:ct,bumpScale:.8}));
cork.position.z=-.01;cork.receiveShadow=true;board.add(cork);
/* ---------- the frame: one continuous moulded profile with true mitred corners ----------
profile = [distance in from the outer edge, height above the cork]; segments after GILT are a gilded inner fillet */
const FW=.1;
const PROF=[[0,-.012],[0,.03],[.003,.038],[.009,.045],[.017,.048],[.025,.047],[.03,.043],[.033,.037],[.038,.033],[.045,.032],[.051,.035],[.055,.04],[.06,.041],[.064,.038],[.067,.032],[.074,.027],[.081,.024],[.084,.021],[.087,.018],[.093,.018],[.096,.013],[.1,.006],[.1,-.006]];
const GILT=17;
function frameGeo(){const pos=[],idx=[],groups=[[],[]];let base=0;
const hx=BW/2+FW,hy=BH/2+FW;
const sides=[[1,1],[1,-1],[0,1],[0,-1]];
sides.forEach(([along,s])=>{
const start=base;
PROF.forEach(([d,z])=>{
if(along===1){const y=s*(hy-d),xe=hx-d;pos.push(-xe,y,z, xe,y,z);}
else{const x=s*(hx-d),ye=hy-d;pos.push(x,-ye,z, x,ye,z);}
});
for(let k=0;k<PROF.length-1;k++){const a=start+k*2,b=a+1,c2=a+2,d2=a+3;
const tri=(along===1)===(s>0)?[a,b,c2,b,d2,c2]:[a,c2,b,b,c2,d2];
(k>=GILT?groups[1]:groups[0]).push(...tri);}
base+=PROF.length*2;});
const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
g.setIndex([...groups[0],...groups[1]]);g.addGroup(0,groups[0].length,0);g.addGroup(groups[0].length,groups[1].length,1);
g.computeVertexNormals();return g;}
function grainTex(){const c=document.createElement('canvas');c.width=512;c.height=64;const g=c.getContext('2d');g.fillStyle='#808080';g.fillRect(0,0,512,64);
for(let i=0;i<90;i++){g.strokeStyle=`rgba(${Math.random()<.5?0:255},${Math.random()<.5?0:255},128,.08)`;g.lineWidth=1+Math.random()*2;g.beginPath();const y=Math.random()*64;g.moveTo(0,y);for(let x=0;x<=512;x+=32)g.lineTo(x,y+Math.sin(x*.02+i)*2);g.stroke();}
const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(6,1);return t;}
const paint=new THREE.MeshPhysicalMaterial({side:THREE.DoubleSide,color:'#3e6453',roughness:.42,roughnessMap:grainTex(),clearcoat:.35,clearcoatRoughness:.35});
const gilt=new THREE.MeshStandardMaterial({side:THREE.DoubleSide,color:'#c6a05a',roughness:.32,metalness:.9});
const frameMesh=new THREE.Mesh(frameGeo(),[paint,gilt]);frameMesh.castShadow=true;frameMesh.receiveShadow=true;board.add(frameMesh);
const wallM=new THREE.Mesh(new THREE.PlaneGeometry(BW*3,BH*3),new THREE.ShadowMaterial({color:'#26301c',opacity:.26}));
wallM.position.z=-.03;wallM.receiveShadow=true;board.add(wallM);
const loader=new THREE.TextureLoader();
const steel=new THREE.MeshStandardMaterial({color:'#b9bcc0',roughness:.3,metalness:.95});
const clipBlack=new THREE.MeshStandardMaterial({color:'#151515',roughness:.35,metalness:.4});
const clickables=[],pieces=[],banners=[];
const matCache={};function plastic(col){return matCache[col]||(matCache[col]=col==='#c9a24e'?new THREE.MeshStandardMaterial({color:'#c9a24e',roughness:.28,metalness:1}):new THREE.MeshPhysicalMaterial({color:col,roughness:.32,clearcoat:1,clearcoatRoughness:.08,sheen:.2}));}
const PINPROF=[[0,0],[.0125,0],[.0128,.0012],[.011,.0026],[.0062,.0042],[.0056,.0075],[.0072,.0092],[.0078,.0105],[.0072,.0118],[.0078,.0131],[.0072,.0144],[.0078,.0157],[.0082,.0172],[.0076,.0188],[.0058,.0201],[.003,.0208],[0,.021]].map(([r,z])=>new THREE.Vector2(r,z));
const PINGEO=new THREE.LatheGeometry(PINPROF,22);PINGEO.rotateX(Math.PI/2);PINGEO.computeVertexNormals();
const NEEDLE=new THREE.CylinderGeometry(.0009,.0009,.012,6);NEEDLE.rotateX(Math.PI/2);NEEDLE.translate(0,0,-.002);
const PENV=(()=>{const c=document.createElement('canvas');c.width=256;c.height=128;const x=c.getContext('2d');const g=x.createLinearGradient(0,0,0,128);g.addColorStop(0,'#fff6e6');g.addColorStop(.45,'#bfae95');g.addColorStop(.55,'#4a3a2c');g.addColorStop(1,'#1c140e');x.fillStyle=g;x.fillRect(0,0,256,128);
const t=new THREE.CanvasTexture(c);t.mapping=THREE.EquirectangularReflectionMapping;t.colorSpace=THREE.SRGBColorSpace;return t;})();
const BRASS=new THREE.MeshPhysicalMaterial({color:'#c49c4c',metalness:1,roughness:.32,clearcoat:.3,clearcoatRoughness:.25,envMap:PENV,envMapIntensity:1.0});
const pinMats={};const pinPlastic=col=>pinMats[col]||(pinMats[col]=new THREE.MeshPhysicalMaterial({color:col,roughness:.36,clearcoat:.8,clearcoatRoughness:.12,envMap:PENV,envMapIntensity:.55}));
let pinN=0;function pin(parent,x,y,col,tilt){const g=new THREE.Group();g.position.set(x,y,.006);const br=col==='#c9a24e';pinN++;
const t=tilt||[[.04,-.05],[-.05,.04],[.05,.05],[-.04,-.05]][pinN%4];g.rotation.set(t[0]*3,t[1]*3,0);
const head=new THREE.Mesh(PINGEO,br?BRASS:pinPlastic(col));head.castShadow=true;g.add(head);
const nd=new THREE.Mesh(NEEDLE,steel);g.add(nd);parent.add(g);return g;}
const TACKGEO=(()=>{const P=[[0,0],[.0150,0],[.0156,.0008],[.0150,.0016],[.0118,.0019],[.0105,.0034],[.0078,.0046],[.0040,.0052],[0,.0053]].map(q=>new THREE.Vector2(q[0],q[1]));const g=new THREE.LatheGeometry(P,28);g.rotateX(Math.PI/2);return g})();
const tackBrass=new THREE.MeshStandardMaterial({color:'#b8913f',metalness:1,roughness:.3});
function tack(parent,x,y,col){const g=new THREE.Group();g.position.set(x,y,.002); // r24: lathe thumbtack, brass rim + glossy cap
const rim=new THREE.Mesh(new THREE.CylinderGeometry(.0158,.0162,.0012,28),tackBrass);rim.rotation.x=Math.PI/2;rim.position.z=.0006;rim.castShadow=true;g.add(rim);
const cap=new THREE.Mesh(TACKGEO,plastic(col));cap.position.z=.0012;cap.castShadow=true;g.add(cap);parent.add(g);}
/* tape: thin translucent paper. Torn, feathered ends; fibre grain; washi carries a faint tone-on-tone print.
The ends lift a hair off the paper the way real tape peels, and the body follows the sheet's curl. */
const tapeTex={};function tapeMap(col,kind){const key=col+kind;if(tapeTex[key])return tapeTex[key];
const W=512,H=128,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');let sd=key.length*977+13;const r=()=>(sd=(sd*16807)%2147483647)/2147483647;
x.fillStyle=col;x.fillRect(0,0,W,H);
if(kind==='washi'){x.globalAlpha=.16;x.strokeStyle='#ffffff';x.lineWidth=5;for(let i=-H;i<W+H;i+=22){x.beginPath();x.moveTo(i,0);x.lineTo(i+H*.6,H);x.stroke();}
x.globalAlpha=.1;x.fillStyle='#5a3d12';for(let i=0;i<70;i++){x.beginPath();x.arc(r()*W,r()*H,1.2+r()*1.4,0,6.3);x.fill();}}
else{x.globalAlpha=.1;x.strokeStyle='#6a5532';x.lineWidth=1;for(let i=0;i<W;i+=3){x.beginPath();x.moveTo(i,0);x.lineTo(i+(r()-.5)*4,H);x.stroke();}} // crepe ridges of masking tape
x.globalAlpha=.22;for(let i=0;i<1400;i++){x.fillStyle=r()<.5?'#ffffff':'#3a2a14';x.fillRect(r()*W,r()*H,1+r()*2,.6);} // fibres
x.globalAlpha=1;
const tear=(x0,dir)=>{x.globalCompositeOperation='destination-out';x.beginPath();x.moveTo(x0,0);for(let y=0;y<=H;y+=6){x.lineTo(x0+dir*(6+r()*14+Math.sin(y*.3)*4),y);}x.lineTo(dir<0?0:W,H);x.lineTo(dir<0?0:W,0);x.closePath();x.fill();
const g=x.createLinearGradient(x0+dir*2,0,x0+dir*26,0);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.5)');x.fillStyle=g;x.fillRect(Math.min(x0+dir*2,x0+dir*26),0,24,H);x.globalCompositeOperation='source-over';};
tear(26,-1);tear(W-26,1);
const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=ANI;return tapeTex[key]=t;}
function tape(parent,x,y,rot,len,col,wid,kind){const W=wid||.036,geo=new THREE.PlaneGeometry(len,W,16,3),pa=geo.attributes.position;
for(let i=0;i<pa.count;i++){const u=pa.getX(i)/(len/2),v=pa.getY(i);pa.setZ(i,.0006*Math.sin(u*9+v*60)+Math.pow(Math.max(0,Math.abs(u)-.7)/.3,2)*.0022);}
geo.computeVertexNormals();
const m=new THREE.MeshPhysicalMaterial({map:tapeMap(col,kind||'mask'),transparent:true,opacity:kind==='washi'?.86:.8,roughness:.62,sheen:.4,sheenRoughness:.5,sheenColor:new THREE.Color('#fff6e0'),side:THREE.DoubleSide,depthWrite:false,envMap:typeof PENV!=='undefined'?PENV:null,envMapIntensity:.2});
const tp=new THREE.Mesh(geo,m);tp.position.set(x,y,y<0?.034:.014);tp.rotation.z=rot;tp.renderOrder=2;parent.add(tp);}
/* binder clip: a folded spring-steel prism (narrow jaws biting the paper, wide rolled spine on top) in glossy black enamel,
with two polished wire handles folded up to meet over a push-pin in the cork */
let _bk,_ws;const binderMats=()=>_bk||(_bk=new THREE.MeshPhysicalMaterial({color:'#121212',roughness:.28,metalness:.3,clearcoat:1,clearcoatRoughness:.06,envMap:PENV,envMapIntensity:1.6})),
wireSteel=()=>_ws||(_ws=new THREE.MeshStandardMaterial({color:'#d2d5d9',roughness:.18,metalness:1,envMap:PENV,envMapIntensity:1.2}));
function binder(parent,x,y){const g=new THREE.Group();g.position.set(x,y-.006,.004);g.rotation.x=-.42;
const W=.052,H=.026,sh=new THREE.Shape();
sh.moveTo(-.0022,-H/2);sh.lineTo(-.0112,H/2-.004);sh.quadraticCurveTo(-.0122,H/2+.001,-.0072,H/2+.0012);sh.lineTo(.0042,H/2+.0012);sh.quadraticCurveTo(.0072,H/2,.0062,H/2-.004);sh.lineTo(.0012,-H/2);sh.closePath();
const geo=new THREE.ExtrudeGeometry(sh,{depth:W,bevelEnabled:true,bevelThickness:.0008,bevelSize:.0006,bevelSegments:2,curveSegments:8});geo.rotateY(Math.PI/2);geo.translate(-W/2,0,0);
const body=new THREE.Mesh(geo,binderMats());body.castShadow=true;g.add(body);
[[.0105,H/2-.003],[-.0058,H/2-.003]].forEach(([z,yy])=>{const lip=new THREE.Mesh(new THREE.CylinderGeometry(.0016,.0016,W*.98,12),binderMats());lip.rotation.z=Math.PI/2;lip.position.set(0,yy,z);g.add(lip);});
[[.0105,.004],[-.0058,-.002]].forEach(([z0,z1])=>{const y0=H/2-.003,yt=H/2+.024,hw=W/2-.007,tw=.009;
const pts=[[-hw,y0,z0],[-hw*.85,y0+.01,(z0+z1)/2+.002],[-tw,yt-.003,z1],[-tw*.5,yt,z1],[tw*.5,yt,z1],[tw,yt-.003,z1],[hw*.85,y0+.01,(z0+z1)/2+.002],[hw,y0,z0]].map(q=>new THREE.Vector3(...q));
const w=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts,false,'centripetal'),48,.00095,6,false),wireSteel());w.castShadow=true;g.add(w);});
parent.add(g);}
function paperclip(parent,x,y){const g=new THREE.Group();g.position.set(x,y-.004,.01);g.rotation.z=.12;g.scale.setScalar(1.7);
const L=.036,T=L/2,B=-L/2,P=[],arc=(cx,cy,r,a0,a1,n)=>{for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n;P.push([cx+Math.cos(a)*r,cy+Math.sin(a)*r]);}},line=(x0,y0,x1,y1,n)=>{for(let i=0;i<=n;i++)P.push([x0+(x1-x0)*i/n,y0+(y1-y0)*i/n]);};
const ri=.0024,rb=.0033,ro=.0045,ti=T-.0075;
line(.0029,B+.009,.0029,ti-ri,4);      // inner leg, starting a third of the way up
arc(.0005,ti-ri,ri,0,Math.PI,10);       // small top turn
line(-.0019,ti-ri,-.0019,B+rb,8);       // down the inside
arc(.0014,B+rb,rb,Math.PI,2*Math.PI,12);// bottom turn
line(.0047,B+rb,.0047,T-ro,10);        // up the outside
arc(.0002,T-ro,ro,0,Math.PI,14);        // big top turn
line(-.0043,T-ro,-.0043,B+.012,8);     // outer leg ends short of the bottom
const pts=[];P.forEach((q,i)=>{if(!i||Math.hypot(q[0]-P[i-1][0],q[1]-P[i-1][1])>1e-5)pts.push(new THREE.Vector3(q[0],q[1],(i%2?.0002:0)+(q[1]<B+.02?.0009:0)));});
const tb=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts,false,'centripetal',.1),220,.00085,6,false),wireSteel());tb.castShadow=true;g.add(tb);parent.add(g);}
/* ---------- each class, hung by hand: its own fastener, angle and way of moving ----------
motion: pend = swings on its pin (own frequency); drift = slow sway around a taped corner;
twist = heavy clip that bobs and turns; jiggle = paperclip that wiggles in short bursts;
flutter = one loose corner lifting in the air (which corner is per class); breathe = pinned at
four corners, only the middle bows; still = held flat */
const SPEC=[
{hang:'pin',   pin:'#c9a24e', px:-.05, rest:-4,   motion:'pend',  f:1.05, every:[5,9],  kick:.5},   // Lover's Eye
{hang:'pin2',  pins:['#4f8a4a','#4f8a4a'], rest:1.5, motion:'flutter', corner:[1,-1], amp:.012, ff:[.7,1.9], tagX:-.14}, // Tiny garden
{hang:'washi', tape:'#d7b46a', rest:6,    motion:'still', tagX:-.16},                       // Tree of Life
{hang:'binder',rest:-1,   motion:'twist', f:.62, every:[6,10]},                                  // Fridge magnets
{hang:'vtape', tape:'#e6d9b0', rest:-2.5, motion:'lift', f:.21, amp:.05}, // Flower frog
{hang:'pin',   pin:'#3f6fa0', px:.2, rest:2,  motion:'pend',  f:.95, every:[9,14], kick:.28, damp:2.6},    // Pony bead
{hang:'clip',  pin:'#c0392b', rest:2.8,   motion:'jiggle',f:1.8, every:[6,11]},                  // Valentine's earrings
{hang:'corner',pin:'#e2d6b8', rest:-9,    motion:'flutter', corner:[1,1], amp:.03, ff:[.33,.9], curlTR:.035}, // Love letters
{hang:'pin4',  pin:'#c9a24e', rest:.6,    motion:'breathe', f:.16, amp:.011}                      // Gothic lighter
];
const KEYS=['ws_flyer_lovers_eye.jpg','ws_flyer_tiny_garden.jpg','lp0','ws_flyer_fridge_magnets.jpg','ws_flyer_flower_frog.jpg','lp1','ws_flyer_valentine_earrings.jpg','lp2','ws_flyer_gothic_lighter.jpg'];
const SAFE=[0,1,3,5,6,8]; // new classes reuse hangs that suit any flyer
const specIx=w=>{const k=KEYS.indexOf(w.img||('lp'+(w.lp||0)));return k>=0?k:SAFE[w.i%SAFE.length];};
let seed=11;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const D2R=Math.PI/180;
const PAPER=(()=>{const N=256,c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d'),im=x.createImageData(N,N);let sd=7;const r=()=>(sd=(sd*16807)%2147483647)/2147483647;
for(let i=0;i<N*N;i++){const v=200+r()*40;im.data[i*4]=im.data[i*4+1]=im.data[i*4+2]=v;im.data[i*4+3]=255;}x.putImageData(im,0,0);
x.globalAlpha=.18;for(let i=0;i<900;i++){x.strokeStyle=r()<.5?'#fff':'#9a9a9a';x.lineWidth=.6;const a=r()*6.28,l=3+r()*9,px=r()*N,py=r()*N;x.beginPath();x.moveTo(px,py);x.lineTo(px+Math.cos(a)*l,py+Math.sin(a)*l);x.stroke();}
const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(3,4);return t;})();
const EDGE=new THREE.MeshStandardMaterial({color:'#f6f1e6',roughness:.95});
rowsL.forEach((row,ri)=>{
const rowTop=BH/2-.07-rowY[ri]+(rowHs[ri]<rowH?HEAD+.05:0);
row.segs.forEach(seg=>{
if(seg.first){const b=bannerMesh(seg.m);const bg=new THREE.Group();
bg.position.set(colX(seg.start)-cellW/2+b.w/2+.02,rowTop-HEAD/2,.014);bg.rotation.z=(seg.m%2?.012:-.009);board.add(bg);
bg.add(b.mesh);pin(bg,-b.w/2+.022,0,'#e2d6b8');pin(bg,b.w/2-.022,0,'#e2d6b8');banners.push({m:seg.m,mat:b.mat,g:bg,col:seg.start,ri,top:rowTop-HEAD/2+b.h/2});}
seg.items.forEach((w,k)=>{
const si=specIx(w),sp=SPEC[si];
const aspect=w.img?.76:(w.lp===1?5/6:w.lp===2?4/5:3/4);
const sc=[.98,.93,1.02,.95,.97,1.0,.94,1.03,.96][si], fh=FH*sc, fw=fh*aspect;
const cx=colX(seg.start+k)+[-.03,.045,-.05,.02,.055,-.04,.03,-.015,.05][si];
const top=rowTop-HEAD-.09-[.0,.05,.015,.065,.025,.055,.005,.04,.03][si]+.02;
let hx=0,hy=.03;
if(sp.hang==='pin')hx=sp.px*fw;
if(sp.hang==='corner'||sp.hang==='washi')hx=-fw/2+.035;
if(sp.hang==='binder')hy=0;
if(sp.hang==='clip')hy=-.018;
if(sp.hang==='vtape')hy=0;
const piv=new THREE.Group();piv.position.set(cx+hx,top-hy,.003);board.add(piv);
const sheet=new THREE.Group();sheet.position.set(-hx,-(fh/2-hy),0);piv.add(sheet);
const artMat=new THREE.MeshPhysicalMaterial({color:'#ffffff',roughness:.86,roughnessMap:PAPER,bumpMap:PAPER,bumpScale:.35,sheen:.35,sheenRoughness:.55,sheenColor:new THREE.Color('#fff8ec'),envMap:PENV,envMapIntensity:.25});
if(w.img)loader.load(BASE+w.img,t=>{t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=ANI;artMat.map=t;artMat.needsUpdate=true;kick();},undefined,()=>{artMat.map=posterTex(Object.assign({},w,{lp:w.lp||0}),aspect);artMat.needsUpdate=true;kick();});
else artMat.map=posterTex(w,aspect);
const geo=new THREE.BoxGeometry(fw,fh,.002,phone?6:10,phone?8:12,1);const pa=geo.attributes.position;
for(let q=0;q<pa.count;q++){const x=pa.getX(q),y=pa.getY(q),u=x/(fw/2),v=-y/(fh/2);
pa.setZ(q,pa.getZ(q)+u*u*.004+Math.max(0,v)*Math.max(0,v)*(u<0?.003:(sp.hang==='corner'?.002:.009))+(sp.curlTR?Math.pow(Math.max(0,u)*Math.max(0,-v),2.2)*sp.curlTR:0));}
const basePos=Float32Array.from(pa.array);geo.computeVertexNormals();
const edge=EDGE;
const card=new THREE.Mesh(geo,[edge,edge,edge,edge,artMat,edge]);card.castShadow=true;sheet.add(card);
const tz=fh/2;
if(sp.hang==='pin')pin(sheet,hx,tz-.012,sp.pin,[.05,-.08]);
if(sp.hang==='corner'){pin(sheet,hx,tz-.03,sp.pin,[.1,.05]);pin(sheet,fw/2-.03,-tz+.03,'#c9a24e',[-.05,-.04]).position.z=.012;
} // its partner pin, popped out and pushed in beside it
if(sp.hang==='pin2'){pin(sheet,-fw/2+.011,tz-.011,sp.pins[0],[.04,.06]);pin(sheet,fw/2-.011,tz-.011,sp.pins[1],[.06,-.05]);}
if(sp.hang==='pin4'){[[-1,1],[1,1],[1,-1]].forEach(([a,b])=>tack(sheet,a*(fw/2-.022),b*(fh/2-.022),sp.pin));pin(sheet,0,-(fh/2-.024),'#c9a24e',[-.04,.03]).position.z=.009;}
if(sp.hang==='washi'){tape(sheet,-fw/2+.02,tz-.02,.78,.11,sp.tape,.032,'washi');tape(sheet,fw/2-.02,-tz+.02,.74,.11,sp.tape,.032,'washi');}
if(sp.hang==='vtape'){tape(sheet,-fw*.3,tz,Math.PI/2+.05,.075,sp.tape,.032);tape(sheet,fw*.3,tz,Math.PI/2-.06,.075,sp.tape,.032);}
let bp=null;if(sp.hang==='binder'){binder(sheet,0,tz+.003);bp=pin(board,cx,top+.016,'#c9a24e');}
if(sp.hang==='clip'){paperclip(sheet,.0,tz-.001);pin(piv,0,0,sp.pin,[.05,.04]).position.z=.016;}
if(bp)bp.visible=false;
const rest=(sp.rest*D2R)+(sp.hang==='pin'?Math.atan(hx/(fh*.45)):0);
piv.rotation.z=rest;
const it={col:seg.start+k,ri,topY:top+.03,w,sp,si,boardPin:bp,card,nextTop:BH/2-.07-rowY[ri]-rowHs[ri],piv,sheet,geo,basePos,fw,fh,rest,a:rest,v:0,tw:0,twv:0,ph:rnd()*10,
swing:['pend','twist','jiggle'].includes(sp.motion),gain:sp.kick||.6,gT:9,gD:1,gA:0,
k:Math.pow(2*Math.PI*(sp.f||1),2),d:sp.damp||(sp.motion==='jiggle'?3.2:sp.motion==='twist'?.9:1.7),
lx:cx+(phone?0:[-.022,.018,.006,-.012,.024,-.016,.01,-.006,.02][si]),ly:top-fh-[.03,.058,.04,.022,.05,.034,.062,.026,.045][si],lt:[-2.4,1.6,-.6,2.8,-1.7,.9,-3.1,1.9,-1.2][si],lp:[34,62,50,28,70,44,58,38,66][si],next:(sp.every?sp.every[0]:6)+rnd()*3,in:false,t:-1,artMat,lift:0,dim:0,delay:phone?Math.min(.18,.05+((seg.start+k)%COLS)*.06):[.0,.35,.62,.18,.85,.5,1.05,.27,.74][si]};
sheet.visible=false;card.userData.it=it;clickables.push(card);
it.casters=[];sheet.traverse(m=>{if(m.isMesh&&m.castShadow){it.casters.push(m);m.castShadow=false;}});
pieces.push(it);
});
});
});
pieces.forEach(p=>{p.in=true;p.drop=1;p.t=0;p.sheet.visible=true;p.sheet.position.z=0;if(p.boardPin)p.boardPin.visible=true;p.casters.forEach(m=>m.castShadow=true);});
S.add(new THREE.HemisphereLight('#fff6e8','#3a2e22',1.15));
const key=new THREE.DirectionalLight('#fff0dc',1.25);key.position.set(-.9,1.6,3.2);key.castShadow=true;
(()=>{try{const PS=new THREE.Scene(),N=128,rt=new THREE.WebGLRenderTarget(N,N);rt.texture.colorSpace=THREE.SRGBColorSpace;
PS.add(new THREE.HemisphereLight('#fff6e8','#3a2e22',1.15));const k=new THREE.DirectionalLight('#fff0dc',1.6);k.position.set(-.9,1.6,3.2);PS.add(k);
const g=new THREE.Group();g.add(new THREE.Mesh(PINGEO,BRASS));g.rotation.set(.15,-.15,0);PS.add(g);
const c=new THREE.OrthographicCamera(-.0145,.0145,.0145,-.0145,.001,1);c.position.set(0,0,.3);c.lookAt(0,0,0);
const cc=new THREE.Color();R.getClearColor(cc);const ca=R.getClearAlpha();R.setRenderTarget(rt);R.setClearColor(0x000000,0);R.clear();R.render(PS,c);
const px=new Uint8Array(N*N*4);R.readRenderTargetPixels(rt,0,0,N,N,px);R.setRenderTarget(null);R.setClearColor(cc,ca);rt.dispose();
const cv=document.createElement('canvas');cv.width=cv.height=N;const x=cv.getContext('2d'),im=x.createImageData(N,N);
for(let y=0;y<N;y++)im.data.set(px.subarray((N-1-y)*N*4,(N-y)*N*4),y*N*4);x.putImageData(im,0,0);
document.getElementById('ws').style.setProperty('--tkpin','url('+cv.toDataURL()+')');}catch(e){}})();
key.shadow.mapSize.set(phone?1024:2048,phone?1024:2048);{const L=key.position.length(),d=key.position.clone().normalize(),ext=(BH/2+.4)*Math.abs(d.y)+(BW/2+.4)*Math.abs(d.x)+.35;
Object.assign(key.shadow.camera,{left:-BW/2-.4,right:BW/2+.4,top:BH/2+.4,bottom:-BH/2-.4,near:Math.max(.1,L-ext),far:L+ext});}
key.shadow.radius=phone?2.5:4;key.shadow.blurSamples=16;key.shadow.bias=-.0004;key.shadow.normalBias=.006;S.add(key);
const fillL=new THREE.DirectionalLight('#e8f0ff',.35);fillL.position.set(2,.5,2.5);S.add(fillL);
const months=byMonth.map(g=>g.m);let mon=-1;
const mEl=document.getElementById('wsmonths');
mEl.innerHTML='<button type="button" data-m="-1" class="on" aria-pressed="true">All</button>'+months.map(m=>'<button type="button" data-m="'+m+'" aria-pressed="false">'+FULL[m]+'</button>').join('');
mEl.addEventListener('click',e=>{const b=e.target.closest('[data-m]');if(!b)return;mon=(+b.dataset.m===mon)?-1:+b.dataset.m;[...mEl.children].forEach(x=>{const on=+x.dataset.m===mon;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on);});kick();
pieces.forEach(p=>{if((mon<0||p.w.m===mon)&&p.swing){p.gT=0;p.gD=.6;p.gA=(rnd()-.5)*3.2*p.gain;}});});
const ray=new THREE.Raycaster(),ptr=new THREE.Vector2(-9,-9);let hovered=null,lifted=null,lastX=null;
function pick(e){const r=cv.getBoundingClientRect();ptr.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(ptr,cam);
const h=ray.intersectObjects(clickables,false)[0];return h?h.object.userData.it:null;}
cv.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;const it=pick(e);kick();
if(it&&it!==hovered&&it.swing){const dx=lastX==null?8:e.clientX-lastX;{it.gT=0;it.gD=.32;it.gA=Math.max(-5,Math.min(5,-dx*.14))*it.gain;}}
if(e.pointerType!=='touch'){hovered=it;cv.style.cursor=it?'pointer':'';}lastX=e.clientX;});
cv.addEventListener('pointerleave',()=>{hovered=null;ptr.set(-9,-9);});
cv.addEventListener('click',e=>{const it=pick(e);if(it)openZoom(it);});
const zoom=document.getElementById('wszoom');zoom.setAttribute('aria-label','Workshop details');
let zTimer=0,zFrom=null;
function openZoom(it){clearTimeout(zTimer);window.__wsLastTag=it.tk||null;zFrom=(it.tk&&document.activeElement===it.tk)?it.tk:(document.activeElement||null);lifted=it;kick();const w=it.w;document.getElementById('wsza').innerHTML=w.img?'<img src="'+BASE+w.img+'" alt="'+esc(w.t)+' flyer">':'<canvas class="zp"></canvas>';
if(!w.img){const src=it.artMat.map.image,c=document.querySelector('#wsza canvas');c.width=src.width;c.height=src.height;c.getContext('2d').drawImage(src,0,0);}
document.getElementById('wszb').innerHTML='<div class="dd">'+esc(w.dateLine)+'</div><h3>'+esc(w.t)+'</h3>'+(w.who?'<p><b>with '+esc(w.who)+'</b></p>':'')+'<p>'+esc(w.len)+(w.few?' · '+esc(w.few):'')+'</p><div class="pr">$'+w.p+'</div><a href="'+w.url+'" data-book="'+esc(w.t)+'" target="_blank" rel="noopener">Book a seat</a>';
zTimer=setTimeout(()=>{zoom.classList.add('open');SC.style.overflowY='hidden';const x=zoom.querySelector('.x');if(x)x.focus({preventScroll:true});},still?0:260);}
function closeZoom(){clearTimeout(zTimer);if(!zoom.classList.contains('open')&&!lifted)return;zoom.classList.remove('open');SC.style.overflowY='';lifted=null;kick();const f=zFrom;zFrom=null;if(f&&f.focus&&document.contains(f))f.focus({preventScroll:true});}
zoom.addEventListener('click',e=>{if(e.target===zoom||e.target.closest('.x')||e.target.closest('a[data-book]'))closeZoom();});
addEventListener('keydown',e=>{if(e.key==='Escape')closeZoom();});
const ov=document.getElementById('wsov');const WD=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
pieces.forEach(p=>{const c=Math.cos(p.rest),sn=Math.sin(p.rest);let lo=1e9;
[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([ux,uy])=>{const x=p.sheet.position.x+ux*p.fw/2,y=p.sheet.position.y+uy*p.fh/2;lo=Math.min(lo,p.piv.position.y+x*sn+y*c);});
const sw=p.swing?Math.min(.05,p.fh*Math.abs(p.gain)*.12+.012):.006;
p.ly=lo-sw-.028-[.0,.018,.008,.0,.014,.004,.02,.0,.01][p.si];});
pieces.forEach(p=>{const w=p.w;
p.tk=document.createElement('button');p.tk.type='button';p.tk.className='tk';p.tk.setAttribute('aria-label',w.t+', '+w.dateLine+', $'+w.p+', book a seat');
p.tk.innerHTML='<span class="tg"><span class="st" style="--sr:'+[-2.5,1.8,-1.2,2.4,-3,1.1,-1.8,2.9,-.8][p.si]+'deg"><i>'+WD[w.date.getDay()].slice(0,3).toUpperCase()+'</i><b>'+MONS[w.m].toUpperCase()+' '+w.date.getDate()+'</b></span><strong>'+esc(w.t)+'</strong><span class="m"><b class="tm">'+esc(w.h)+'</b> · $'+w.p+(w.few?' · '+esc(w.few):'')+'</span><span class="bk">Book a seat</span></span><i class="p2"></i>';
p.tk.style.opacity=0;p.tk.style.setProperty('--lp',p.lp+'%');p.tk.style.setProperty('--p2',(p.lp<50?[86,82,88][p.w.i%3]:[14,18,12][p.w.i%3])+'%');p.tk.addEventListener('click',()=>openZoom(p));p.tk.addEventListener('pointerenter',()=>{hovered=p;kick();});p.tk.addEventListener('pointerleave',()=>{if(hovered===p)hovered=null;kick();});ov.appendChild(p.tk);
});
const _v=new THREE.Vector3();
let tkKey='';
/* r23: desktop columns stack on their own like a real pinboard: each flyer hangs just under the tag above it
(rows used to reserve room for the row's tallest tag, which left holes under short tags). Tag heights are
measured at a fixed scale (type and width both scale with the board, so the height in metres is constant). */
let packed=null;
function pack(again){if(phone)return;
if(!packed)packed={bh:BH,p:pieces.map(p=>({px:p.piv.position.x,bx:p.boardPin?p.boardPin.position.x:0,lx:p.lx,py:p.piv.position.y,by:p.boardPin?p.boardPin.position.y:0,ly:p.ly,nt:p.nextTop})),b:banners.map(b=>b.g.position.y)};
BH=packed.bh;pieces.forEach((p,i)=>{const o=packed.p[i];p.piv.position.x=o.px;if(p.boardPin)p.boardPin.position.x=o.bx;p.lx=o.lx;p.piv.position.y=o.py;if(p.boardPin)p.boardPin.position.y=o.by;p.ly=o.ly;p.nextTop=o.nt;});banners.forEach((b,i)=>b.g.position.y=packed.b[i]);
const K=1000,hs=pieces.map(p=>{const t=p.tk,d=t.style.getPropertyValue('--df'),wd=t.style.width,v=t.style.visibility;t.style.setProperty('--df',(.036*TUNE.tg*K).toFixed(1)+'px');t.style.width=(TW*TUNE.tg*K).toFixed(0)+'px';t.style.visibility='hidden';
const h=t.offsetHeight/K,w=t.offsetWidth/K,a=Math.abs(p.lt||0)*D2R;t.style.setProperty('--df',d);t.style.width=wd;t.style.visibility=v;return h*Math.cos(a)+w/2*Math.sin(a)+.012;});
const ext=p=>{const cs=Math.cos(p.rest),sn=Math.sin(p.rest);let l=1e9,r=-1e9;[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([ux,uy])=>{const x=p.sheet.position.x+ux*p.fw/2,y=p.sheet.position.y+uy*p.fh/2,X=p.piv.position.x+x*cs-y*sn;l=Math.min(l,X);r=Math.max(r,X);});const pad=(/tape|washi/.test(p.sp.hang||'')?.03:.012)+(p.swing?.02:0);return [l-pad,r+pad];};
const SG=.03,inL=-BW/2+.05,inR=BW/2-.05;
for(let r=0;r<=Math.max(...pieces.map(p=>p.ri));r++){const row=pieces.filter(p=>p.ri===r).sort((a,b)=>a.col-b.col);if(!row.length)continue;
const mv=(p,d)=>{p.piv.position.x+=d;if(p.boardPin)p.boardPin.position.x+=d;p.lx+=d;};
for(let it=0;it<4;it++){
for(let i=1;i<row.length;i++){const [,r0]=ext(row[i-1]),[l1]=ext(row[i]);const ov=r0+SG-l1;if(ov>0){mv(row[i-1],-ov/2);mv(row[i],ov/2);}}
const [l0]=ext(row[0]);if(l0<inL)row.forEach(p=>mv(p,inL-l0));const [,rN]=ext(row[row.length-1]);if(rN>inR){const d=rN-inR;row.forEach(p=>mv(p,-d));}
const [l2]=ext(row[0]);if(l2<inL){/* no room left: squeeze the overlaps out from the left edge */let x=inL;row.forEach(p=>{const [l]=ext(p);if(l<x)mv(p,x-l);x=ext(p)[1]+SG*.5;});}}}
const bottom=new Array(COLS).fill(null),G=.06,rows=Math.max(...pieces.map(p=>p.ri));
for(let r=0;r<=rows;r++)for(let c=0;c<COLS;c++){const p=pieces.find(q=>q.ri===r&&q.col===c);if(!p)continue;const b=banners.find(q=>q.ri===r&&q.col===c);
let dy=0;if(bottom[c]!==null){const cs=Math.cos(p.rest),sn=Math.sin(p.rest);let hi=-1e9;[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([ux,uy])=>{const x=p.sheet.position.x+ux*p.fw/2,y=p.sheet.position.y+uy*p.fh/2;hi=Math.max(hi,p.piv.position.y+x*sn+y*cs);});const top=b?b.top:hi+.035;dy=bottom[c]-G-top;}
if(dy){p.piv.position.y+=dy;if(p.boardPin)p.boardPin.position.y+=dy;p.ly+=dy;if(b)b.g.position.y+=dy;}
bottom[c]=p.ly-hs[pieces.indexOf(p)];}
pieces.forEach(p=>p.nextTop=-1e3);
const lo=Math.min(...bottom.filter(v=>v!==null)),nBH=Math.max(.8,packed.bh/2-lo+.26),cy=packed.bh/2-nBH/2;BH=nBH;
cork.geometry.dispose();cork.geometry=new THREE.BoxGeometry(BW,BH,.02);cork.position.y=cy;ct.repeat.set(BW/.5,BH/.5);
frameMesh.geometry.dispose();frameMesh.geometry=frameGeo();frameMesh.position.y=cy;board.position.y=-cy;
Object.assign(key.shadow.camera,{top:BH/2+.4-cy,bottom:-BH/2-.4-cy});key.shadow.camera.updateProjectionMatrix();if(R.shadowMap)R.shadowMap.needsUpdate=true;
if(again)resize();}
pack();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>pack(1));
function solveTags(W){const G=12,rows=[];
pieces.slice().sort((a,b)=>b.ly-a.ly).forEach(p=>{const r=rows.find(r=>Math.abs(r[0].ly-p.ly)<.25);r?r.push(p):rows.push([p]);});
rows.forEach(r=>{r.sort((a,b)=>a._x-b._x);r.forEach(p=>{p._w/=(p.ws||1);p.dx=0;p.ws=1;});
const span=(r[r.length-1]._x-r[0]._x)+(r[0]._w+r[r.length-1]._w)/2,need=r.reduce((t,p)=>t+p._w*1.06,0)+G*(r.length-1);
if(r.length>1&&need>span+40){const k=Math.max(.72,(span+40-G*(r.length-1))/r.reduce((t,p)=>t+p._w*1.06,0));r.forEach(p=>{p.ws=k;p._w*=k;});}
for(let it=0;it<12;it++)for(let i=0;i<r.length-1;i++){const a=r[i],b=r[i+1];
const gap=(b._x+b.dx-b._w*.53)-(a._x+a.dx+a._w*.53);if(gap<G){const m=(G-gap)/2;a.dx-=m;b.dx+=m;}}
r.forEach(p=>{const l=p._x+p.dx-p._w*.53,rt=p._x+p.dx+p._w*.53;if(l<6)p.dx+=6-l;if(rt>W-6)p.dx-=rt-(W-6);});});}
function placeLabels(p,W,H,ppm,df,force){
_v.set(p.lx,p.ly,.02);board.localToWorld(_v);_v.project(cam);const x=(_v.x+1)/2*W,y=(1-_v.y)/2*H;
const yc=y-(p.fh/2+.06)*ppm;p.onScr=yc<H*.95&&y>-H*.05;
const vis=y<H+40&&y>-p.fh*ppm-200;if(vis!==p._vis){p._vis=vis;p.tk.style.visibility=vis?'':'hidden';}
if(!vis&&!force)return;
if(force){const d=(df*(p.dfk||1)).toFixed(2);if(d!==p._df){p._df=d;p.tk.style.setProperty('--df',d+'px');}
p._x=x;p._w=(phone?cellW*1.02:TW*TUNE.tg)*ppm*(p.ws||1);const wv=p._w.toFixed(1);if(wv!==p._wv){p._wv=wv;p.tk.style.width=wv+'px';}}
const tr='translate('+(x+(p.dx||0)).toFixed(1)+'px,'+y.toFixed(1)+'px) translate(-50%,0) rotate('+p.lt+'deg)';if(tr!==p._tr){p._tr=tr;p.tk.style.transform=tr;}
const op=p.in?(1-p.dim*.5).toFixed(2):'0';if(op!==p._op){p._op=op;p.tk.style.opacity=op;}}
function fitTags(ppm){pieces.forEach(p=>{const room=(p.ly-p.nextTop-.02)*ppm,h=p.tk.offsetHeight/(p.dfk||1);p.dfk=h>room&&room>0?Math.max(.72,room/h):1;});}
const bwEl=document.getElementById('wsbw'),stkEl=document.getElementById('wsstk');let tall=false,ppmT=300,cw=1,ch=1,topOff=0;
function resize(){const w=cv.parentElement.clientWidth;tall=phone;wsEl.classList.toggle('wstall',tall);tkKey='';kick();
if(tall){topOff=parseFloat(getComputedStyle(stkEl).top)||0;const h=stkEl.clientHeight;if(!w||!h)return;cw=w;ch=h;R.setSize(w,h,false);cam.aspect=w/h;cam.userData.z=(BW+(phone?.1:.26))/2/Math.tan(cam.fov*Math.PI/360)/cam.aspect;cam.updateProjectionMatrix();
ppmT=h/(2*Math.tan(cam.fov*Math.PI/360)*cam.userData.z);bwEl.style.height=Math.round((BH+.3)*ppmT)+'px';return;}
bwEl.style.height='';const aspect=(BW+.14)/(BH+.16);
let h=Math.round(w/aspect);h=Math.min(h,Math.round(innerHeight*2.4));if(!w||!h)return;cw=w;ch=h;cv.style.height=h+'px';R.setSize(w,h,false);cam.aspect=w/h;
const fitH=(BH+.14)/2/Math.tan(cam.fov*Math.PI/360),fitW=(BW+.12)/2/Math.tan(cam.fov*Math.PI/360)/cam.aspect;cam.userData.z=Math.max(fitH,fitW);cam.updateProjectionMatrix();}
addEventListener('resize',resize);resize();
let started=false;
const clock=new THREE.Clock();let mx=0,my=0,T=0;
addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;},{passive:true});
let lastScroll=SC.scrollTop;
const sm=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t);};
function deform(p,fn){if(!p.onScr)return;const pa=p.geo.attributes.position,b=p.basePos,hw=p.fw/2,hh=p.fh/2;
for(let q=0;q<pa.count;q++){const x=b[q*3],y=b[q*3+1];pa.setZ(q,b[q*3+2]+fn(x/hw,-y/hh));}
pa.needsUpdate=true;p.geo.computeVertexNormals();}
function frame(){raf=0;if(lost)return;const B=bwEl.getBoundingClientRect();if(document.hidden||B.bottom<-200||B.top>innerHeight+200){clock.getDelta();return;}
if(phone&&!still){const n=performance.now();if(n-lastR<31){raf=requestAnimationFrame(frame);return;}lastR=n;} // phones: ~30 fps while the board is on screen
if(!started&&B.top<innerHeight*.98){started=true;pieces.forEach(p=>{p.t=still?0:-p.delay;});}
const dt=Math.max(.001,Math.min(.04,clock.getDelta()));T+=dt;let busy=!still,moved=false;try{
if(tall){const Vh=ch/ppmT,off=Math.min(Math.max(0,topOff-B.top),Math.max(0,bwEl.offsetHeight-ch));const cy=(BH+.3)/2-Vh/2-off/ppmT;cam.position.set(0,cy,cam.userData.z);cam.lookAt(0,cy,0);}
else{const tx=0,ty=0;cam.position.x+=(tx-cam.position.x)*.06;cam.position.y+=(ty-cam.position.y)*.06;cam.position.z=cam.userData.z;cam.lookAt(0,0,0);}
const W=cw,H=ch,ppm=H/(2*Math.tan(cam.fov*Math.PI/360)*cam.position.z);
const df=Math.max(phone?11:12,ppm*(phone?.03:.036*TUNE.tg)); // type scales with the board, so tags always fill their row
const sv=SC.scrollTop-lastScroll;lastScroll=SC.scrollTop;wind=wind*Math.exp(-dt*3)+(sv/Math.max(dt,.008)*.016)*(1-Math.exp(-dt*8));if(Math.abs(wind)<.05)wind=0;
pieces.forEach(p=>{const s=p.sp;
if(p.t>-99&&!p.in&&started&&p.onScr){p.t+=dt;if(p.t>=0){p.in=true;p.sheet.visible=true;if(p.boardPin)p.boardPin.visible=true;p.drop=0;if(p.swing&&!still)p.v+=(.6+rnd()*.6)*p.gain*(p.w.i%2?1:-1);}}
if(p.in&&p.drop<1){p.drop=still?1:Math.min(1,p.drop+dt*3.2);const e=1-Math.pow(1-p.drop,3);p.sheet.position.z=.25*(1-e);busy=true;moved=true;if(p.drop>=1)p.casters.forEach(m=>m.castShadow=true);}
let ang=p.rest;
if(p.swing&&p.in&&!still){
p.next-=dt;if(p.next<=0){p.next=(s.every[0]+rnd()*(s.every[1]-s.every[0]))/Math.max(.1,TUNE.gu);
p.gT=0;p.gD=.5+rnd()*.5;p.gA=(rnd()<.5?-1:1)*(s.motion==='jiggle'?3.5:s.motion==='twist'?1.1:1.4+rnd()*1.3)*p.gain*TUNE.sw;if(s.motion==='twist')p.twv+=(rnd()-.5)*.12;}
const n=Math.ceil(dt*240),h=dt/n,br=-wind*.09*p.gain*TUNE.br*TUNE.sw*(.8+.4*Math.sin(p.ph));
for(let q=0;q<n;q++){let F=br;if(p.gT<p.gD){F+=p.gA*Math.sin(Math.PI*p.gT/p.gD);p.gT+=h;}
p.v+=(-p.k*Math.sin(p.a-p.rest)-p.d*TUNE.dp*p.v+F)*h;p.a+=p.v*h;
if(s.motion==='twist'){p.twv+=(-9*p.tw-.9*p.twv)*h;p.tw+=p.twv*h;}}
if(!isFinite(p.a)||!isFinite(p.v)){p.a=p.rest;p.v=0;}
const L=TUNE.lim*D2R;ang=p.rest+L*Math.tanh((p.a-p.rest)/L); // big swings ease off instead of hitting a stop
if(Math.abs(p.v)>.002||Math.abs(p.a-p.rest)>.002||p.gT<p.gD||Math.abs(wind)>.5){busy=true;moved=true;}
if(s.motion==='twist'){const tw=.07*Math.tanh(p.tw/.07);p.piv.rotation.y=tw;p.piv.position.z=(phone?.003:.016)+Math.abs(tw)*p.fw*.5;}
}
if(s.motion==='drift'&&!still)ang=p.rest+(Math.sin(T*2*Math.PI*s.f+p.ph)*.7+Math.sin(T*2*Math.PI*s.f*2.3+p.ph*2)*.3)*s.amp*D2R;
p.piv.rotation.z=ang;
if(p.in&&!still&&s.motion==='flutter'){const [cxs,cys]=s.corner;const a=s.amp*(.55+.3*Math.sin(T*2*Math.PI*s.ff[0]+p.ph)+.15*Math.sin(T*2*Math.PI*s.ff[1]+p.ph*3));
deform(p,(u,v)=>{const w=sm(.35,1,u*cxs)*sm(.25,1,-v*cys);return w*w*a;});}
if(p.in&&!still&&s.motion==='breathe'){const a=s.amp*(.5+.5*Math.sin(T*2*Math.PI*s.f+p.ph));deform(p,(u,v)=>(1-u*u)*(1-v*v)*a);}
const lt=lifted===p?1:hovered===p?.25:0;p.lift+=(lt-p.lift)*(1-Math.exp(-dt*9));if(Math.abs(lt-p.lift)>.002)busy=true;
const lf=s.motion==='lift'&&p.in&&!still?s.amp*(.5+.5*Math.sin(T*2*Math.PI*s.f+p.ph))*(.75+.25*Math.sin(T*1.7+p.ph)):0;
p.piv.position.z=(phone?.003:.016)+(s.motion==='twist'?Math.abs(p.tw)*p.fw*.5:0)+p.lift*.18;p.piv.rotation.x=-p.lift*.12-lf;
const dm=(mon>=0&&p.w.m!==mon)?1:0;p.dim+=(dm-p.dim)*(1-Math.exp(-dt*16));if(Math.abs(dm-p.dim)>.002)busy=true;
p.artMat.color.setScalar(p.artMat.map?1-p.dim*.68:.9);
});
if(tkKey!==W+'x'+Math.round(ppm)){tkKey=W+'x'+Math.round(ppm);pieces.forEach(p=>{p.ws=1;placeLabels(p,W,H,ppm,df,true);});fitTags(ppm);pieces.forEach(p=>placeLabels(p,W,H,ppm,df,true));solveTags(W);pieces.forEach(p=>placeLabels(p,W,H,ppm,df,true));}
else pieces.forEach(p=>placeLabels(p,W,H,ppm,df,false));
if(started&&pieces.some(p=>!p.in&&((!still&&!phone)||p.onScr)))busy=true;
banners.forEach(b=>{const on=mon<0||b.m===mon;b.mat.color.setScalar(on?1:.35);});
if(phone&&(moved||!shDone)){R.shadowMap.needsUpdate=true;shDone=!moved&&started&&pieces.every(p=>p.in);}
R.render(S,cam);}catch(err){if(!window.__wsErr){window.__wsErr=err;console.error('[ws-board]',err);}}
if(busy)raf=requestAnimationFrame(frame);}
function kick(){if(!raf&&!lost)raf=requestAnimationFrame(frame);}
SCR.addEventListener('scroll',kick,{passive:true});document.addEventListener('visibilitychange',kick);
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();lost=true;cancelAnimationFrame(raf);raf=0;wsEl.classList.add('wsnogl');});
kick();
(()=>{const Q=new URLSearchParams(location.search);if(Q.get('tune')!=='1')return;const el=document.createElement('div');el.id='wstune';el.style.cssText='position:fixed;right:12px;bottom:12px;z-index:99999;background:rgba(20,14,10,.92);color:#f2ead2;font:12px/1.3 system-ui,sans-serif;padding:10px 12px;border-radius:8px;width:250px;box-shadow:0 6px 20px rgba(0,0,0,.5)';document.body.appendChild(el);
const K=[['sw','Swing strength',0,3,.05,.9,0],['dp','Damping (settle speed)',.2,3,.05,1.45,0],['gu','Gust frequency',0,4,.05,.85,0],['br','Scroll breeze',0,3,.05,1.05,0],['lim','Max swing (deg)',2,30,.5,12,0],['tg','Tag size',.5,1.1,.02,.74,1],['ps','Poster size',.9,1.3,.02,1.12,1]];
el.innerHTML='<b style="font-size:13px">Pinboard tuning</b><div style="opacity:.7;margin:2px 0 6px">Swing sliders apply on release (reload); size sliders too.</div>'+K.map(([k,l,a,b,st,d])=>'<label style="display:block;margin:5px 0">'+l+' <span id="v_'+k+'">'+(Q.get(k)??d)+'</span><input type="range" min="'+a+'" max="'+b+'" step="'+st+'" value="'+(Q.get(k)??d)+'" data-k="'+k+'" style="width:100%"></label>').join('')+'<button id="tcopy" style="margin-top:6px;width:100%;padding:6px;background:#5e2b63;color:#fff;border:0;border-radius:4px;cursor:pointer">Copy settings</button><button id="treset" style="margin-top:4px;width:100%;padding:4px;background:none;color:#f2ead2;border:1px solid #f2ead2;border-radius:4px;cursor:pointer">Reset</button>';
el.querySelectorAll('input').forEach(i=>{i.oninput=()=>{document.getElementById('v_'+i.dataset.k).textContent=i.value;};i.onchange=()=>{Q.set(i.dataset.k,i.value);sessionStorage.wsTuneY=document.getElementById('app')?.scrollTop||scrollY;location.search=Q.toString();};});
const y=+sessionStorage.wsTuneY;if(y){addEventListener('load',()=>{const a=document.getElementById('app');setTimeout(()=>{a&&a.scrollHeight>a.clientHeight?a.scrollTop=y:scrollTo(0,y);},400);});}
document.getElementById('tcopy').onclick=e=>{const t='pinboard tune: '+K.map(([k,, , , ,d])=>k+'='+(Q.get(k)??d)).join(' ');navigator.clipboard.writeText(t).then(()=>{e.target.textContent='Copied: paste it to Claude';},()=>{e.target.insertAdjacentHTML('afterend','<textarea readonly style="width:100%;height:60px;margin-top:4px">'+t+'</textarea>');});};
document.getElementById('treset').onclick=()=>{K.forEach(([k])=>Q.delete(k));location.search=Q.toString();};})();
})().catch(e=>{console.error("[ws-board]",e);const w=document.getElementById("ws");if(w)w.classList.add("wsnogl");});
