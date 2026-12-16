/* Hangover Studio: home journey v25
   v25: same journey as v24, with smooth scroll (Lenis), a GSAP ScrollTrigger timeline in chapters driving
   the progress, one Catmull-Rom curve for the camera, a complete overlap of the two H on the first scroll,
   the points of the case constellation becoming the cards, and quality that adapts to the frame rate.
   Opening, monochrome, one effect: the horizontal overlap of the logo file (HH, CIAO, NAPOLI, YO). The
   word is set in the brand typeface at the weight of those examples (stem about 11% of the cap height),
   so the two copies stay legible where they cross. HANGOVER appears overlapped, the copy shifted right by
   34% of the H; the copy slides back and the word reads. It flattens into the bar, which takes depth as
   it becomes the crossbar: the 3D starts there, the bars grow and the H doubles into the HH.
   Still scene: the HH answers the pointer, the second H slides over the first and follows it, with weight.
   Second scroll: a vertigo move (dolly zoom) brings the HH to the front and stretches the depth between
   the two H. Third scroll: the camera enters the intersection of the two windows and the line starts
   there; the journey runs along it through the universe of the work and, after "Make it last.", reaches
   the constellation of the case studies; the static case cards follow. */
(async function(){
"use strict";
const GLYPHS={"upm":2000,"cap":1300,"g":{"A":{"a":1260,"c":[["M",275,477],["L",275,350],["L",974,350],["L",974,477],["Z"],["M",1222,0],["L",713,1301],["L",550,1301],["L",38,0],["L",198,0],["L",627,1128],["L",1065,0],["Z"]]},"E":{"a":1106,"c":[["M",1022,1301],["L",106,1301],["L",106,0],["L",1022,0],["L",1022,136],["L",251,136],["L",251,598],["L",965,598],["L",965,731],["L",251,731],["L",251,1163],["L",1022,1163],["Z"]]},"G":{"a":1345,"c":[["M",1110,616],["L",1110,0],["L",1239,0],["L",1239,673],["Z"],["M",661,673],["L",661,545],["L",1216,545],["L",1239,673],["Z"],["M",87,654],["Q",87,458,159,307],["Q",230,155,357,70],["Q",484,-16,650,-16],["Q",806,-16,925,61],["Q",1044,137,1111,275],["Q",1177,412,1177,592],["L",1082,592],["Q",1082,374,971,248],["Q",860,121,668,121],["Q",466,121,351,263],["Q",235,405,235,654],["Q",235,906,356,1045],["Q",476,1184,695,1184],["Q",868,1184,968,1100],["Q",1068,1017,1090,873],["L",1239,873],["Q",1221,1007,1149,1107],["Q",1077,1208,961,1264],["Q",845,1320,693,1320],["Q",510,1320,373,1237],["Q",237,1155,162,1006],["Q",87,856,87,654],["Z"]]},"H":{"a":1234,"c":[["M",106,1301],["L",106,0],["L",251,0],["L",251,603],["L",985,603],["L",985,0],["L",1128,0],["L",1128,1301],["L",985,1301],["L",985,741],["L",251,741],["L",251,1301],["Z"]]},"I":{"a":354,"c":[["M",105,1301],["L",105,0],["L",251,0],["L",251,1301],["Z"]]},"L":{"a":1066,"c":[["M",999,0],["L",999,136],["L",251,136],["L",251,1301],["L",106,1301],["L",106,0],["Z"]]},"N":{"a":1240,"c":[["M",992,1301],["L",992,231],["L",297,1301],["L",106,1301],["L",106,0],["L",251,0],["L",251,1111],["L",978,0],["L",1134,0],["L",1134,1301],["Z"]]},"O":{"a":1380,"c":[["M",87,635],["Q",87,440,163,294],["Q",238,147,374,66],["Q",510,-16,692,-16],["Q",873,-16,1009,66],["Q",1144,147,1220,294],["Q",1296,440,1296,635],["Q",1296,841,1220,995],["Q",1144,1149,1009,1234],["Q",873,1320,692,1320],["Q",510,1320,374,1234],["Q",238,1149,163,995],["Q",87,841,87,635],["Z"],["M",1147,635],["Q",1147,392,1027,257],["Q",908,121,692,121],["Q",474,121,355,257],["Q",235,392,235,635],["Q",235,894,355,1039],["Q",474,1184,692,1184],["Q",908,1184,1027,1039],["Q",1147,894,1147,635],["Z"]]},"R":{"a":1169,"c":[["M",581,534],["Q",748,534,828,476],["Q",908,418,924,290],["L",957,0],["L",1098,0],["L",1063,307],["Q",1051,413,1011,477],["Q",970,541,890,569],["Q",811,598,683,598],["Z"],["M",650,1167],["Q",787,1167,864,1100],["Q",941,1033,941,911],["Q",941,794,864,730],["Q",787,665,650,665],["L",251,665],["L",251,1167],["Z"],["M",683,572],["Q",804,572,896,616],["Q",987,659,1037,738],["Q",1088,816,1088,919],["Q",1088,1035,1035,1121],["Q",982,1206,888,1254],["Q",793,1301,666,1301],["L",106,1301],["L",106,0],["L",251,0],["L",251,534],["L",667,534],["Z"]]},"S":{"a":1157,"c":[["M",648,574],["Q",786,559,856,503],["Q",925,447,925,353],["Q",925,244,838,180],["Q",752,115,611,115],["Q",443,115,350,182],["Q",258,249,235,390],["L",84,390],["Q",104,207,241,95],["Q",378,-16,609,-16],["Q",749,-16,853,30],["Q",957,75,1014,158],["Q",1072,241,1072,352],["Q",1072,669,665,717],["L",507,739],["Q",370,759,306,806],["Q",242,854,242,943],["Q",242,1054,330,1120],["Q",418,1187,563,1187],["Q",716,1187,798,1119],["Q",880,1052,902,913],["L",1048,913],["Q",1031,1102,902,1210],["Q",774,1318,565,1318],["Q",348,1318,223,1216],["Q",97,1114,97,939],["Q",97,790,198,703],["Q",299,615,486,593],["Z"]]},"T":{"a":1189,"c":[["M",1124,1301],["L",67,1301],["L",67,1163],["L",524,1163],["L",524,0],["L",667,0],["L",667,1163],["L",1124,1163],["Z"]]},"U":{"a":1232,"c":[["M",97,1301],["L",97,503],["Q",97,348,162,231],["Q",228,113,346,49],["Q",464,-16,620,-16],["Q",773,-16,890,49],["Q",1007,113,1072,231],["Q",1137,348,1137,503],["L",1137,1301],["L",992,1301],["L",992,503],["Q",992,323,894,224],["Q",796,124,620,124],["Q",440,124,340,224],["Q",240,323,240,503],["L",240,1301],["Z"]]},"V":{"a":1234,"c":[["M",38,1301],["L",535,0],["L",698,0],["L",1196,1301],["L",1037,1301],["L",618,173],["L",196,1301],["Z"]]}},"g6":{" ":{"a":398,"c":[]},".":{"a":438,"c":[["M",84,272],["L",84,0],["L",357,0],["L",357,272],["Z"]]},"M":{"a":1624,"c":[["M",924,0],["L",1281,955],["L",1281,0],["L",1527,0],["L",1527,1301],["L",1159,1301],["L",813,340],["L",459,1301],["L",99,1301],["L",99,0],["L",345,0],["L",345,955],["L",700,0],["Z"]]},"a":{"a":1075,"c":[["M",976,640],["Q",976,755,920,843],["Q",864,930,765,978],["Q",666,1027,534,1027],["Q",408,1027,312,983],["Q",215,939,158,861],["Q",100,782,93,678],["L",345,678],["Q",364,845,536,845],["Q",626,845,678,796],["Q",730,747,730,669],["L",730,0],["L",976,0],["Z"],["M",790,388],["L",730,399],["Q",730,295,664,230],["Q",598,165,493,165],["Q",415,165,367,202],["Q",320,238,320,298],["Q",320,410,463,419],["L",733,436],["L",730,650],["Q",730,626,718,615],["Q",706,604,677,603],["L",424,584],["Q",253,572,162,495],["Q",72,418,72,281],["Q",72,192,115,123],["Q",159,55,235,15],["Q",311,-24,409,-24],["Q",525,-24,610,22],["Q",696,68,743,160],["Q",790,251,790,388],["Z"]]},"e":{"a":1137,"c":[["M",72,495],["Q",72,333,135,217],["Q",197,100,313,37],["Q",429,-26,588,-26],["Q",787,-26,906,65],["Q",1025,156,1054,320],["L",805,320],["Q",789,250,733,210],["Q",678,170,586,170],["Q",454,170,385,256],["Q",317,341,317,508],["Q",317,668,380,751],["Q",444,833,567,833],["Q",666,833,730,771],["Q",795,708,804,603],["L",305,603],["L",305,434],["L",1067,434],["L",1067,497],["Q",1067,658,1004,778],["Q",941,897,830,963],["Q",718,1030,575,1030],["Q",424,1030,311,963],["Q",198,897,135,777],["Q",72,656,72,495],["Z"]]},"i":{"a":438,"c":[["M",89,1370],["L",89,1120],["L",352,1120],["L",352,1370],["Z"],["M",97,1000],["L",97,0],["L",343,0],["L",343,1000],["Z"]]},"k":{"a":1054,"c":[["M",99,1400],["L",99,0],["L",345,0],["L",345,1400],["Z"],["M",740,1000],["L",234,402],["L",323,231],["L",452,387],["L",759,0],["L",1050,0],["L",632,526],["L",1044,1000],["Z"]]},"l":{"a":438,"c":[["M",97,1400],["L",97,0],["L",343,0],["L",343,1400],["Z"]]},"s":{"a":1048,"c":[["M",609,393],["Q",676,385,706,354],["Q",737,323,737,272],["Q",737,219,686,187],["Q",635,156,551,156],["Q",350,156,324,308],["L",72,308],["Q",91,157,218,67],["Q",345,-23,554,-23],["Q",681,-23,776,15],["Q",870,53,923,121],["Q",976,190,976,281],["Q",976,425,898,502],["Q",821,579,667,595],["L",484,614],["Q",414,622,381,648],["Q",347,673,347,725],["Q",347,779,395,812],["Q",443,844,524,844],["Q",615,844,664,808],["Q",714,772,727,695],["L",966,695],["Q",949,849,831,937],["Q",714,1026,523,1026],["Q",327,1026,214,941],["Q",101,857,101,711],["Q",101,578,182,503],["Q",262,429,427,412],["Z"]]},"t":{"a":657,"c":[["M",40,1000],["L",40,800],["L",617,800],["L",617,1000],["Z"],["M",617,210],["L",530,210],["Q",486,210,460,236],["Q",435,261,435,331],["L",435,1256],["L",190,1256],["L",190,297],["Q",190,196,230,130],["Q",270,64,339,32],["Q",408,0,497,0],["L",617,0],["Z"]]}}};
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
const lin=(a,b,x)=>clamp((x-a)/(b-a),0,1);
const ease=t=>t*t*(3-2*t);
const expoOut=t=>t>=1?1:1-Math.pow(2,-10*t);
const sineIO=t=>-(Math.cos(Math.PI*t)-1)/2;
const quintIO=t=>t<.5?16*t*t*t*t*t:1-Math.pow(-2*t+2,5)/2;
const mix=(a,b,t)=>a+(b-a)*t;
const hash=(a,b)=>{const s=Math.sin(a*127.1+b*311.7)*43758.5453;return s-Math.floor(s);};

if(!window.THREE||!GLYPHS){document.body.classList.add("no-gl");return;}
THREE.ColorManagement.legacyMode=false;
try{await Promise.race([Promise.all([document.fonts.load('600 100px "Overused Grotesk"'),document.fonts.load('400 100px "Overused Grotesk"')]),new Promise(r=>setTimeout(r,2000))]);}catch(e){}

const canvas=document.getElementById("gl");
let renderer;
const mobile=matchMedia("(max-width:820px)").matches;
/* quality starts high everywhere (MSAA, pixel ratio up to 2) and steps down only while the frame rate stays under 50 */
try{renderer=new THREE.WebGLRenderer({canvas,antialias:true,powerPreference:"high-performance"});}catch(e){document.body.classList.add("no-gl");return;}
let PR=Math.min(window.devicePixelRatio||1,mobile?1.5:2); const PRMIN=Math.min(PR,mobile?1.25:((window.devicePixelRatio||1)>=2?1.5:1));
renderer.setPixelRatio(PR);
renderer.outputEncoding=THREE.sRGBEncoding;

const scene=new THREE.Scene();
const camera=new THREE.PerspectiveCamera(36,1,.05,220);
const C=s=>new THREE.Color(s);
const GROUND=C("#e8e9ec"), INK=C("#141416"), GREY=C("#a3a5ab");
const ACC=C("#FF0D1F");   /* the brand accent: a pinch of it moves through the data */

const bgCol=GROUND.clone(); scene.background=bgCol;
scene.fog=new THREE.Fog(GROUND.clone(),90,180);
scene.add(new THREE.HemisphereLight(0xffffff,0x55575d,.85));
const key=new THREE.DirectionalLight(0xffffff,.7); key.position.set(-4,7,9); scene.add(key);
const fill=new THREE.DirectionalLight(0xffffff,.25); fill.position.set(6,-2,4); scene.add(fill);


/* ---------- mark proportions (brand file) ---------- */
const h=4, bw=.115*h, hw=.794*h, mw=1.072*h, step=.273*h, dz=bw*.9;
const crossY=h/2-(.426*h+bw/2), crossTop=crossY+bw/2, winY=(crossTop+h/2)/2;
const DOUBLE=step/hw;

/* ---------- words extruded from the font outlines, cut in three bands ---------- */
const geoCache={};
function glyphGeometry(ch,k,depth,set){
  set=set||"g"; const key=set+ch+k.toFixed(6)+depth.toFixed(5); if(geoCache[key])return geoCache[key];
  const path=new THREE.ShapePath();
  for(const c of GLYPHS[set][ch].c){
    if(c[0]==="M")path.moveTo(c[1]*k,c[2]*k);
    else if(c[0]==="L")path.lineTo(c[1]*k,c[2]*k);
    else if(c[0]==="Q")path.quadraticCurveTo(c[1]*k,c[2]*k,c[3]*k,c[4]*k);
    else if(c[0]==="C")path.bezierCurveTo(c[1]*k,c[2]*k,c[3]*k,c[4]*k,c[5]*k,c[6]*k);
  }
  const g=new THREE.ExtrudeGeometry(path.toShapes(true),{depth,bevelEnabled:false,curveSegments:36});
  g.translate(0,0,-depth/2); g.computeBoundingBox(); return (geoCache[key]=g);
}
const bandMat=(y0,y1,id,slot)=>{
  const m=new THREE.MeshStandardMaterial({color:INK.clone(),roughness:.86});
  m.onBeforeCompile=s=>{
    s.uniforms.uSlot=slot;
    s.vertexShader=s.vertexShader.replace("#include <common>","#include <common>\nvarying float vLY; varying float vWY;").replace("#include <begin_vertex>","#include <begin_vertex>\nvLY=position.y; vWY=(modelMatrix*vec4(transformed,1.)).y;");
    s.fragmentShader=s.fragmentShader.replace("#include <common>","#include <common>\nvarying float vLY; varying float vWY; uniform vec2 uSlot;").replace("void main() {",`void main() {\nif(vLY<${y0.toFixed(5)}||vLY>${y1.toFixed(5)}||abs(vWY-uSlot.x)>uSlot.y)discard;`);
  };
  m.customProgramCacheKey=()=>"band"+id; return m;
};
function makeWord(text,cap,id,set,trackK,parent){
  set=set||"g"; const G=GLYPHS[set];
  const k=cap/GLYPHS.cap, track=GLYPHS.upm*(trackK==null?.04:trackK)*k, depth=cap*(set==="g"?.012:.06);
  const bands=[[-9,cap/3],[cap/3,cap*2/3],[cap*2/3,9]];
  const slot={value:new THREE.Vector2(0,cap*.75)};
  const mats=bands.map((b,i)=>bandMat(b[0],b[1],id+"-"+i,slot));
  const root=new THREE.Group(), flat=new THREE.Group(), lg=new THREE.Group();
  (parent||scene).add(root); root.add(flat); flat.add(lg); lg.position.y=-cap/2;
  const letters=[]; let x=0, minX=0, maxX=0;
  [...text].forEach((ch,L)=>{
    const geo=glyphGeometry(ch,k,depth,set);
    if(L===0)minX=geo.boundingBox.min.x;
    maxX=x+geo.boundingBox.max.x;
    const g=new THREE.Group(); g.position.x=x; lg.add(g);
    const copy=new THREE.Group(); g.add(copy);
    const pieces=bands.map((b,bi)=>{const a=new THREE.Mesh(geo,mats[bi]),c=new THREE.Mesh(geo,mats[bi]);g.add(a);copy.add(c);return {a,c,bi};});
    letters.push({g,copy,pieces,L});
    x+=G[ch].a*k+track;
  });
  const inkW=maxX-minX; lg.position.x=-(minX+inkW/2);
  const hg=glyphGeometry(G.H?"H":"M",k,depth,set).boundingBox;
  return {root,flat,letters,mats,slot,cap,depth,inkW,offW:(hg.max.x-hg.min.x)*DOUBLE,n:text.length};
}
/* the only effect: the horizontal overlap. dx 1 = the identity's 34% of the H. The copy sits just behind. */
function animateWord(Wd,dx,o){
  Wd.letters.forEach(l=>l.copy.position.set(dx*Wd.offW,0,-Wd.depth*.985));
  Wd.mats.forEach(m=>{m.transparent=o<.999;m.opacity=o;});
}
const capW=h*.24;
const W1=makeWord("HANGOVER",capW,"a"), DEPTHW=W1.depth;
const wordRoot=W1.root, flatG=W1.flat, inkW=W1.inkW;

/* ---------- the two H: each one a single solid (outline extruded), no overlapping boxes, no internal faces ---------- */
const matInk=new THREE.MeshStandardMaterial({color:INK.clone(),roughness:.86});
const mark=new THREE.Group(); scene.add(mark);
function makeH(parent,mat){const g=new THREE.Group();parent.add(g);const M=new THREE.Mesh(new THREE.BufferGeometry(),mat);g.add(M);return {g,M};}
const HA=makeH(mark,matInk), HB=makeH(mark,matInk);
/* outline of stems + crossbar as one polygon (counter-clockwise), centred on the H: stems may still be shorter than the bar */
let hKey="", hGeo=null;
const hBevel=(s,cb,d)=>{const m=Math.min(s,cb,d);return m>.1?m*.035:0;};
function hGeometry(W,Ht,s,cb,cy,d){
  const k=[W,Ht,s,cb,cy,d].map(v=>v.toFixed(5)).join(",");
  if(k===hKey)return hGeo;
  const x0=-W/2, x1=W/2, yb0=-Ht/2, yb1=Ht/2, c0=cy-cb/2, c1=cy+cb/2, e=1e-4;
  const B=c0-yb0>e&&s>e, T=yb1-c1>e&&s>e, P=[];
  if(B)P.push([x0,yb0],[x0+s,yb0],[x0+s,c0],[x1-s,c0],[x1-s,yb0],[x1,yb0]); else P.push([x0,c0],[x1,c0]);
  if(T)P.push([x1,yb1],[x1-s,yb1],[x1-s,c1],[x0+s,c1],[x0+s,yb1],[x0,yb1]); else P.push([x1,c1],[x0,c1]);
  const path=new THREE.ShapePath(); path.moveTo(P[0][0],P[0][1]); for(let i=1;i<P.length;i++)path.lineTo(P[i][0],P[i][1]); path.lineTo(P[0][0],P[0][1]);
  const b=hBevel(s,cb,d);
  const g=new THREE.ExtrudeGeometry(path.toShapes(true),b>0?{depth:d-2*b,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelOffset:-b,bevelSegments:1,steps:1,curveSegments:1}:{depth:d,bevelEnabled:false,steps:1,curveSegments:1});
  g.translate(0,0,b>0?-(d-2*b)/2:-d/2);
  if(hGeo)hGeo.dispose();
  hKey=k; hGeo=g; return g;
}
function setH(H,x0,yc,z,W,Ht,s,cb,cy,d){
  H.g.position.set(0,0,z);
  H.M.geometry=hGeometry(W,Ht,s,cb,cy,d);
  H.M.position.set(x0+W/2,yc,0);
}

/* contact shadow */
const sc=document.createElement("canvas"); sc.width=sc.height=512; const sx=sc.getContext("2d");
const g0=sx.createRadialGradient(256,256,0,256,256,256); g0.addColorStop(0,"rgba(20,20,22,.26)"); g0.addColorStop(1,"rgba(20,20,22,0)"); sx.fillStyle=g0; sx.fillRect(0,0,512,512);
const shadow=new THREE.Mesh(new THREE.PlaneGeometry(mw*1.9,dz*7),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(sc),transparent:true,depthWrite:false,fog:false,dithering:true}));
shadow.rotation.x=-Math.PI/2; shadow.position.y=-h/2-.85; mark.add(shadow);

/* ---------- the world beyond the HH: the journey sits ZOFF further back, past the second H ---------- */
const ZOFF=-2, Z_END=-50, Z_START=-.6, DL_END=-46;   /* DL_END: where the line of the floor ends, in front of the camera at rest */
const world=new THREE.Group(); world.position.z=ZOFF; scene.add(world);
const dlineMat=new THREE.LineBasicMaterial({color:INK.clone(),transparent:true,opacity:0});
const dline=new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0,crossY,Z_START-ZOFF),new THREE.Vector3(0,crossY,DL_END)]),dlineMat); dline.visible=false; world.add(dline);   /* replaced by the trail drawn on the page */ const DLA=dline.geometry.getAttribute("position"); let DLZ=0;

/* ---------- inside: the work along the line ---------- */
const WORDS=[["Analisi","Leggiamo dove si trova il business."],["Strategia","Campagne, contenuti, sito o misurazione."],["Risultati","Lead o vendite online, misurati."],["","Il nostro metodo, non uno slogan pubblicitario."]];
function wordPlane(w,sub,right){
  const S=2,cw2=1600*S,ch2=420*S,c=document.createElement("canvas");c.width=cw2;c.height=ch2;
  const x=c.getContext("2d");x.fillStyle="#141416";x.textAlign=right?"right":"left";const ax=right?cw2-8*S:0;
  x.font=`600 ${230*S}px "Overused Grotesk"`;x.fillText(w,ax,260*S);
  x.font=`400 ${(mobile?62:46)*S}px "Overused Grotesk"`;x.fillStyle="#55575d";x.fillText(sub,right?cw2-14*S:8*S,360*S);
  const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=8;
  return new THREE.Mesh(new THREE.PlaneGeometry(4.8,4.8*ch2/cw2),new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false}));
}
const EYE=winY;   /* one eye height from the entry into the H to the arrival: no pitch, no drift of the words */
const KX=Math.min(1,Math.max(.62,(innerWidth/innerHeight)/1.6));   /* narrower windows: the words move towards the centre so they are never cut */
const words=WORDS.map((w,i)=>{const side=i%2?1:-1,s=mobile?.55:1,m=wordPlane(w[0],w[1],side<0);
  m.position.set(side*(mobile?1.15:(.7+2.4*s)*KX),mobile?winY-.1:winY-.2,-9-i*9);m.scale.setScalar(s);world.add(m);return m;});
{const lw=words[words.length-1];lw.position.x=mobile?.45:(KX<.95?2.0*KX-(1-KX)*2.5:2.3);}   /* phones: the closing line a little more to the centre */
/* "Make it last.": solid letters from the font, set where the title of the last plane would be */
const MW=makeWord("Make it last.",1,"m","g6",0,world);
{const m=words[words.length-1], s=m.scale.x, capW2=.48*s, left=m.position.x-2.4*s+.02;
  MW.root.scale.setScalar(capW2); MW.root.position.set(left+MW.inkW*capW2/2,m.position.y+.105*s,m.position.z+.01);}

/* ---------- data drawn in ink ---------- */
const seg=[], dots=[], segT=[], segS=[];
/* lines with a travelling signal: a short stretch in the accent colour runs along each figure or chain, each at its own phase */
const LINE_VS=`attribute float aT; attribute float aS; varying float vT; varying float vS; void main(){vT=aT;vS=aS;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
const LINE_FS=`uniform float uTime,uAlpha,uSpeed; uniform vec3 uInk,uAcc; varying float vT; varying float vS;
void main(){float h=fract(uTime*uSpeed+vS); float d=vT-h; float g=exp(-d*d*700.);
  vec3 c=mix(uInk,uAcc,g); float a=uAlpha*(1.+g*2.2); if(a<.004)discard; gl_FragColor=linearToOutputTexel(vec4(c,min(1.,a)));}`;
const lineMat=sp=>new THREE.ShaderMaterial({vertexShader:LINE_VS,fragmentShader:LINE_FS,transparent:true,depthWrite:false,
  uniforms:{uTime:{value:0},uAlpha:{value:0},uSpeed:{value:sp},uInk:{value:INK},uAcc:{value:ACC}}});
let seed=11; const rnd=()=>{seed=(seed*16807)%2147483647;return (seed-1)/2147483646;};
function figure(kind,w,hh,tr){
  const P=[]; const L=(a,b)=>{P.push(a,b);};
  const curve=(f,x0,x1,n)=>{let prev=null;for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,y=f(x);if(y==null||!isFinite(y)||y<-.02||y>1.02){prev=null;continue;}const pt=[x*w,y*hh];if(prev)L(prev,pt);prev=pt;}};
  const axes=()=>{L([0,0],[w,0]);L([0,0],[0,hh]);};
  if(kind==="hyper"){axes();curve(x=>.08/(x+.02),0,1,60);}
  if(kind==="parab"){L([0,0],[w,0]);L([w/2,0],[w/2,hh]);curve(x=>Math.pow((x-.5)*2,2),0,1,60);}
  if(kind==="bell"){axes();curve(x=>Math.exp(-Math.pow((x-.5)*4.2,2)),0,1,60);curve(x=>Math.exp(-Math.pow((x-.62)*6,2))*.62,0,1,60);}
  if(kind==="growth"){axes();curve(x=>(Math.exp(x*2.6)-1)/(Math.exp(2.6)-1),0,1,50);}
  if(kind==="log"){axes();curve(x=>Math.log(1+x*9)/Math.log(10),0,1,50);}
  if(kind==="scatter"){axes();for(let i=0;i<22;i++){const x=rnd(),y=clamp(.12+.7*x+(rnd()-.5)*.3,.02,.98);dots.push([[x*w,y*hh],tr]);}L([0,hh*.12],[w,hh*.82]);}
  const fs=rnd(); P.forEach((p,i)=>{seg.push([p,tr]);segT.push(i/Math.max(1,P.length-1));segS.push(fs);});
}
const KINDS=["hyper","parab","bell","growth","scatter","log","parab","bell","hyper","growth","scatter","log"];
for(let i=0;i<12;i++){
  const side=i%2?1:-1, z=-5-i*3.6-rnd()*1.5, up=rnd()<.5;
  const x=side*(3.2+rnd()*4.5), y=up?crossY+2.8+rnd()*2.4:crossY-1.6-rnd()*2.2;
  const w=1.4+rnd()*1.8, hh=.8+rnd()*1.2;
  figure(KINDS[i],w,hh,{x:x-(side<0?w:0),y,z,ry:-side*(.15+rnd()*.35)});
}
const toW=(p,tr)=>{const c=Math.cos(tr.ry),s=Math.sin(tr.ry);return new THREE.Vector3(tr.x+p[0]*c,tr.y+p[1],tr.z-p[0]*s);};
const dlg=new THREE.BufferGeometry().setFromPoints(seg.map(([p,tr])=>toW(p,tr)));
dlg.setAttribute("aT",new THREE.Float32BufferAttribute(segT,1)); dlg.setAttribute("aS",new THREE.Float32BufferAttribute(segS,1));
const dataLines=new THREE.LineSegments(dlg,lineMat(.09));
world.add(dataLines);

/* ---------- points drifting in the space (data dots of the figures + free points) ---------- */
const PTS_VS=`
attribute float aSize; attribute vec3 aDrift; attribute float aAcc;
uniform float uTime,uScale,uAlpha;
varying float vA; varying float vAcc;
void main(){
  vec3 p=position+vec3(sin(uTime*aDrift.x+aDrift.z),cos(uTime*aDrift.y+aDrift.z*1.3),sin(uTime*aDrift.y*.7+aDrift.z*.6))*aDrift.z*.12;
  vec4 mv=modelViewMatrix*vec4(p,1.);
  gl_Position=projectionMatrix*mv;
  vAcc=aAcc*(.55+.45*sin(uTime*1.6+aDrift.z*7.));
  float sz=aSize*(1.+aAcc*.5*vAcc)*uScale/-mv.z; gl_PointSize=clamp(sz,2.5,16.);
  vA=uAlpha*smoothstep(46.,14.,-mv.z)*smoothstep(1.5,4.,-mv.z)*clamp(sz/2.5,0.,1.);
}`;
const PTS_FS=`
uniform vec3 uInk; uniform vec3 uAcc; varying float vA; varying float vAcc;
void main(){float d=length(gl_PointCoord-.5);float a=(1.-smoothstep(.36,.5,d))*vA*(1.+vAcc*.6);if(a<.01)discard;gl_FragColor=linearToOutputTexel(vec4(mix(uInk,uAcc,clamp(vAcc*1.3,0.,1.)),min(1.,a)));}`;
const NFREE=mobile?45:90, NP=dots.length+NFREE;
const pp=new Float32Array(NP*3), ps=new Float32Array(NP), pd=new Float32Array(NP*3);
dots.forEach(([p,tr],i)=>{const v=toW(p,tr);pp.set([v.x,v.y,v.z],i*3);ps[i]=.06;pd.set([0,0,0],i*3);});
for(let i=dots.length;i<NP;i++){
  const z=-2-rnd()*(-Z_END-10), a=rnd()*Math.PI*2, r=1.6+Math.pow(rnd(),.7)*11;
  pp.set([Math.cos(a)*r,crossY+Math.sin(a)*r*.7,z],i*3);
  ps[i]=.025+Math.pow(rnd(),3)*.07;
  pd.set([.15+rnd()*.35,.12+rnd()*.3,.6+rnd()*2.2],i*3);
}
const pg=new THREE.BufferGeometry();
pg.setAttribute("position",new THREE.BufferAttribute(pp,3)); pg.setAttribute("aSize",new THREE.BufferAttribute(ps,1)); pg.setAttribute("aDrift",new THREE.BufferAttribute(pd,3));
{const pa=new Float32Array(NP); for(let i=dots.length;i<NP;i++)pa[i]=hash(i,21.7)<.13?1:0; pg.setAttribute("aAcc",new THREE.BufferAttribute(pa,1));}
const points=new THREE.Points(pg,new THREE.ShaderMaterial({vertexShader:PTS_VS,fragmentShader:PTS_FS,transparent:true,depthWrite:false,
  uniforms:{uTime:{value:0},uScale:{value:800},uAlpha:{value:0},uInk:{value:INK},uAcc:{value:ACC}}}));
points.frustumCulled=false; world.add(points);

/* ---------- the universe we move in: small named chains of the work ---------- */
const CHAINS=[["impression","click","lead","vendita"],["evento","dataLayer","GTM","GA4"],["Meta Pixel","Conversions API","deduplica"],
  ["dati","modello AI","previsione"],["audience","creatività","CTR","ROAS"],["consenso","Consent Mode v2","misurazione"],["CPL","CPA","LTV"]];
const chainG=new THREE.Group(); world.add(chainG);
const nodeMat=[], chainSeg=[], nodePos=[], chainT=[], chainS=[];
function labelSprite(txt){
  const S=3, c=document.createElement("canvas"), x=c.getContext("2d"), f=`400 ${30*S}px "Overused Grotesk"`;
  x.font=f; const w=Math.ceil(x.measureText(txt).width)+8*S; c.width=w; c.height=44*S;
  x.font=f; x.fillStyle="#5f6167"; x.textBaseline="middle"; x.fillText(txt,4*S,22*S);
  const t=new THREE.CanvasTexture(c); t.encoding=THREE.sRGBEncoding; t.anisotropy=4;
  const m=new THREE.SpriteMaterial({map:t,transparent:true,depthWrite:false,opacity:0}); nodeMat.push(m);
  const sp=new THREE.Sprite(m); const hgt=.22; sp.scale.set(hgt*w/c.height,hgt,1); sp.center.set(-.08,.5); return sp;
}
CHAINS.forEach((ch,ci)=>{
  const side=ci%2?1:-1, z=-6-ci*6.6, bx=side*(2.6+rnd()*2.2), by=crossY+(rnd()<.5?1.8+rnd()*1.4:-1.2-rnd()*1.3);
  let prev=null;
  ch.forEach((t,ni)=>{
    const v=new THREE.Vector3(bx+side*ni*.75+(rnd()-.5)*.3, by+(rnd()-.5)*.9, z-ni*.9);
    const sp=labelSprite(t); sp.position.copy(v); chainG.add(sp);
    nodePos.push(v.x,v.y,v.z);
    if(prev){chainSeg.push(prev,v);chainT.push((ni-1)/Math.max(1,ch.length-1),ni/Math.max(1,ch.length-1));chainS.push(ci*.37,ci*.37);} prev=v;
  });
});
const clg=new THREE.BufferGeometry().setFromPoints(chainSeg);
clg.setAttribute("aT",new THREE.Float32BufferAttribute(chainT,1)); clg.setAttribute("aS",new THREE.Float32BufferAttribute(chainS,1));
const chainLines=new THREE.LineSegments(clg,lineMat(.16));
chainG.add(chainLines);
const ng=new THREE.BufferGeometry(); ng.setAttribute("position",new THREE.Float32BufferAttribute(nodePos,3));
ng.setAttribute("aSize",new THREE.Float32BufferAttribute(nodePos.map(()=>0).filter((_,i)=>i%3===0).map(()=>.07),1));
ng.setAttribute("aDrift",new THREE.Float32BufferAttribute(new Array(nodePos.length).fill(0),3));
const nodes=new THREE.Points(ng,new THREE.ShaderMaterial({vertexShader:PTS_VS,fragmentShader:PTS_FS,transparent:true,depthWrite:false,
  uniforms:{uTime:{value:0},uScale:points.material.uniforms.uScale,uAlpha:{value:0},uInk:{value:INK}}}));
nodes.frustumCulled=false; chainG.add(nodes);

/* ---------- the constellation of the case studies, after "Make it last." ---------- */
const CASES=[["DiLovers", "Arredamento", "8,06", "ROAS Google"], ["New Martina", "Vendita al dettaglio", "9,9", "ROAS Google"], ["De Luca", "Decorazioni stagionali B2B", "5.941", "Contatti generati"], ["Fame", "Food service B2B", "4.423", "Contatti generati"], ["Ottica Bartiromo", "Ottica", "", "Identità visiva"], ["Di Lorenzo", "Arredamento", "6,1", "ROAS Google"], ["Mazera Mykonos", "Boutique hotel", "", "Identità visiva"], ["Homa", "Art club e social bar", "", "Identità visiva"]];
const caseG=new THREE.Group(); caseG.position.set(0,crossY+.25,Z_END); world.add(caseG);
const caseMat=[], casePos=[], caseSeg=[], caseSp=[];
function caseSprite(tag,sector,left){
  const S=3, c=document.createElement("canvas"), x=c.getContext("2d"), f1=`600 ${40*S}px "Overused Grotesk"`, f2=`400 ${28*S}px "Overused Grotesk"`;
  x.font=f1; const w1=x.measureText(tag).width; x.font=f2; const w2=x.measureText(sector).width;
  c.width=Math.ceil(Math.max(w1,w2))+10*S; c.height=96*S;
  const X=left?c.width-4*S:4*S; x.textAlign=left?"right":"left";
  x.font=f1; x.fillStyle="#141416"; x.textBaseline="alphabetic"; x.fillText(tag,X,42*S);
  x.font=f2; x.fillStyle="#5f6167"; x.textAlign=left?"right":"left"; x.fillText(sector,X,82*S);
  const t=new THREE.CanvasTexture(c); t.encoding=THREE.sRGBEncoding; t.anisotropy=4;
  const m=new THREE.SpriteMaterial({map:t,transparent:true,depthWrite:false,opacity:0}); caseMat.push(m);
  const sp=new THREE.Sprite(m); const hgt=.42; sp.scale.set(hgt*c.width/c.height,hgt,1); sp.center.set(left?1.06:-.06,.62); return sp;
}
const RC=mobile?1.1:2.3;
CASES.forEach((cs,i)=>{
  const a=-Math.PI/2+i*(Math.PI*2/Math.max(1,CASES.length))+Math.PI/CASES.length, r=RC;
  const v=mobile?new THREE.Vector3(i%2?.2:-.95,((CASES.length-1)/2-i)*.88,(i%2?-.25:.25))   /* phone: a calm zigzag top to bottom */
    :new THREE.Vector3(Math.cos(a)*r*1.45,Math.sin(a)*r*.86,Math.sin(a+.6)*.9);
  casePos.push(v.x,v.y,v.z);
  if(i>0)caseSeg.push(new THREE.Vector3(casePos[(i-1)*3],casePos[(i-1)*3+1],casePos[(i-1)*3+2]),v.clone());
});
if(CASES.length>2&&!mobile)caseSeg.push(new THREE.Vector3(casePos[0],casePos[1],casePos[2]),new THREE.Vector3(casePos[casePos.length-3],casePos[casePos.length-2],casePos[casePos.length-1]));
const caseLines=new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(caseSeg),new THREE.LineBasicMaterial({color:INK.clone(),transparent:true,opacity:0,depthWrite:false}));
caseG.add(caseLines);
const cg=new THREE.BufferGeometry(); cg.setAttribute("position",new THREE.Float32BufferAttribute(casePos,3));
cg.setAttribute("aSize",new THREE.Float32BufferAttribute(casePos.filter((_,i)=>i%3===0).map(()=>.14),1));
cg.setAttribute("aDrift",new THREE.Float32BufferAttribute(new Array(casePos.length).fill(0),3));
const caseNodes=new THREE.Points(cg,new THREE.ShaderMaterial({vertexShader:PTS_VS,fragmentShader:PTS_FS,transparent:true,depthWrite:false,
  uniforms:{uTime:{value:0},uScale:points.material.uniforms.uScale,uAlpha:{value:0},uInk:{value:INK}}}));
caseNodes.frustumCulled=false; caseG.add(caseNodes);
/* volume: each case carries a small cloud of satellites, and a sparse dust fills the space around them, so the constellation reads in depth */
const satPos=[], satSize=[], satDrift=[], satSeg=[], satRel=[], satSegI=[], dustRel=[];
for(let i=0;i<CASES.length;i++){
  const cx=casePos[i*3], cy=casePos[i*3+1], cz=casePos[i*3+2], n=mobile?4:6;
  for(let k=0;k<n;k++){
    const u=hash(i*31+k,1.3)*2-1, ph=hash(i*31+k,2.9)*Math.PI*2, rr=(mobile?.18:.24)+Math.pow(hash(i*31+k,5.1),.8)*(mobile?.28:.45), q=Math.sqrt(1-u*u);
    const x=cx+Math.cos(ph)*q*rr*1.3, y=cy+u*rr*.8, z=cz+Math.sin(ph)*q*rr*1.6;
    satPos.push(x,y,z); satSize.push(.035+.04*hash(i*31+k,8.3)); satDrift.push(.2+.3*hash(k,i),.2+.3*hash(i,k),.4+hash(k,i*3)*.8);
    satRel.push(i,x-cx,y-cy,z-cz);
    if(k<2){satSeg.push(new THREE.Vector3(cx,cy,cz),new THREE.Vector3(x,y,z));satSegI.push(i,satRel.length/4-1);}
  }
}
const DUST=mobile?24:60;
for(let k=0;k<DUST;k++){
  dustRel.push(hash(k,11.1)-.5,hash(k,12.7)-.5,hash(k,13.9)-.5);
  satPos.push((hash(k,11.1)-.5)*RC*(mobile?4:3.6),(hash(k,12.7)-.5)*RC*(mobile?5:2.2),(hash(k,13.9)-.5)*10-1);
  satSize.push(.018+.03*hash(k,14.3)); satDrift.push(.15,.18,.6+hash(k,15.1));
}
const sg=new THREE.BufferGeometry(); sg.setAttribute("position",new THREE.Float32BufferAttribute(satPos,3));
sg.setAttribute("aSize",new THREE.Float32BufferAttribute(satSize,1)); sg.setAttribute("aDrift",new THREE.Float32BufferAttribute(satDrift,3));
const satNodes=new THREE.Points(sg,new THREE.ShaderMaterial({vertexShader:PTS_VS,fragmentShader:PTS_FS,transparent:true,depthWrite:false,
  uniforms:{uTime:{value:0},uScale:points.material.uniforms.uScale,uAlpha:{value:0},uInk:{value:INK}}}));
satNodes.frustumCulled=false; caseG.add(satNodes);
const satLines=new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(satSeg),new THREE.LineBasicMaterial({color:INK.clone(),transparent:true,opacity:0,depthWrite:false}));
caseG.add(satLines);
const cRot={x:0,y:0};
caseG.visible=false;
/* ---------- the cases as real cards in the space ----------
   Each case is a plane carrying a pixel copy of its DOM card (drawn from the card's own layout, fonts and rules).
   In the constellation the cards float small, tilted and at different depths; scrolling, each one flies on an arc
   towards the camera and lands flat on the exact rectangle of its DOM card, then the DOM card takes over. */
const caseN=CASES.length, ringPos=casePos.slice(), segPairs=[];
for(let i=1;i<caseN;i++)segPairs.push(i-1,i);
if(caseN>2&&!mobile)segPairs.push(0,caseN-1);
caseLines.geometry.setAttribute("position",new THREE.Float32BufferAttribute(new Float32Array(segPairs.length*3),3));
const cardGeo=new THREE.PlaneGeometry(1,1);
const CARDS=CASES.map(()=>{const m=new THREE.Mesh(cardGeo,new THREE.MeshBasicMaterial({transparent:true,opacity:0,fog:true,depthWrite:true,toneMapped:false}));
  m.visible=false; m.renderOrder=-1; caseG.add(m);   /* the cards are the farthest thing: drawn first, the words pass in front */
  return {m,tex:null,A:V3(),G:V3(),C:V3(),r0:V3(),s0:.55,w:1,h:1,rank:0,side:1};});
function V3(){return new THREE.Vector3();}
let cardsReady=false;
/* draw a DOM card into a canvas: background, rules, the accent square of the label chip, and every word at its own position */
function rasterCard(door){
  const R=door.getBoundingClientRect(), S=Math.max(2,Math.min(3,window.devicePixelRatio||1)), c=document.createElement("canvas");
  c.width=Math.max(2,Math.round(R.width*S)); c.height=Math.max(2,Math.round(R.height*S));
  const x=c.getContext("2d"); x.scale(S,S);
  const dcs=getComputedStyle(door);
  x.fillStyle="#f2f3f5"; x.fillRect(0,0,R.width,R.height);
  x.fillStyle=dcs.borderTopColor; const bw=parseFloat(dcs.borderTopWidth)||1;
  x.fillRect(0,0,R.width,bw); x.fillRect(0,R.height-bw,R.width,bw); x.fillRect(0,0,bw,R.height); x.fillRect(R.width-bw,0,bw,R.height);
  const tw=document.createTreeWalker(door,NodeFilter.SHOW_ELEMENT);
  for(let el=tw.nextNode();el;el=tw.nextNode()){
    const cs=getComputedStyle(el); if(cs.display==="none")continue;
    const r=el.getBoundingClientRect(); if(!r.width||!r.height)continue;
    const L=r.left-R.left, T=r.top-R.top;
    const bg=cs.backgroundColor; if(bg&&bg!=="transparent"&&!/,\s*0\)$/.test(bg)){x.fillStyle=bg;x.fillRect(L,T,r.width,r.height);}
    const bt=parseFloat(cs.borderTopWidth); if(bt>0&&cs.borderTopStyle!=="none"){x.fillStyle=cs.borderTopColor;x.fillRect(L,T,r.width,bt);}
    const bf=getComputedStyle(el,"::before");
    if(bf.content&&bf.content!=="none"&&parseFloat(bf.width)>0&&bf.backgroundColor&&!/,\s*0\)$/.test(bf.backgroundColor)&&el.classList.contains("chip-k")){
      const w=parseFloat(bf.width), h=parseFloat(bf.height)||w; x.fillStyle=bf.backgroundColor; x.fillRect(L+parseFloat(cs.paddingLeft),T+(r.height-h)/2,w,h);
    }
  }
  const tt=document.createTreeWalker(door,NodeFilter.SHOW_TEXT), rg=document.createRange();
  for(let n=tt.nextNode();n;n=tt.nextNode()){
    const el=n.parentElement, cs=getComputedStyle(el); if(!n.data.trim())continue;
    x.font=`${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`; x.fillStyle=cs.color; x.textBaseline="middle";
    try{x.letterSpacing=cs.letterSpacing==="normal"?"0px":cs.letterSpacing;}catch(e){}
    const re=/\S+/g; let mt;
    while((mt=re.exec(n.data))){
      rg.setStart(n,mt.index); rg.setEnd(n,mt.index+mt[0].length);
      const rr=rg.getClientRects()[0]; if(!rr||!rr.width)continue;
      x.fillText(mt[0],rr.left-R.left,rr.top-R.top+rr.height/2);
    }
  }
  const t=new THREE.CanvasTexture(c); t.encoding=THREE.sRGBEncoding; t.anisotropy=renderer.capabilities.getMaxAnisotropy?Math.min(8,renderer.capabilities.getMaxAnisotropy()):4;
  return t;
}
function layoutCases(){
  const pinned=document.body.classList.contains("j-pin")&&doors.length===caseN;
  let spanX=RC*(mobile?4:3.6), spanY=RC*(mobile?5:2.2);
  cardsReady=false;
  if(pinned){
    const sec=casesEl.getBoundingClientRect(), t=Math.tan(THREE.MathUtils.degToRad(18));
    const Dc=Math.max(mobile?7.5:8.5,RC*(mobile?2.3:2.05)/(t*camera.aspect)), Dend=mobile?12.5:Dc*1.15, wpp=2*Dend*t/innerHeight;
    const tr=doors.map(d=>d.style.transform); doors.forEach(d=>d.style.transform="none");
    const R=doors.map(d=>d.getBoundingClientRect());
    const cols=new Set(R.map(r=>Math.round(r.left))).size||1;
    let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9, gcx=0, gcy=0;
    R.forEach((r,i)=>{
      const k=CARDS[i]; k.w=r.width*wpp; k.h=r.height*wpp;
      k.G.set((r.left+r.width/2-innerWidth/2)*wpp,-((r.top-sec.top+r.height/2)-innerHeight/2)*wpp,0);
      gcx+=k.G.x/caseN; gcy+=k.G.y/caseN;
      x0=Math.min(x0,k.G.x-k.w/2);x1=Math.max(x1,k.G.x+k.w/2);y0=Math.min(y0,k.G.y-k.h/2);y1=Math.max(y1,k.G.y+k.h/2);
      if(k.tex)k.tex.dispose(); k.tex=rasterCard(doors[i]); k.m.material.map=k.tex; k.m.material.needsUpdate=true;
    });
    doors.forEach((d,i)=>d.style.transform=tr[i]);
    const H=y1-y0, W=x1-x0;
    CARDS.forEach((k,i)=>{
      const col=i%cols, side=k.G.x>=gcx?1:-1; k.side=side;
      if(cols<=2){
        /* phones: a loose vertical spiral, one card per step, swinging left and right in depth */
        const st=H*1.02/caseN, a=i*1.15;
        k.A.set(Math.sin(a)*W*.2,y1-st*(i+.5),Math.cos(a)*1.1-.4);
        k.r0.set((hash(i,4.1)-.5)*.3,-Math.sin(a)*.55,(hash(i,4.7)-.5)*.14); k.s0=.6;
      }else{
        /* wide screens: the grid loosened and pushed into depth, every card tilted towards the centre */
        k.A.set(gcx+(k.G.x-gcx)*.82+(hash(i,1.7)-.5)*k.w*.35,gcy+(k.G.y-gcy)*.95+(col%2?.18:-.14)*k.h+(hash(i,2.3)-.5)*k.h*.2,(hash(i,3.1)-.45)*3.2);
        k.r0.set((hash(i,4.1)-.5)*.34,-side*(.25+hash(i,5.3)*.35),(hash(i,4.7)-.5)*.16); k.s0=.5;
      }
      /* the arc: halfway, the card rises towards the camera */
      k.C.copy(k.A).lerp(k.G,.5); k.C.z+=mobile?1.6:2.4; k.C.x+=side*k.w*.12;
    });
    /* landing order: from the centre of the grid outwards */
    CARDS.map((k,i)=>[Math.hypot(k.G.x-gcx,(k.G.y-gcy)*1.2),i]).sort((a,b)=>a[0]-b[0]).forEach((e,r)=>CARDS[e[1]].rank=r);
    for(let i=0;i<caseN;i++){casePos[i*3]=CARDS[i].A.x;casePos[i*3+1]=CARDS[i].A.y+CARDS[i].h*CARDS[i].s0*.5;casePos[i*3+2]=CARDS[i].A.z;}
    spanX=W*1.25; spanY=H*1.3; cardsReady=true;
  }else for(let i=0;i<caseN*3;i++)casePos[i]=ringPos[i];
  for(let i=0;i<caseN*3;i++)nodeBase[i]=casePos[i];
  const sa=sg.getAttribute("position"), ns=satRel.length/4;
  for(let k=0;k<ns;k++){const ci=satRel[k*4];sa.setXYZ(k,casePos[ci*3]+satRel[k*4+1]*1.6,casePos[ci*3+1]+satRel[k*4+2]*1.6,casePos[ci*3+2]+satRel[k*4+3]);}
  for(let k=0;k<dustRel.length/3;k++)sa.setXYZ(ns+k,dustRel[k*3]*spanX,dustRel[k*3+1]*spanY,dustRel[k*3+2]*10-1);
  sa.needsUpdate=true;
  const sl=satLines.geometry.getAttribute("position");
  for(let k=0;k<satSegI.length/2;k++){const ci=satSegI[k*2], si=satSegI[k*2+1];sl.setXYZ(k*2,casePos[ci*3],casePos[ci*3+1],casePos[ci*3+2]);sl.setXYZ(k*2+1,sa.getX(si),sa.getY(si),sa.getZ(si));}
  sl.needsUpdate=true;
  morph(()=>0);
}

/* ---------- sizing ---------- */
let D0=14, Dw=14, grid=false;
function resize(){
  const w=innerWidth,hh=innerHeight;
  renderer.setSize(w,hh,false);
  camera.aspect=w/hh; camera.updateProjectionMatrix();
  grid=w/hh<1.05;
  const t=Math.tan(THREE.MathUtils.degToRad(36/2));
  D0=grid?Math.max(mw*1.75/(2*t*camera.aspect),h*1.9/(2*t)):Math.max(mw*3.3/(2*t*camera.aspect),h*2.5/(2*t));
  Dw=Math.max(inkW*(grid?1.12:1.35)/(2*t*camera.aspect),capW*5/(2*t));
  points.material.uniforms.uScale.value=hh*PR/(2*t);
}
addEventListener("resize",resize); resize();

/* ---------- scroll: Lenis smooths the wheel, a GSAP ScrollTrigger timeline in chapters drives the progress ---------- */
const trackEl=document.getElementById("track"), casesEl=document.getElementById("casi");
const maxScroll=()=>Math.max(1,trackEl.offsetHeight-innerHeight);
const CHAPTERS=[["apertura",0,.02],["sovrapposizione e vertigine",.02,.12],["ingresso",.12,.34],["metodo",.34,.86],["casi",.86,1]];
const jst={p:0}; let lenis=null, gs=false;
if(!reduce&&window.Lenis){try{lenis=new Lenis({lerp:.1,wheelMultiplier:.9,anchors:true});}catch(e){lenis=null;}}
if(window.gsap&&window.ScrollTrigger){
  gs=true; gsap.registerPlugin(ScrollTrigger);
  if(lenis){lenis.on("scroll",ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0);}
  const tl=gsap.timeline({defaults:{ease:"none"},scrollTrigger:{trigger:trackEl,start:"top top",end:"bottom bottom",scrub:reduce?true:(lenis?.35:.8),invalidateOnRefresh:true}});
  CHAPTERS.forEach(([n,a,b])=>{tl.addLabel(n,a);tl.fromTo(jst,{p:a},{p:b,duration:b-a,immediateRender:false},a);});
  jst.p=clamp(scrollY/maxScroll(),0,1);
}
let past=false,pT=0,p=0;
const doors=casesEl?[...casesEl.querySelectorAll(".door")]:[];
const caseHead=casesEl?[...casesEl.querySelectorAll(".page-hero,.filters,.note")]:[];
const setDoors=(f,still)=>{doors.forEach((d,i)=>{const v=typeof f==="function"?f(i):f;d.style.clipPath="";d._o=undefined;d.style.opacity=v>=.999?"":v.toFixed(3);d.style.transform=v>=.999||still?"":`translateY(${((1-v)*10).toFixed(1)}px)`;d.style.pointerEvents=v<.6?"none":"";});
  const hv=typeof f==="function"?f(-1):f; caseHead.forEach(e=>{e.style.opacity=hv>=.999?"":hv.toFixed(3);});};
/* the cards sit over the last screen of the journey: the points become the cards right where the camera rests */
/* when the case section fits one screen it is pinned over the journey (the cards appear right where the camera
   rests and the page then simply continues); on taller layouts (phones) it overlaps the last screen instead */
let jwrap=null, casesShown=null;
function placeCases(){
  if(reduce||!casesEl)return;
  if(!jwrap){jwrap=document.createElement("div");jwrap.className="jwrap";trackEl.before(jwrap);jwrap.append(trackEl);}
  document.body.classList.remove("j-pin","j-on","j-fit"); trackEl.style.marginTop="";
  const slot=casesEl.parentElement; jwrap.after(slot); document.body.classList.add("j-slot");
  slot.style.height=casesEl.offsetHeight+"px";
  const r=trackEl.getBoundingClientRect(); placeCases.end=r.top+scrollY+trackEl.offsetHeight-innerHeight;
  document.body.classList.toggle("c-fix",scrollY<placeCases.end-.5);
  if(window.ScrollTrigger)ScrollTrigger.refresh();
}
placeCases(); addEventListener("resize",()=>{clearTimeout(placeCases.t);placeCases.t=setTimeout(()=>{placeCases();buildEnd.done=false;},200);});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{placeCases();buildEnd.done=false;});   /* card heights change once the font is in */
/* when the journey has landed, the page is the Casi page: address, title and menu say so (a reload opens the real
   Casi page, identical); scrolling back into the journey gives the home back. A <base> keeps the home's relative links right. */
const HOME={url:location.href, title:document.title, root:new URL(".",location.href).href}, casiLink=document.querySelector('.menu a[href$="casi/index.html"]');
let inCasi=false, baseEl=null;
function setCasi(on){
  if(on===inCasi)return; inCasi=on;
  try{
    if(on){ if(!baseEl){baseEl=document.createElement("base");baseEl.href=HOME.root;} document.head.prepend(baseEl);
      history.replaceState(history.state,"",HOME.root+"casi/index.html"); document.title="Casi studio di performance marketing | Hangover Studio"; }
    else{ history.replaceState(history.state,"",HOME.url); document.title=HOME.title; if(baseEl)baseEl.remove(); }
  }catch(e){}
  if(casiLink){if(on)casiLink.setAttribute("aria-current","page");else casiLink.removeAttribute("aria-current");}
}
const onScroll=()=>{
  pT=gs?jst.p:clamp(scrollY/maxScroll(),0,1);
  document.body.classList.toggle("c-fix",scrollY<(placeCases.end||0)-.5);
  if(document.body.classList.contains("j-slot"))setCasi(scrollY>=(placeCases.end||1e9)-1);
  const end=document.body.classList.contains("j-slot")?(placeCases.end||1e9)+2:document.body.classList.contains("j-pin")?trackEl.offsetTop+trackEl.offsetHeight-innerHeight*.15:(casesEl?casesEl.offsetTop+casesEl.offsetHeight-innerHeight*.15:maxScroll()+innerHeight*.9);
  const ps=scrollY>end; if(ps!==past){past=ps;document.body.classList.toggle("past-journey",past);if(past){setDoors(1);if(END){END.svg.style.opacity="0";END.op=0;}trail.style.opacity="0";TRL.o=0;}}
};
addEventListener("scroll",onScroll,{passive:true}); onScroll(); p=pT;
if(reduce)setDoors(1); else if(!past)setDoors(0);
const skip=document.getElementById("skip");
/* "Comincia il viaggio": the page travels by itself to the end of the journey at a calm, constant pace;
   any wheel, touch, key or click hands control back to the visitor */
const jstart=document.getElementById("jstart"), jskip2=document.getElementById("jskip");
let auto=null;
function stopAuto(){if(!auto)return;cancelAnimationFrame(auto.raf);auto=null;document.body.classList.remove("j-auto");}
function startAuto(){
  stopAuto();
  /* 12 s at most, paced like a guided walk: the opening up to the horizon line inside the H in about 2 s, then the camera
     eases into each word, holds a moment where it reads best and eases out to the next one; the last stretch leaves time
     for the line to build the Casi page. Computed once here from the real camera path, nothing is allocated per frame. */
  const S0=Math.max(0,trackEl.getBoundingClientRect().top+scrollY), end=Math.max(S0+1,S0+trackEl.offsetHeight-innerHeight), f0=clamp((scrollY-S0)/(end-S0),0,1), HZ=.34;
  const tmp=V(0,0,0), dRead=mobile?11:10, stops=[];
  for(const w of words){const zt=w.position.z+ZOFF+dRead; let q=HZ;
    for(let k=0;k<=260;k++){const qq=HZ+(.86-HZ)*k/260; cr(CP,pathU(qq),tmp); if(tmp.z<=zt){q=qq;break;}}
    stops.push(q);}
  const segs=[]; let at=f0;   /* [from, to, duration ms, hold ms after] */
  if(at<HZ){segs.push([at,HZ,2000*(HZ-at)/HZ,0]); at=HZ;}
  const todo=stops.filter(q=>q>at+.005), hold=450, budget=Math.max(1500,12000-2000-3300-todo.length*hold);
  const span=Math.max(.001,(todo.length?todo[todo.length-1]:at)-at);
  for(const q of todo){const d=q-at; segs.push([at,q,d<.02?250:Math.max(700,budget*d/span),hold]); at=q;}
  /* the arrival: to the camera at rest, then the line builds the page at an even pace, then the page settles */
  if(at<.845){segs.push([at,.845,900,0]); at=.845;}
  if(at<.94){segs.push([at,.94,2000*(.94-at)/.095,0]); segs[segs.length-1].lin=1; at=.94;}
  segs.push([at,1,400,0]);
  let total=0; for(const g of segs)total+=g[2]+g[3];
  auto={raf:0}; document.body.classList.add("j-auto"); const t1=performance.now();
  const step=now=>{if(!auto)return; let t=Math.min(total,now-t1), f=1;
    for(const g of segs){if(t<=g[2]){const k=t/Math.max(1,g[2]); f=g[0]+(g[1]-g[0])*(g.lin?k:sineIO(k));break;} t-=g[2]; if(t<=g[3]){f=g[1];break;} t-=g[3];}
    const y=S0+(end-S0)*f;
    if(lenis)lenis.scrollTo(y,{immediate:true,force:true}); else scrollTo(0,y);
    if(now-t1<total)auto.raf=requestAnimationFrame(step); else stopAuto();};
  auto.raf=requestAnimationFrame(step);
}
if(jstart)jstart.addEventListener("click",e=>{e.stopPropagation();(window.dataLayer=window.dataLayer||[]).push({event:"journey_autoplay"});startAuto();});
if(jskip2)jskip2.addEventListener("click",e=>{e.stopPropagation();stopAuto();(window.dataLayer=window.dataLayer||[]).push({event:"journey_skip"});const t=Math.max(0,trackEl.offsetTop+trackEl.offsetHeight-innerHeight);if(lenis)lenis.scrollTo(t,{duration:1.8});else scrollTo({top:t,behavior:reduce?"auto":"smooth"});});
["wheel","touchstart","keydown","mousedown"].forEach(ev=>addEventListener(ev,e=>{if(auto&&!(e.target&&e.target.closest&&e.target.closest("#jstart")))stopAuto();},{passive:true}));

/* the skip button (and a link to #casi) lands where the cards are complete: the end of the journey when the grid is pinned */
const casesTarget=()=>{const c=document.getElementById("casi");if(!c)return 0;return document.body.classList.contains("j-slot")?trackEl.getBoundingClientRect().top+scrollY+trackEl.offsetHeight-innerHeight:c;};
if(skip)skip.addEventListener("click",()=>{(window.dataLayer=window.dataLayer||[]).push({event:"journey_skip"});const t=casesTarget();if(lenis)lenis.scrollTo(t,{duration:1.8});else if(typeof t==="number")scrollTo({top:t,behavior:reduce?"auto":"smooth"});else t.scrollIntoView({behavior:reduce?"auto":"smooth"});});
if(location.hash==="#casi")setTimeout(()=>{const t=casesTarget();if(typeof t==="number")scrollTo(0,t);},60);
const mouse={x:0,y:0,sx:0,sy:0};
addEventListener("pointermove",e=>{mouse.x=e.clientX/innerWidth-.5;mouse.y=e.clientY/innerHeight-.5;if(e.pointerType==="mouse")mouse.on=true;},{passive:true});
addEventListener("pointerdown",e=>{mouse.x=e.clientX/innerWidth-.5;mouse.y=e.clientY/innerHeight-.5;mouse.on=true;},{passive:true});
addEventListener("pointerup",e=>{if(e.pointerType!=="mouse")mouse.on=false;},{passive:true});
addEventListener("pointercancel",()=>{mouse.on=false;},{passive:true});
document.documentElement.addEventListener("pointerleave",()=>{mouse.on=false;});
/* hover on the HH: a weighted spring (slightly under-damped, it settles with a small overshoot) */
const hov={v:0,vel:0,dx:0,dxv:0}, Vc=new THREE.Vector3(), Ve=new THREE.Vector3();
const caps=[...document.querySelectorAll(".cap")].map(el=>({el,a:+el.dataset.a,b:+el.dataset.b,vis:false}));
const hint=document.getElementById("hint");
const prog=document.getElementById("jprog"), progI=prog&&prog.querySelector("i");
const STAGES=CHAPTERS.map(c=>[c[0],c[1]]);
let lastStage=-1;

const V=(x,y,z)=>new THREE.Vector3(x,y,z), P3=new THREE.Vector3();
const camPos=V(0,0,0), camLook=V(0,0,0);
/* one curve for the camera: hero, vertigo point, window, constellation, arrival (Catmull-Rom through the five) */
const CP=[V(0,0,0),V(0,0,0),V(0,0,0),V(0,0,0),V(0,0,0)], CL=CP.map(()=>V(0,0,0));
function cr(P,u,out){
  const n=P.length-1; u=clamp(u,0,n); const i=Math.min(n-1,Math.floor(u)), t=u-i;
  const a=P[Math.max(0,i-1)], b=P[i], c=P[i+1], d=P[Math.min(n,i+2)], t2=t*t, t3=t2*t;
  /* chordal tangents scaled to this segment: no overshoot where a short segment meets a long one */
  const lab=a.distanceTo(b)||1e-4, lbc=b.distanceTo(c)||1e-4, lcd=c.distanceTo(d)||1e-4;
  const kb=lbc/(lab+lbc), kc=lbc/(lbc+lcd), h00=2*t3-3*t2+1, h10=t3-2*t2+t, h01=-2*t3+3*t2, h11=t3-t2;
  for(const k of ["x","y","z"])out[k]=h00*b[k]+h10*(c[k]-a[k])*(a===b?.5:kb)+h01*c[k]+h11*(d[k]-b[k])*(c===d?.5:kc);
  return out;
}
/* scroll to curve: constant pace through the joins, easing only at the very start and at the arrival */
const KN=[.02,.12,.34,.84,.92];   /* after .92 the camera rests in front of the cases while they line up as the card grid */
function pathU(q){
  if(q<=KN[0])return 0;
  for(let i=0;i<KN.length-1;i++)if(q<=KN[i+1]){
    const f=(q-KN[i])/(KN[i+1]-KN[i]), m0=i===0?0:1, m1=i===KN.length-2?0:1, f2=f*f, f3=f2*f;
    return i+(f3-2*f2+f)*m0+(-2*f3+3*f2)+(f3-f2)*m1;
  }
  return KN.length-1;
}
/* ending: each point of the constellation travels to its card (prototype C) */
const chips=doors.map(d=>d.querySelector(".chip-k")||d);
const nodeBase=casePos.slice(), nodeAttr=cg.getAttribute("position"), nodeSize=cg.getAttribute("aSize"), ray=V(0,0,0), tgt=V(0,0,0), gW=V(0,0,0);
function morph(mf,sf){
  caseG.updateMatrixWorld(true); caseG.getWorldPosition(gW);
  for(let i=0;i<CASES.length;i++){
    const mi=mf(i);
    let x=nodeBase[i*3], y=nodeBase[i*3+1], z=nodeBase[i*3+2];
    if(mi>0&&chips[i]){
      const r=chips[i].getBoundingClientRect();
      ray.set((r.left+6)/innerWidth*2-1,-((r.top+r.height/2)/innerHeight*2-1),.5).unproject(camera).sub(camera.position).normalize();
      tgt.copy(camera.position).addScaledVector(ray,(gW.z-camera.position.z)/ray.z); caseG.worldToLocal(tgt);
      x=mix(x,tgt.x,mi); y=mix(y,tgt.y,mi); z=mix(z,tgt.z,mi);
    }
    nodeAttr.setXYZ(i,x,y,z); nodeSize.setX(i,.14*(1+mi*1.5)*(sf?sf(i,mi):1)); if(caseSp[i])caseSp[i].position.set(x,y,z);
  }
  nodeAttr.needsUpdate=true; nodeSize.needsUpdate=true;
}
/* the flight of one card: quadratic arc from the constellation to the grid, rotations unwinding with a little bank,
   scale growing to the size of the DOM card; e is the eased progress of that card */
const QB=(a,c,b,t,o)=>{const u=1-t;o.set(u*u*a.x+2*u*t*c.x+t*t*b.x,u*u*a.y+2*u*t*c.y+t*t*b.y,u*u*a.z+2*u*t*c.z+t*t*b.z);return o;};
const easeIO=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
const backO=t=>{const c1=1.25,c3=c1+1;return 1+c3*Math.pow(t-1,3)+c1*Math.pow(t-1,2);};
const CORNER=new THREE.Vector3();
function flyCards(mf,time,show){
  for(let i=0;i<caseN;i++){
    const k=CARDS[i], raw=mf(i), e=easeIO(raw), idle=1-e;
    QB(k.A,k.C,k.G,e,k.m.position);
    k.m.position.y+=Math.sin(time*.55+i*1.3)*.06*idle; k.m.position.x+=Math.sin(time*.35+i*2.1)*.04*idle;
    k.m.rotation.set(k.r0.x*idle+Math.sin(time*.4+i)*.03*idle,k.r0.y*idle+Math.sin(time*.3+i*1.7)*.05*idle,k.r0.z*idle+Math.sin(Math.PI*e)*.1*k.side);
    const sc=mix(k.s0,1,raw<1?Math.min(1.02,backO(clamp(e,0,1))):1);
    k.m.scale.set(k.w*sc,k.h*sc,1);
    /* tilted cards read slightly darker, as if turned away from the light */
    const tilt=Math.min(1,Math.abs(k.m.rotation.y)+Math.abs(k.m.rotation.x)); k.m.material.color.setScalar(1-.16*tilt);
    const a=show(i)*(raw>=.995?0:1);
    k.m.material.opacity=a; k.m.visible=a>.003;
    /* the point of the constellation rides the top-left corner of its card */
    k.m.updateMatrix(); CORNER.set(-.5,.5,0).applyMatrix4(k.m.matrix);
    nodeAttr.setXYZ(i,CORNER.x,CORNER.y,CORNER.z); nodeSize.setX(i,.12);
  }
  nodeAttr.needsUpdate=true; nodeSize.needsUpdate=true;
}
function updLines(){
  const a=caseLines.geometry.getAttribute("position");
  for(let k=0;k<segPairs.length;k++){const i=segPairs[k];a.setXYZ(k,nodeAttr.getX(i),nodeAttr.getY(i),nodeAttr.getZ(i));}
  a.needsUpdate=true;
}
/* adaptive quality: measured every 2 s after a 2.5 s warm-up, pixel ratio down by 0.25 while under 45 fps, never below 1.5 on dense screens */
const fpsM={n:0,t:performance.now()+1500};
function adapt(now){
  fpsM.n++; if(now<fpsM.t)return;
  const fps=fpsM.n/((now-fpsM.t+1000)/1000); fpsM.n=0; fpsM.t=now+1000;
  if(!document.hidden&&fps<50&&PR>PRMIN){PR=Math.max(PRMIN,+(PR-.25).toFixed(2));renderer.setPixelRatio(PR);resize();}
}
let last=performance.now(), t0=last;
const FIXT=(()=>{const v=new URLSearchParams(location.search).get("t");return v==null?null:+v;})();   /* preview a moment: ?t=seconds */
const FIXP=(()=>{const v=new URLSearchParams(location.search).get("p");return v==null?null:+v;})();   /* preview a scroll point: ?p=0..1 */
const Pw=V(0,0,0),Lw=V(0,0,0),P0=V(0,0,0),L0=V(0,0,0),P1=V(0,0,0),L1=V(0,0,0),P2=V(0,0,0),L2=V(0,0,0),Pmid=V(0,0,0),Pend=V(0,0,0),Lend=V(0,0,0),WP=V(0,0,0);
const T=d=>Math.tan(THREE.MathUtils.degToRad(d/2));
function restDc(){return Math.max(mobile?7.5:8.5,RC*(mobile?2.3:2.05)/(T(36)*camera.aspect));}
function restZ(){return Z_END+ZOFF+(mobile?12.5:restDc()*1.15);}   /* where the camera rests at the arrival */
/* ---------- the line of the journey, and the arrival on the Casi page ----------
   The line runs on the floor, straight under the eye, from the H to where the first row of cards stands. It is drawn on
   the page (one hairline, the same weight as the rest of the page), placed every frame by projecting its two ends with
   the real camera, so it stays crisp on every screen and continues without a seam into the drawing of the arrival.
   Its far end is placed in the world so that, with the camera at rest, it lands exactly at the foot of the first row.
   There it opens into the base line of the row (a short red signal runs at its two tips) and every card is built
   upwards: its two sides climb from the base line, meet on the top edge, and the real card is revealed from the bottom
   with them. Then the head of the Casi page, then the top bar. Measured once per layout; per frame only a transform,
   a few dash offsets and opacities change, and only when they change. */
const SVGNS="http://www.w3.org/2000/svg", trail=document.createElement("div"); trail.className="jtrail"; trail.setAttribute("aria-hidden","true"); document.body.append(trail);
const TA=V(0,0,0), TB=V(0,0,0), TF=V(0,crossY,DL_END+ZOFF);   /* TF: far end of the line (world), set by buildEnd */
let END=null, CVR={left:0,top:0,width:innerWidth,height:innerHeight}, TRL={y0:-1,y1:-1,x:-1,o:-1};
function mkPath(svg,d,cls){const el=document.createElementNS(SVGNS,"path");el.setAttribute("d",d);if(cls)el.setAttribute("class",cls);svg.append(el);
  const len=el.getTotalLength()||1, a=cls==="acc"; el.style.strokeDasharray=a?`${Math.min(42,len)} ${len+60}`:`${len} ${len}`; el.style.strokeDashoffset=a?String(Math.min(42,len)):String(len);
  return {el,len,last:-1};}
function setDash(pt,v){const r=Math.round(v*10)/10; if(r!==pt.last){pt.last=r;pt.el.style.strokeDashoffset=r;}}
function buildEnd(){
  if(END){END.svg.remove();END=null;}
  CVR=canvas.getBoundingClientRect();
  if(!doors.length||reduce)return;
  const keep=doors.map(d=>[d.style.transform,d.style.clipPath]); doors.forEach(d=>{d.style.transform="none";d.style.clipPath="";});
  const Hc=CVR.height, R=doors.map(d=>d.getBoundingClientRect());
  doors.forEach((d,i)=>{d.style.transform=keep[i][0];d.style.clipPath=keep[i][1];});
  const vis=R.map(r=>r.top<innerHeight-24&&r.height>0); if(!vis.some(Boolean))return;
  const top=Math.min(...R.filter((r,i)=>vis[i]).map(r=>r.top)), row=R.map((r,i)=>vis[i]&&Math.abs(r.top-top)<6);
  const xL=Math.min(...R.filter((r,i)=>row[i]).map(r=>r.left)), xR=Math.max(...R.filter((r,i)=>row[i]).map(r=>r.right));
  const foot=Math.max(...R.filter((r,i)=>row[i]).map(r=>r.bottom));
  /* the base line: just under the row (in the gap before the next one), or near the bottom of the screen when the row goes on below it */
  const yB=Math.round(Math.max(CVR.top+Hc/2+40,Math.min(foot+7,innerHeight-22)))+.5;
  /* the far end of the line, placed so that from the camera at rest it is seen exactly at the base line */
  const tn=Math.tan(THREE.MathUtils.degToRad(18)), ndc=(yB-CVR.top-Hc/2)/(Hc/2), dist=(EYE-crossY)/(tn*ndc);
  TF.set(0,crossY,restZ()-dist);
  const ex=Math.round(CVR.left+CVR.width/2)+.5;
  const svg=document.createElementNS(SVGNS,"svg"); svg.setAttribute("class","jline"); svg.setAttribute("aria-hidden","true");
  svg.setAttribute("viewBox",`0 0 ${innerWidth} ${innerHeight}`); svg.setAttribute("preserveAspectRatio","none"); document.body.append(svg);
  const left=mkPath(svg,`M${ex},${yB} H${xL+.5}`), right=mkPath(svg,`M${ex},${yB} H${xR-.5}`);
  const accL=mkPath(svg,`M${ex},${yB} H${xL+.5}`,"acc"), accR=mkPath(svg,`M${ex},${yB} H${xR-.5}`,"acc");
  const cards=R.map((r,i)=>{ if(!row[i])return null;
    const x0=Math.round(r.left)+.5, x1=Math.round(r.right)-.5, y0=Math.round(r.top)+.5, cx=Math.round((r.left+r.right)/2)+.5;
    return {L:mkPath(svg,`M${x0},${yB} V${y0} H${cx}`), R:mkPath(svg,`M${x1},${yB} V${y0} H${cx}`), climb:yB-y0, top:r.top, h:r.height,
      dist:Math.max(0,Math.abs((r.left+r.right)/2-ex)-r.width/2), o:-1, c:""};});
  END={svg,left,right,accL,accR,cards,span:Math.max(ex-xL,xR-ex,1),yB,op:-1,hv:-1};
}
function placeTrail(op){   /* the line on the floor, from its near end (or the bottom of the screen) to its far end */
  TA.set(0,crossY,Z_START-ZOFF).add(world.position); TB.copy(TF);
  const cz=camera.position.z; let y0=CVR.top+CVR.height+2, y1;
  if(TB.z>=cz-.05){op=0;y1=y0;}else{TB.project(camera); y1=CVR.top+(1-TB.y)/2*CVR.height;}
  if(TA.z<cz-.05){TA.project(camera); y0=Math.min(y0,CVR.top+(1-TA.y)/2*CVR.height);}
  const x=Math.round(CVR.left+CVR.width/2), a=Math.round(y1*2)/2, b=Math.round(y0*2)/2, o=Math.round(op*100)/100;
  if(a!==TRL.y1||b!==TRL.y0||x!==TRL.x){TRL.y1=a;TRL.y0=b;TRL.x=x; trail.style.transform=`translate(${x}px,${a}px) scaleY(${Math.max(0,b-a)})`;}
  if(o!==TRL.o){TRL.o=o; trail.style.opacity=String(o);}
}
function runEnd(p){
  if(!END)return;
  const e=END, sp=sineIO(lin(.85,.875,p)), reach=sp*e.span;
  const so=lin(.845,.85,p)*(1-lin(.935,.955,p)); if(Math.abs(so-e.op)>.002){e.op=so;e.svg.style.opacity=so.toFixed(3);}
  setDash(e.left,e.left.len-Math.min(reach,e.left.len)); setDash(e.right,e.right.len-Math.min(reach,e.right.len));
  const ta=sp>0&&sp<1?1:0, aL=Math.min(42,e.accL.len), aR=Math.min(42,e.accR.len);
  setDash(e.accL,ta?-(Math.min(reach,e.left.len)-aL):aL); setDash(e.accR,ta?-(Math.min(reach,e.right.len)-aR):aR);
  for(let i=0;i<doors.length;i++){
    const c=e.cards[i], d=doors[i];
    if(d.style.transform)d.style.transform="";   /* the cards sit exactly where they sit on the Casi page */
    if(c){
      const t0=.868+(c.dist/e.span)*.02, k=sineIO(lin(t0,t0+.04,p));
      setDash(c.L,c.L.len*(1-k)); setDash(c.R,c.R.len*(1-k));
      /* the card is revealed from the bottom, up to where its sides have climbed */
      const tip=Math.min(k*c.L.len,c.climb), hid=clamp((e.yB-tip-c.top)/c.h,0,1), hr=Math.round(hid*1000)/1000;
      const op=k>0?"":"0", cl=hr<=0?"":`inset(${(hr*100).toFixed(1)}% 0 0 0)`;
      if(cl!==c.c||op!==c.o){c.c=cl;c.o=op;d.style.clipPath=cl;d.style.opacity=op;d.style.pointerEvents=hr>0?"none":"";}
    }else{const h=Math.round((1-sineIO(lin(.895,.925,p)))*1000)/1000; if(h!==d._o){d._o=h;d.style.opacity=h>=1?"0":"";d.style.clipPath=h<=0?"":`inset(${(h*100).toFixed(1)}% 0 0 0)`;d.style.pointerEvents=h>0?"none":"";}}
  }
  const hv=Math.round(sineIO(lin(.9,.93,p))*100)/100;
  if(hv!==e.hv){e.hv=hv; for(const h of caseHead)h.style.opacity=hv>=1?"":String(hv);}
}

function frame(now){
  requestAnimationFrame(frame);
  if(lenis&&!gs)lenis.raf(now);
  if(past){last=now;return;}
  const dt=Math.min(.05,(now-last)/1000); last=now;
  adapt(now);
  if(gs)pT=jst.p;
  if(FIXP!=null)pT=FIXP;
  const time=reduce?20:(FIXT!=null?FIXT:(now-t0)/1000);
  if(gs||FIXP!=null||Math.abs(pT-p)>.3)p=pT;   /* GSAP scrub already smooths the progress */   /* a jump (menu, skip button) lands directly, without fast-forwarding the journey */
  else p+=(pT-p)*(1-Math.exp(-dt*(reduce?30:3.6)));

  /* timeline: HANGOVER appears overlapped (0-0.5s) and holds (to 1.3s), the copy slides back (1.3-2.5s), the
     word reads (2.5-3.2s), flattens into a bar (3.2-3.75s) that takes depth as it becomes the crossbar
     (3.75-4.5s), the bars grow (4.1-5.15s) and the H doubles into the HH (5.15-6.1s) */
  const pf=quintIO(lin(0,.035,p)), te=reduce?20:Math.max(time,pf*6.4);
  const appear=ease(lin(.05,.5,te));
  const dx=1-sineIO(lin(1.3,2.5,te));
  const flat=quintIO(lin(3.2,3.75,te));
  const cbar=expoOut(lin(3.75,4.5,te)), bars=expoOut(lin(4.1,5.15,te)), split=quintIO(lin(5.15,6.1,te));
  const kk=lin(3.75,6.1,te);
  /* scroll: second scroll vertigo (vert), third the entry into the intersection (enter), then the journey */
  const vert=sineIO(lin(.02,.12,p)), focus=quintIO(lin(.02,.12,p));
  const enter=quintIO(lin(.12,.34,p)), travel=lin(.34,1,p);
  const drift=reduce?0:sineIO(.5+.5*Math.sin((te-6.1)*(2*Math.PI/7)-Math.PI/2))*lin(6.1,6.9,te);

  /* word */
  animateWord(W1,reduce?0:dx,appear);
  W1.slot.value.set(0,capW*.75*Math.max(.015,1-flat)+.002);
  flatG.scale.y=Math.max(.015,1-flat);
  wordRoot.visible=te<3.8&&appear>.001;

  /* the bar left by the word becomes the crossbar, the bars grow from it, the H doubles */
  const breathe=(1-focus)*mix(.06,.015,drift)*step*lin(6.1,6.9,te);
  const W=mix(inkW,hw,cbar), cb=mix(capW*.015,bw,cbar), Ht=mix(.012,h,bars), sStem=bars>0?bw:.001;
  const cy=mix(0,crossY,cbar), yc=mix(cy,0,bars), dd=mix(DEPTHW,dz,cbar);
  /* pointer on the still HH: the second H slides over the first and follows the pointer */
  const hoverW=reduce?0:lin(6.1,6.7,te)*(1-lin(0,.03,p));
  let near=0, dxn=0;
  if(hoverW>0&&mouse.on){
    Vc.set(0,0,0); mark.localToWorld(Vc); Vc.project(camera); Ve.set(mw/2,0,0); mark.localToWorld(Ve); Ve.project(camera);
    const rx=Math.max(.02,Math.abs(Ve.x-Vc.x)), mx=mouse.x*2, my=-mouse.y*2;
    const dn=Math.hypot((mx-Vc.x)/rx,(my-Vc.y)/(rx*camera.aspect));
    near=1-ease(lin(.75,1.7,dn)); dxn=clamp((mx-Vc.x)/rx,-1.2,1.2);
  }
  const kS=34, cS=2*Math.sqrt(kS)*.62;
  hov.vel+=(kS*(near*hoverW-hov.v)-cS*hov.vel)*dt; hov.v+=hov.vel*dt;
  hov.dxv+=(kS*(dxn*hov.v-hov.dx)-cS*hov.dxv)*dt; hov.dx+=hov.dxv*dt;
  /* first scroll: the second H slides over the first until they coincide completely */
  const ov=quintIO(lin(.02,.08,p));
  const sp=split*(1-.92*clamp(hov.v,0,1.2))*(1-ov), hx=hov.dx*step*.32*(1-ov);
  const c1=-sp*step/2-breathe/2, c2=sp*step/2+breathe/2+hx;
  /* the depth between the two H stretches in the vertigo and closes again as the camera enters */
  const hbz=-(dd-2*hBevel(sStem,cb,dd)-.004)*split-.002-h*.9*vert*(1-ease(lin(0,.7,enter)));
  setH(HA, c1-W/2, yc, 0, W, Ht, sStem, cb, cy-yc, dd);
  setH(HB, c2-W/2, yc, hbz, W, Ht, sStem, cb, cy-yc, dd);
  HA.g.visible=te>=3.75; HB.g.visible=split>0;
  shadow.material.opacity=lin(.4,1,kk)*(1-enter);

  mouse.sx+=(mouse.x-mouse.sx)*(1-Math.exp(-dt*2.5)); mouse.sy+=(mouse.y-mouse.sy)*(1-Math.exp(-dt*2.5));
  const par=reduce?0:1, heroK=kk*(1-focus);
  mark.rotation.y=heroK*(-.3+mouse.sx*.16*par);
  mark.rotation.x=heroK*(.04+mouse.sy*.07*par);

  /* camera */
  const fovV=mix(36,64,vert), fov=mix(fovV,36,enter);
  if(Math.abs(camera.fov-fov)>.01){camera.fov=fov;camera.updateProjectionMatrix();}
  const fx=grid?0:-mw*.78, fy=grid?-h*.5:0;
  Pw.set(mouse.sx*.2*par,-mouse.sy*.12*par,Dw); Lw.set(0,0,0);
  P0.set(fx+mouse.sx*.3*par,fy-mouse.sy*.2*par,D0); L0.set(fx,fy,0);
  const D1=Math.max(h*2.9,mw*1.25/(2*T(36)*camera.aspect));
  P1.set(0,-h*.18,D1*T(36)/T(fovV)); L1.set(0,-h*.18,0);
  P2.set(0,EYE,Z_START); L2.set(0,EYE,Z_START-8);
  const kc=quintIO(lin(.45,1,kk));
  const Zc=Z_END+ZOFF, LWZ=words[words.length-1].position.z+ZOFF, PEZ=restZ();
  Pmid.set(0,EYE,PEZ);   /* at rest from .84: the line ends where the page drawing starts */ Pend.set(0,EYE,PEZ); Lend.set(0,EYE,Zc);
  CP[0].lerpVectors(Pw,P0,kc); CL[0].lerpVectors(Lw,L0,kc);
  CP[1].copy(P1); CL[1].copy(L1); CP[2].copy(P2); CL[2].copy(L2); CP[3].copy(Pmid); CL[3].copy(Lend); CP[4].copy(Pend); CL[4].copy(Lend);
  const u=pathU(p); cr(CP,u,camPos); cr(CL,u,camLook);
  if(u>=2){camPos.y=EYE;camLook.y=EYE;}   /* from the entry on: one height, level look, no bobbing from the curve */
  camera.position.copy(camPos); camera.lookAt(camLook);
  scene.fog.near=mix(90,14,enter); scene.fog.far=mix(180,46,enter);


  /* inside */
  placeTrail(.75*lin(.55,1,enter)*(1-lin(.935,.955,p)));
  words.forEach(m=>{const d=camera.position.z-(m.position.z+ZOFF);m.material.opacity=(mobile?lin(22,13,d)*lin(6.5,9,d):lin(26,12,d)*lin(4.5,7.5,d))*lin(.5,1,enter);m.visible=m.material.opacity>.002;});
  /* narrow desktop windows: one word at a time, each waits until the previous one has gone (no overlaps) */
  if(auto||(!mobile&&KX<.95))for(let i=1;i<words.length;i++){   /* (and during the guided walk) */const w=words[i]; w.material.opacity*=1-lin(0,.12,words[i-1].material.opacity); w.visible=w.material.opacity>.002;}
  {const lw=words[words.length-1]; MW.root.visible=lw.visible; if(lw.visible){MW.root.getWorldPosition(WP);MW.slot.value.set(WP.y,50);animateWord(MW,0,lw.material.opacity);}}
  /* a faint preview of the journey sits behind the opening, then grows as the camera enters */
  const pre=reduce?0:.32*lin(5.6,7.2,te)*(1-lin(0,.12,enter));
  dataLines.material.uniforms.uAlpha.value=Math.max(.2*lin(.45,1,enter),.2*pre)*(1-lin(.8,.95,travel)); dataLines.visible=enter>0||pre>.002;
  dataLines.material.uniforms.uTime.value=chainLines.material.uniforms.uTime.value=reduce?0:time;
  points.material.uniforms.uTime.value=reduce?0:time; points.material.uniforms.uAlpha.value=Math.max(.75*lin(.4,1,enter),.6*pre);
  points.visible=enter>0||pre>.002;
  const ca=Math.max(lin(.4,1,enter),.45*pre)*(1-lin(.55,.66,travel));
  /* the world keeps a slow, constant motion during the whole journey, so it never looks frozen */
  if(!reduce){const w=time*.11;chainG.rotation.z=.035*Math.sin(w);chainG.position.y=.12*Math.sin(w*.8);dataLines.rotation.z=.02*Math.sin(w*.7+1);dataLines.position.x=.15*Math.sin(w*.6);points.rotation.z=.03*Math.sin(w*.5);}
  chainG.visible=ca>0; chainLines.material.uniforms.uAlpha.value=.22*ca; nodes.material.uniforms.uAlpha.value=.85*ca;
  nodeMat.forEach(m=>m.opacity=.9*ca);
  /* the arrival: the Casi page, drawn by the line of the journey (see buildEnd / runEnd) */
  caseG.visible=false;
  {const sh=past||travel>.15; if(sh!==casesShown){casesShown=sh; document.body.classList.toggle("cases-in",sh); if(!sh&&!reduce)setDoors(0);}}
  if(!buildEnd.done){buildEnd();buildEnd.done=true;}
  if(!reduce&&!past&&p>.8)runEnd(p);
  else if(!reduce&&!past&&p<=.8&&END&&END.op!==0){END.op=0;END.svg.style.opacity="0";if(buildEnd.done)setDoors(0);for(const c of END.cards)if(c){c.o=-1;c.c=-1;}for(const d of doors){d._o=undefined;d.style.clipPath="";}END.hv=-1;}

  /* HUD */
  for(const c of caps){
    const a=lin(c.a,c.a+.02,p)*(1-lin(c.b-.02,c.b,p))*(c.a<0?ease(lin(.75,1,kk)):1);
    if(a<.01){if(c.vis){c.el.style.visibility="hidden";c.vis=false;}continue;}
    if(!c.vis){c.el.style.visibility="visible";c.vis=true;}
    const ao=a*a*(3-2*a), aq=ao<.04?0:ao>.96?1:ao; c.el.style.opacity=aq.toFixed(3); c.el.style.transform=aq>=1?"":`translateY(${((1-ao)*14).toFixed(1)}px)`;
  }
  if(hint)hint.style.opacity=(lin(.85,1,kk)*(1-lin(.004,.03,p))).toFixed(3);
  if(progI){progI.style.transform=`scaleY(${clamp(p,0,1).toFixed(4)})`;prog.style.opacity=(lin(.01,.04,p)*(1-lin(.83,.85,p))).toFixed(3);}
  if(skip){const sv=lin(.02,.04,p)*(1-lin(.9,.93,p));skip.style.opacity=sv.toFixed(3);skip.style.pointerEvents=sv<.5?"none":"";skip.style.visibility=sv<.01?"hidden":"";}
  let st=0; STAGES.forEach((s,i)=>{if(p+.005>=s[1])st=i;});
  if(st!==lastStage){lastStage=st;(window.dataLayer=window.dataLayer||[]).push({event:"journey_stage",stage_number:st+1,stage_name:STAGES[st][0]});}
  renderer.render(scene,camera);
}

requestAnimationFrame(frame);
})();
