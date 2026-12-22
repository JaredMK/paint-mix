// The guest book's twelve gifts. Parts carry local transforms as in the studio models, then all their
// vertices join the room's existing meshes. No individual meshes, materials or textures per prop.
import { Object3D, Matrix4 } from 'three';
import { lin, mul } from './geo.js';
import { CLAY, GLOSS } from './kit.js';

// A single spare cell in the wall lettering sheet holds the small signs and numbers for the entire museum.
const words = ['TICKETS', 'ADMIT 1', 'HIGH', 'LOW', 'V.I.S.', 'M. Vale', ...Array.from({ length: 18 }, (_, i) => String(i + 1))];
export const hasGuestGifts = plan => plan.all.wings.some(w => w.pieces.some(b => b.p.m === 'guest'));
export function giftLettering(sheet) {
  const cols = 4, rows = 6;
  const [u0, v0, u1, v1] = sheet.add((x, w, h) => {
    x.fillStyle = '#fff';
    x.textAlign = 'center';
    x.textBaseline = 'middle';
    x.font = '900 71px Arial, sans-serif';
    words.forEach((s, i) => x.fillText(s, (i % cols + 0.5) * w / cols, (Math.floor(i / cols) + 0.54) * h / rows, w / cols - 10));
  });
  return text => {
    const i = words.indexOf(text), du = (u1 - u0) / cols, dv = (v1 - v0) / rows;
    const u = u0 + (i % cols + 0.5) * du, v = v1 - (Math.floor(i / cols) + 0.5) * dv;
    const a = du * Math.min(0.5, text.length * 0.17), b = dv * 0.48;
    return [[u-a,v-b],[u+a,v-b],[u+a,v+b],[u-a,v+b]];
  };
}

export function group(parent, x = 0, y = 0, z = 0, draw) {
  const node = new Object3D();
  parent?.add(node);
  node.position.set(x, y, z);
  node.draw = draw;
  return node;
}

const metal = new Set(['#e6a342', '#ffce68', '#985727', '#efb443', '#ffda7b', '#ad6527', '#9da6b3', '#8197a9']);
export const part = (p,x,y,z,c,draw) => group(p,x,y,z, (geo,rug) => {
  const glossy = metal.has(c) && !rug;
  draw(geo(rug ? 'rug' : glossy ? 'gloss' : 'clay'), mul(lin(c), rug ? 0.86 : glossy ? GLOSS : CLAY));
});
export const box = (p,x,y,z,w,h,d,c) => part(p,x,y,z,c, (g,col) =>
  g.box([-w/2,-h/2,-d/2], [w/2,h/2,d/2], n => mul(col, n[1] > 0 ? 1.04 : n[1] < 0 ? 0.46 : 0.83)));
export const ball = (p,x,y,z,a,b,d,c) => part(p,x,y,z,c, (g,col) => g.ball([0,0,0],a,b,d,12,7,col));
export const cyl = (p,x,y,z,a,b,h,c,steps) => part(p,x,y,z,c, (g,col) => {
  const top = [a,h/2], base = [b,-h/2];
  g.lathe([[[0,-h/2],base], [base,top], [top,[0,h/2]]], steps || (Math.max(a,b) > 0.12 ? 24 : 12), { c:col });
});
export const rod = (p,a,b,r,c) => part(p,0,0,0,c, (g,col) => g.tube([a,b],r,r > 0.05 ? 20 : 8,col,true));
export const path = (p,points,r,c) => part(p,0,0,0,c, (g,col) => g.tube(points,r,7,col,true));
export function ring(p,x,y,z,r,t,c) {
  const n = r > 0.18 ? 36 : 20;
  const pts = Array.from({length:n+1}, (_,j) => [r*Math.cos(j*2*Math.PI/n),r*Math.sin(j*2*Math.PI/n),0]);
  return part(p,x,y,z,c, (g,col) => g.tube(pts,t,6,col));
}
function label(p,text,x,y,z,w,h,c) {
  return group(p,x,y,z, (geo,rug,letters) => {
    if (letters) geo('title').quad([-w/2,-h/2,0],[w/2,-h/2,0],[w/2,h/2,0],[-w/2,h/2,0],{c:lin(c),uv:letters(text)});
  });
}

// Slot orientation is supplied by the floor plan. The runner lies flush with other rugs.
const models = new Map();
export function addGift(zone, matrix, i, letters) {
  if (!models.has(i)) {
    const root = i === 0 ? foldingStool() : i <= 5 ? giftsA(i) : giftsB(i);
    if (i === 10) root.scale.y = 0.3;
    root.updateMatrixWorld();
    models.set(i, root);
  }
  const m = new Matrix4();
  models.get(i).traverse(node => {
    if (!node.draw) return;
    m.multiplyMatrices(matrix, node.matrixWorld);
    node.draw(bucket => zone.geo(bucket, m), i === 10, letters);
  });
}

function foldingStool() {
  const g = group(null);
  for (const s of [-1,1]) {
    for (const j of [-1,1]) {
      const z = s*.168+j*.021;
      rod(g,[j*.179,.02,z],[-j*.178,.445,z],.023,j>0?'#99421a':'#b3622b');
      rod(g,[j*.192,.007,z],[j*.17,.039,z],.025,'#38272a');
    }
    rod(g,[0,.232,s*.102],[0,.232,s*.218],.017,'#df9a38');
    rod(g,[s*.178,.445,-.207],[s*.178,.445,.207],.023,'#974628');
    rod(g,[s*.14,.068,-.163],[s*.14,.068,.165],.014,'#a15e36');
  }
  const y = x => .434+x*x;
  for (let i=0;i<22;i++) {
    const x=-.18+.36*i/22,x2=x+.36/22;
    part(g,0,0,0,[2,3,18,19].includes(i)?'#913437':'#efb54f', (geo,c) => {
      const a=[x,y(x),-.178],b=[x,y(x),.178],d=[x2,y(x2),-.178],e=[x2,y(x2),.178];
      geo.quad(a,b,e,d,{c}).quad(d,e,b,a,{c:mul(c,.68)});
    });
    for(const j of [-1,1])rod(g,[x,y(x),.178*j],[x2,y(x2),.178*j],.0055,'#d99339');
  }
  label(g,'V.I.S.',0,.432,0,.125,.04,'#301d21').rotation.x=Math.PI/2;
  return g;
}

// Artie through Lottie and Sal.
function giftsA(i) {
  const g=group(null), sides=[-1,1], pi=Math.PI
  const gold='#e6a342', shine='#ffce68', bronze='#985727', dark='#412329',
    navy='#183349', cream='#fff0cf', oak='#c37a40', walnut='#80422a', red='#c03833'
  function flatRing(p,x,y,z,r,t,c){
    ring(p,x,y,z,r,t,c).rotation.x=pi/2
  }
  function disc(p,x,y,z,r,d,c){
    cyl(p,x,y,z,r,r,d,c).rotation.x=pi/2
  }
  function topText(p,text,x,y,z,w,h,c){
    label(p,text,x,y,z,w,h,c).rotation.x=-pi/2
  }
  function star(p,x,y,z,r,c){
    const pts=Array.from({length:10},(_,j)=>{
      const u=j*pi/5,l=(j%2?.45:1)*r
      return [Math.sin(u)*l,Math.cos(u)*l,0]
    })
    part(p,x,y,z,c,(geo,col)=>{
      for(let j=0;j<10;j++)geo.tri([0,0,0],pts[(j+1)%10],pts[j],{c:col})
    })
  }

  if(i===1){
    // Artie. The loose end of the roll hangs over the lip.
    const wine='#841f2b', lacquer='#b03231', paper='#ef9c9a', stamp='#8a3641'
    box(g,0,.42,0,.86,.76,.412,wine)
    for(const [y,w,h,d,c] of [
      [.043,.935,.086,.48,dark],[.09,.918,.015,.47,gold],[.118,.88,.045,.44,lacquer],
      [.765,.91,.06,.465,dark],[.805,.97,.025,.51,gold],[.844,1.02,.062,.55,'#63302a']
    ]) box(g,0,y,0,w,h,d,c)
    for(let j=-5;j<=5;j++) box(g,j*.074,.296,.213,.064,.314,.026,lacquer)
    for(const s of sides) {
      box(g,s*.42,.44,.202,.053,.595,.05,bronze)
      box(g,s*.42,.44,.229,.025,.595,.01,shine)
      for(let j=-2;j<=2;j++)box(g,s*.43,.433,j*.076,.028,.587,.066,lacquer)
    }
    box(g,0,.44,.23,.68,.17,.025,gold)
    box(g,0,.44,.246,.654,.145,.014,navy)
    label(g,'TICKETS',0,.44,.255,.456,.108,cream)
    for(const s of sides) star(g,.276*s,.44,.256,.037,shine)
    box(g,0,.637,.22,.73,.188,.04,dark)
    box(g,0,.637,.255,.696,.161,.075,bronze)
    box(g,0,.637,.294,.662,.127,.01,gold)
    for(const s of sides){
      disc(g,.135*s,.64,.317,.036,.041,bronze)
      disc(g,.278*s,.64,.305,.014,.014,shine)
    }
    rod(g,[-.151,.64,.341],[.151,.64,.341],.022,shine)
    // Cast iron counter punch with a lacquered lever.
    const punch=group(g,-.23,.875,.013)
    punch.rotation.y=-.28
    box(punch,0,.021,0,.192,.042,.286,navy)
    box(punch,0,.052,0,.175,.02,.26,bronze)
    for(const s of sides)box(punch,s*.064,.11,-.081,.034,.105,.08,navy)
    rod(punch,[-.1,.153,-.081],[.1,.153,-.081],.026,gold)
    box(punch,0,.177,.024,.11,.043,.264,navy).rotation.x=-.27
    cyl(punch,0,.147,.082,.031,.031,.102,gold)
    rod(punch,[-.106,.226,.16],[.106,.226,.16],.038,red)
    const roll=group(g,.255,1.024,.017)
    rod(roll,[-.091,0,0],[.091,0,0],.149,paper)
    for(const s of sides){
      let side=group(roll,s*.092,0,0)
      side.rotation.y=s*pi/2
      for(const r of [.097,.121,.142])ring(side,0,0,0,r,.002,'#ce777a')
      disc(side,0,0,0,.061,.012,oak)
      disc(side,0,0,.008,.043,.006,dark)
    }
    box(g,.255,.88,.169,.18,.01,.305,paper)
    topText(g,'ADMIT 1',.255,.886,.25,.135,.056,stamp)
    for(const z of [.208,.295])box(g,.255,.886,z,.135,.002,.005,stamp)
    for(let n=0;n<2;n++){
      const stub=group(g,.255,.817-.126*n,.322)
      box(stub,0,0,0,.18,.128,.009,paper)
      label(stub,'ADMIT 1',0,.002,.006,.135,.052,stamp)
      for(const s of sides)box(stub,0,s*.043,.005,.135,.005,.002,stamp)
      for(let j=-4;j<=4;j++)box(stub,.019*j,-.06,.005,.008,.004,.002,stamp)
    }
  }

  if(i===2){
    // Kit. A shallow hinged case pitched forward on a folding stand.
    const terracotta='#a8442a', honey='#e6a350'
    const paints=['#623439','#862942','#c73e35','#ed743d','#508158','#1c7368',
      '#193862','#3069ba','#669eb9','#855691','#d16a7c','#e89783',
      '#39343a',null,'#97572e','#cf8a49','#cec1a7','#f7e7cc']
    for(const s of sides){
      for(const j of sides) {
        const leg=group(g,s*(.326+.025*j),.362,0)
        leg.rotation.x=.53*j
        box(leg,0,0,0,.049,.81,.058,j<0?walnut:oak)
        box(leg,0,-.395,0,.051,.02,.061,dark)
      }
      rod(g,[s*.28,.362,0],[s*.397,.362,0],.024,gold)
      box(g,0,.157,s*.12,.65,.04,.04,walnut)
    }
    const tray=group(g,0,.724,0)
    tray.rotation.x=.34
    box(tray,0,-.017,0,.836,.063,.452,terracotta)
    box(tray,0,.016,0,.79,.008,.41,'#633429')
    for(const s of sides){
      box(tray,s*.407,.03,0,.027,.065,.45,honey)
      box(tray,0,.03,s*.212,.788,.066,.025,oak)
      box(tray,s*.297,.011,.226,.064,.071,.016,gold)
      box(tray,s*.297,.011,.236,.037,.03,.01,bronze)
    }
    path(tray,[[-.118,.008,.227],[-.098,.008,.28],[0,.008,.291],[.098,.008,.28],[.118,.008,.227]],.014,dark)
    paints.forEach((c,n)=>{
      const p=group(tray,(n%6-2.5)*.127,0,(Math.floor(n/6)-1)*.125)
      if(c){
        cyl(p,0,.059,0,.053,.045,.078,c)
        cyl(p,0,.103,0,.056,.056,.026,cream)
        cyl(p,0,.118,0,.05,.05,.008,c)
        topText(p,String(n+1),0,.123,0,.061,.056,n>14?dark:cream)
      }else{
        flatRing(p,0,.025,0,.049,.007,'#ffc129')
        topText(p,'14',0,.025,0,.06,.052,'#ffcc45')
      }
    })
    const lid=group(tray,0,.055,-.216)
    lid.rotation.x=-.68
    box(lid,0,.215,0,.835,.43,.04,terracotta)
    box(lid,0,.215,.023,.772,.374,.01,'#f4d399')
    for(const s of sides){
      box(lid,s*.402,.215,.036,.032,.43,.043,oak)
      box(lid,0,.215+s*.202,.036,.79,.026,.043,honey)
      rod(lid,[s*.27-.045,0,.032],[s*.27+.045,0,.032],.019,gold)
    }
    ;[0,1,2,3,4,7,9].forEach((n,k)=>{
      const x=(k-3)*.098
      ball(lid,x,.339,.03,.035,.022,.004,paints[n])
      ball(lid,x+.021,.318,.03,.018,.023,.004,paints[n])
    })
    for(const s of sides){
      const brush=group(lid,0,.165+.054*s,.058)
      brush.rotation.z=-pi/2+.091
      cyl(brush,0,-.08,0,.018,.011,.49,s>0?red:navy)
      cyl(brush,0,.212,0,.023,.018,.096,gold)
      cyl(brush,0,.297,0,.013,.022,.075,s>0?walnut:'#315f72')
    }
    for(const x of [-.175,.092])box(lid,x,.168+x*.09,.084,.031,.193,.014,terracotta)
  }

  if(i===3){
    // Jo. Two muddy paw prints lead up to a firmly anchored cup.
    const teal='#2e767c', wood='#e3a85e', steel='#8197a9'
    for(const s of sides){
      const x=.33*s
      box(g,x,.175,-.138,.062,.35,.041,teal)
      box(g,x,.312,0,.066,.044,.31,teal)
      box(g,x,.176,-.008,.044,.326,.049,teal).rotation.x=.719
      for(const y of [.044,.256])disc(g,x,y,-.115,.011,.012,shine)
    }
    box(g,0,.36,0,.926,.069,.36,oak)
    box(g,0,.399,0,.957,.037,.384,wood)
    box(g,0,.439,-.162,.928,.056,.036,oak)
    for(const s of sides)for(const z of [-.1,.115])cyl(g,s*.33,.418,z,.008,.008,.002,bronze)
    for(const [x,z,a] of [[-.307,.063,1.17],[-.126,-.025,1.77]]){
      const paw=group(g,x,.418,z)
      paw.rotation.y=a
      ball(paw,0,0,-.02,.039,.0012,.028,walnut)
      for(const j of [-1.5,-.5,.5,1.5])ball(paw,.029*j,0,.049-.014*j*j,.012,.001,.018,walnut)
    }
    const cup=group(g,.237,.418,.086)
    const cherry='#e44235'
    const profile=[[0,0],[.081,0],[.081,.02],[.107,.155],[.11,.214],[.101,.214],[.098,.156],[.072,.021],[0,.021]]
    part(cup,0,0,0,cherry,(geo,c)=>geo.lathe(profile,24,{c}))
    flatRing(cup,0,.215,0,.108,.009,cream)
    for(let j=0;j<3;j++)flatRing(cup,0,.144-j*.015,0,.105-j*.003,.004,j===0?cream:'#c6362f')
    flatRing(cup,0,.012,0,.081,.004,'#bd2929')
    cyl(cup,0,.025,0,.028,.028,.008,steel)
    for(const angle of [0,pi/2])box(cup,0,.03,0,.032,.003,.006,navy).rotation.y=angle
    cyl(cup,0,-.15,0,.015,.015,.128,steel)
    for(let j=0;j<6;j++)flatRing(cup,0,-.158-.009*j,0,.015,.003,navy)
    cyl(cup,0,-.104,0,.047,.047,.031,steel)
    cyl(cup,0,-.115,0,.034,.034,.033,navy,6)
  }

  if(i===4){
    // Nils. Two slightly divergent needles share the HIGH index.
    for(const [y,t,b,h,c] of [
      [.034,.295,.304,.068,navy],[.078,.26,.292,.024,gold],[.125,.158,.248,.078,navy],
      [.181,.105,.158,.045,gold],[.262,.086,.114,.121,navy],[.322,.099,.098,.042,shine],
      [.725,.061,.083,.79,navy],[1.093,.09,.085,.062,gold],[1.155,.152,.082,.094,navy]
    ]) cyl(g,0,y,0,t,b,h,c)
    for(let j=0;j<3;j++)flatRing(g,0,.401+.044*j,0,.08,.012,gold)
    const face=group(g,0,1.55,0)
    disc(face,0,0,0,.408,.205,bronze)
    disc(face,0,0,.076,.418,.104,gold)
    disc(face,0,0,.135,.377,.023,navy)
    disc(face,0,0,.15,.34,.014,cream)
    ring(face,0,0,.14,.394,.022,shine)
    ring(face,0,0,.159,.334,.008,bronze)
    ring(face,0,0,.159,.273,.003,gold)
    for(let j=0;j<48;j++){
      const tick=group(face)
      tick.rotation.z=j*pi/24
      box(tick,0,.304,.161,j%4?.006:.013,j%4?.024:.042,.007,navy)
      if(j%6===3)disc(tick,0,.359,.15,.01,.009,shine)
    }
    label(face,'HIGH',0,.212,.166,.241,.088,navy)
    label(face,'LOW',0,-.211,.166,.188,.062,navy)
    for(const s of sides)star(face,s*.205,0,.166,.031,bronze)
    for(const y of [-.092,-.133]){
      path(face,Array.from({length:17},(_,n)=>[(n-8)*.018,y+.012*Math.cos(n*pi/3),.167]),.008,'#2b8196')
    }
    for(const [angle,len,c,z] of [[.16,.167,navy,.187],[-.18,.142,red,.205]]){
      const hand=group(face,0,0,z)
      hand.rotation.z=angle
      box(hand,0,(len-.072)/2,0,.019,len+.024,.012,c)
      cyl(hand,0,len-.026,0,0,.029,.052,c)
    }
    disc(face,0,0,.217,.034,.023,bronze)
    disc(face,0,0,.231,.023,.015,shine)
    cyl(face,0,.419,0,.064,.064,.048,gold)
    ring(face,0,.495,0,.067,.015,gold)
  }

  if(i===5){
    // Lottie & Sal. One small pair is tied together by the laces.
    const maple='#e9ac60', maple2='#da9248', blue='#215176'
    for(const s of sides){
      for(const j of sides){
        const leg=group(g,s*.665,.226,j*.145)
        leg.rotation.x=-j*.17
        box(leg,0,0,0,.076,.433,.066,navy)
        box(leg,0,-.212,0,.083,.036,.078,bronze)
      }
      box(g,s*.665,.415,0,.086,.046,.455,navy)
      box(g,s*.665,.555,-.189,.064,.548,.05,navy).rotation.x=-.127
      box(g,s*.665,.14,0,.061,.047,.314,navy)
    }
    for(let j=-1;j<=1;j++)box(g,0,.466,j*.15,1.595,.067,.144,j===0?maple2:maple)
    box(g,0,.748,-.175,1.59,.2,.058,maple).rotation.x=-.127
    for(const s of sides){
      for(const y of [.695,.799])disc(g,s*.665,y,-.137,.013,.018,bronze)
      box(g,0,.748+.062*s,-.143-.008*s,1.575,.013,.01,red)
    }
    disc(g,0,.748,-.121,.128,.044,red)
    ring(g,0,.748,-.095,.109,.006,cream)
    label(g,'6',0,.748,-.09,.137,.179,cream)
    for(const s of sides)star(g,s*.201,.748,-.128,.032,red)
    for(const [x,z,a,c,size] of [[-.454,.132,-.12,red,.91],[-.229,.127,.15,blue,.91],[.118,.142,-.16,blue,1.07],[.406,.162,.5,red,1.07]]){
      const shoe=group(g,x,0,z)
      shoe.scale.setScalar(size)
      shoe.rotation.y=a
      const other=c===red?blue:red
      ball(shoe,0,.026,0,.095,.028,.198,dark)
      ball(shoe,0,.047,0,.096,.023,.195,cream)
      ball(shoe,0,.079,.059,.093,.059,.137,c)
      ball(shoe,0,.106,-.061,.089,.093,.121,other)
      ball(shoe,0,.164,-.09,.082,.052,.084,other)
      const rim=ring(shoe,0,.198,-.094,.057,.011,cream)
      rim.rotation.x=pi/2
      rim.scale.y=1.13
      ball(shoe,0,.201,-.094,.051,.008,.058,dark)
      for(const s of sides) {
        path(shoe,[[s*.088,.056,.071],[s*.084,.113,.039],[s*.053,.169,-.019]],.012,cream)
      }
      for(let j=0;j<4;j++){
        const y=.183-j*.015,z=-.011+j*.028
        path(shoe,[[-.043,y-.007,z],[0,y+.007,z+.003],[.043,y-.007,z]],.007,cream)
      }
    }
    path(g,[[-.45,.147,.149],[-.387,.185,.189],[-.34,.155,.227],[-.294,.174,.186],[-.228,.152,.148]],.009,cream)
    for(const s of sides)path(g,[[-.34,.155,.227],[-.34+s*.074,.208,.232],[-.34+s*.08,.158,.244],[-.34,.155,.227],[-.34+s*.024,.073,.258]],.008,cream)
  }
  return g
}

// Minna through Remy.
function giftsB(i) {
  const g=group(null), pi=Math.PI, sides=[-1,1]
  const gold='#efb443', glint='#ffda7b', bronze='#ad6527', wine='#84233e',
    oak='#a95629', wood='#67322a', dark='#3d2024', ink='#23222d', steel='#9da6b3',
    linen='#fff9e9', china='#fffdfa'
  const rim=(p,x,y,z,r,t,c)=>{ ring(p,x,y,z,r,t,c).rotation.x=pi/2 }
  // Stack turned wood or metal sections from the bottom up.
  function turned(p,x,y,z,steps) {
    for (const [height,base,top,c] of steps){
      cyl(p,x,y+height/2,z,top,base,height,c)
      y+=height
    }
  }
  function cutlery(p,d) {
    for(const s of sides) {
      const x=s*d
      ball(p,x,.008,.084,.014,.007,.078,gold)
      rod(p,[x,.01,.086],[x,.01,-.08],.006,bronze)
      if(s>0) box(p,x-.006,.011,-.086,.026,.009,.132,gold)
      else {
        box(p,x,.01,-.078,.039,.01,.045,gold)
        for(const j of [-3,-1,1,3]) box(p,x+j*.0055,.01,-.119,.006,.008,.052,gold)
      }
    }
  }
  function goblet(p,x,z) {
    turned(p,x,0,z,[[.01,.048,.027,bronze],[.095,.009,.007,gold],
      [.031,.018,.052,wine],[.081,.052,.066,'#b53756']])
    rim(p,x,.217,z,.063,.005,glint)
    cyl(p,x,.217,z,.059,.059,.001,'#671938')
    ball(p,x-.02,.171,z+.051,.008,.029,.006,'#fc9193').rotation.x=.19
  }
  if(i===6) {
    // Linen over a narrow walnut table. The blank side of the tent faces the room.
    for(const x of [-.336,.336]) for(const z of [-.223,.223])
      turned(g,x,0,z,[[.032,.033,.039,dark],[.016,.038,.032,gold],[.34,.024,.045,wood],
        [.067,.054,.053,oak],[.017,.055,.055,bronze],[.24,.043,.043,wood]])
    box(g,0,.692,0,.83,.112,.6,wood)
    const p=group(g,0,.765,0)
    box(p,0,-.018,0,.872,.036,.652,china)
    for(const s of sides) {
      box(p,0,-.125,s*.321,.872,.238,.013,china)
      box(p,s*.429,-.125,0,.014,.238,.631,linen)
      for(const y of [-.201,-.221]) {
        box(p,0,y,s*.328,.872,.009,.003,wine)
        box(p,s*.437,y,0,.002,.009,.642,wine)
      }
      for(const j of sides) {
        const fold=box(p,s*.413,-.143,j*.327,.061,.27,.018,linen)
        fold.rotation.set(-j*.072,j*s*.45,s*.15)
      }
    }
    const place=group(p,0,0,.058)
    cutlery(place,.239)
    turned(place,0,0,0,[[.031,.141,.195,wine],[.009,.195,.195,gold],
      [.016,.151,.176,china],[.007,.176,.176,wine],[.006,.17,.17,china]])
    rim(place,0,.07,0,.117,.004,gold)
    const napkin=group(place,0,.084,0)
    napkin.rotation.y=-.37
    box(napkin,0,0,0,.086,.029,.205,wine)
    box(napkin,-.008,.017,0,.055,.009,.204,'#af3551')
    box(napkin,0,.021,0,.09,.014,.032,gold)
    goblet(p,.287,-.186)
    const card=group(p,-.09,0,-.216)
    for(const s of sides) {
      const flap=group(card,0,.055,s*.025)
      flap.rotation.x=-s*.427
      box(flap,0,0,0,.225,.121,.005,'#ffdda0')
      for(const y of [-.047,.047]) box(flap,0,y,s*.003,.205,.005,.001,bronze)
      if(s===-1) label(flap,'M. Vale',0,0,-.004,.188,.061,wine).rotation.y=pi
    }
  } else if(i===7) {
    // The two banks of numbered boxes stop short of each other.
    for(const x of [-.44,.44]) for(const z of [-.155,.155]) {
      ball(g,x,.045,z,.061,.045,.06,wood)
      cyl(g,x,.078,z,.057,.053,.022,bronze)
    }
    box(g,0,.117,0,1.072,.075,.488,wood)
    box(g,0,.161,0,1.025,.015,.452,gold)
    box(g,0,.513,-.196,1,.72,.036,dark)
    for(const x of [-.478,.478]){
      box(g,x,.513,0,.052,.709,.427,wood)
      box(g,x,.513,.216,.028,.654,.009,oak)
      box(g,x,.513,.222,.005,.638,.006,gold)
      box(g,x,.513,0,.069,.63,.358,'#84412a')
    }
    for(const x of [-.25,.25]) {
      box(g,x,.265,.011,.482,.185,.416,oak)
      box(g,x,.266,.222,.43,.128,.018,wood)
      for(const offset of [-.09,.09]) ball(g,x+offset,.266,.245,.023,.022,.023,gold)
      rod(g,[x-.09,.266,.251],[x+.09,.266,.251],.013,bronze)
    }
    for(let r=0;r<2;r++) {
      const y=.39+r*.224
      box(g,0,y,0,.934,.072,.45,oak)
      for(const x of [-.233,.233]) box(g,x,y+.118,0,.022,.17,.411,wood)
      if(r) for(const x of [-.017,.017]) box(g,x,y+.118,0,.018,.17,.411,wood)
      else box(g,0,y+.118,0,.024,.17,.411,wood)
      for(let j=0;j<4;j++) {
        const x=(j-1.5)*.226
        box(g,x,y,.228,.135,.057,.008,gold)
        label(g,String(10+r*4+j+(r&&j>=2?1:0)),x,y,.234,.085,.053,dark)
        if((r+j)%3===1) continue
        const letter=group(g,x,y+.043,.088)
        letter.rotation.y=(j-1.6)*.11
        for(let k=0;k<1+(j%3);k++) box(letter,0,k*.018,0,.168,.015,.183,[linen,'#eab772','#afc9cd'][k])
      }
    }
    box(g,0,.723,.142,.009,.126,.216,'#ffe8b4')
    box(g,0,.851,0,1.031,.049,.464,wood)
    box(g,0,.882,0,1.055,.015,.48,gold)
    box(g,0,.915,0,1.097,.055,.513,'#8a4427')
    const bell=group(g,0,.942,0)
    turned(bell,0,0,0,[[.034,.177,.167,ink],[.011,.165,.166,bronze],[.027,.159,.137,dark]])
    ball(bell,0,.076,0,.147,.119,.147,gold)
    rim(bell,0,.081,0,.146,.009,glint)
    cyl(bell,0,.204,0,.014,.014,.058,bronze)
    cyl(bell,0,.232,0,.053,.041,.024,gold)
  } else if(i===8) {
    for(let j=0;j<3;j++){
      const p=group(g)
      p.rotation.y=1.534+j*pi*2/3
      const leg=group(p,0,.024,.454)
      leg.rotation.x=-.32
      box(leg,0,.562,0,.061,1.169,.063,'#ac5a2d')
      for(const x of [-.041,.041]) box(leg,x,.797,0,.026,.713,.069,'#dc8a41')
      for(const y of [.041,.481,1.087]) box(leg,0,y,0,.121,.055,.078,y===.481?gold:ink)
      ball(leg,0,.478,.046,.013,.013,.008,ink)
      if(j===0){
        const coil=[[.012,1.327,.154],[.178,1.29,.131],[.136,1.03,.094],[0,.935,.084]]
        for(let k=1;k<=76;k++) coil.push([.09*Math.sin(k*.331),.935-k*.007,.084*Math.cos(k*.331)])
        coil.push([-.037,.289,.085],[-.047,.211,.083])
        path(leg,coil,.012,'#25232b')
        ball(leg,-.047,.174,.083,.034,.072,.034,ink)
      }
    }
    turned(g,0,1.07,0,[[.045,.146,.146,ink],[.021,.137,.137,gold],[.061,.072,.072,steel]])
    const p=group(g,0,1.323,0)
    box(p,0,0,0,.833,.278,.219,ink)
    box(p,0,0,.112,.798,.218,.013,'#14141e')
    for(const s of sides) {
      box(p,s*.37,0,.109,.088,.258,.067,'#353542')
      box(p,0,s*.136,0,.838,.025,.226,'#555562')
      cyl(p,.323*s,.17,0,.046,.046,.044,steel)
      cyl(p,.323*s,.196,0,.04,.04,.013,ink)
    }
    box(p,-.102,.182,0,.152,.067,.143,ink)
    box(p,-.102,.182,.074,.113,.044,.012,'#7bbcc8')
    ball(p,.27,.054,.12,.021,.021,.012,'#f0392a')
    const lens=group(p,0,0,.113)
    lens.rotation.x=pi/2
    turned(lens,0,0,0,[[.045,.148,.148,'#424252'],[.057,.139,.122,ink],
      [.019,.131,.131,gold],[.053,.135,.135,'#383540'],[.023,.127,.127,ink],
      [.007,.107,.107,steel],[.009,.097,.097,'#13283d']])
    ball(lens,0,.207,0,.078,.018,.078,'#28647c')
    ball(lens,-.031,.222,.028,.026,.007,.02,'#b5e2ee')
  }
  if(i===9) {
    // Tailor's dummy, in a peacock dinner jacket with a basted right sleeve.
    const jacket='#1c5c69', satin='#143445', thread='#eed6a5'
    turned(g,0,0,0,[[.03,.235,.235,dark],[.044,.231,.149,wood],[.018,.145,.134,gold],
      [.042,.121,.06,wood],[.065,.057,.054,oak],[.023,.062,.062,bronze],
      [.397,.028,.028,wood],[.014,.043,.043,gold],[.084,.041,.085,wood]])
    ball(g,0,.692,0,.103,.08,.103,wood)
    const body=group(g,0,.72,0)
    const profile=[[0,.227,.147],[.072,.222,.142],[.291,.181,.122],
      [.495,.238,.162],[.622,.244,.132],[.683,.116,.099],[.704,.084,.087]]
    // The bust narrows independently in width and depth.
    part(body,0,0,0,jacket,(geo,c)=>{
      const rows=profile.map(([y,x,z],i)=>Array.from({length:21},(_,j)=>{
        const a=j*pi/10
        return {p:[x*Math.cos(a),y,z*Math.sin(a)],c:i===6?mul(lin(thread),CLAY):c}
      }))
      geo.net(rows,{face:[1,0,0]})
    })
    turned(body,0,.66,0,[[.163,.079,.064,thread],[.018,.075,.075,wood],[.012,.069,.069,gold]])
    ball(body,0,.873,0,.041,.039,.041,wood)
    // Sewn panels lie over the torso, following its curved front.
    function panel(points,color){
      part(body,0,0,0,color,(geo,c)=>{
        for(let j=2;j<points.length;j++)geo.tri(points[0],points[j-1],points[j],{c,face:[0,0,1]})
      })
    }
    for(const s of sides) {
      const arm=group(body,.232*s,.574,0)
      arm.rotation.z=s*.142
      arm.rotation.x=-.07
      ball(arm,0,0,0,.087,.088,.095,jacket)
      cyl(arm,0,-.266,0,.089,.066,.536,jacket)
      cyl(arm,0,-.542,0,.068,.068,.034,satin)
      cyl(arm,0,-.565,0,.058,.058,.018,thread)
      for(let n=0;n<3;n++) ball(arm,.029*s,-.504+.028*n,.061,.01,.01,.009,gold)
      if(s===-1) {
        for(let n=0;n<6;n++) {
          const a=[.03,-.032-.062*n,.09-.003*n]
          rod(arm,a,[-.035,a[1]-.024,a[2]-.004],.003,glint)
          ball(arm,...a,.016,.016,.016,[wine,gold,linen][n%3])
        }
      }
      panel([[0,.319,.159],[.047*s,.496,.183],[0,.496,.185]],thread)
      panel([[0,.496,.185],[.047*s,.496,.183],[.076*s,.685,.116],[0,.685,.138]],thread)
      panel([[.042*s,.486,.186],[.073*s,.697,.113],[.162*s,.644,.121],
             [.119*s,.599,.152],[.186*s,.601,.122],[.012*s,.292,.159],[0,.324,.16]],satin)
      path(body,[[.076*s,.693,.115],[.061*s,.606,.148],[.045*s,.493,.188],[0,.312,.162]],.004,'#498994')
      if(s>0) ball(body,.122,.159,.104,.079,.076,.065,'#246678')
      const lip=box(body,s*.124,.217,s>0?.184:.101,.145,.036,.018,satin)
      lip.rotation.y=s*.421
      lip.rotation.z=s*.056
    }
    for(const y of [.276,.196])ball(body,0,y,.13,.017,.017,.009,gold)
    path(body,[[0,.178,.134],[0,.115,.143],[-.013,0,.148]],.004,satin)
  }
  if(i===10) {
    // Flatwoven runner. A pair of transverse finish stripes and a tiny appliqué.
    const red='#c44835', edge='#81333b', ivory='#fff6db', leaf='#40844c', green='#1a5c39'
    box(g,0,.015,0,.87,.03,2.18,red)
    for(let k=0;k<86;k++) box(g,0,.031,-1.073+k*.025,.86,.003,.007,k%2?'#ce5637':'#b43e32')
    for(const s of sides) {
      for(let k=0;k<32;k++) {
        const x=(k-15.5)*.026
        rod(g,[x,.013,s*1.067],[x+.006*Math.sin(k),.012,s*(1.182+.01*Math.cos(k))],.01,ivory)
      }
      box(g,0,.033,s*1.054,.87,.009,.07,edge)
      box(g,s*.405,.034,0,.061,.009,2.18,edge)
      for(let k=0;k<31;k++) {
        const stitch=box(g,s*.405,.04,(k-15)*.07,.012,.005,.041,glint)
        stitch.rotation.y=s*.55
      }
      box(g,s*.361,.036,0,.011,.007,2.04,glint)
      box(g,0,.039,-.385+s*.083,.745,.01,.092,ivory)
    }
    for(let j=0;j<12;j++) box(g,0,.034,j*.17-.947,.015,.006,.102,glint)
    const tote=group(g,.184,.046,-.718)
    box(tote,0,0,0,.236,.016,.234,green)
    box(tote,0,.012,0,.21,.01,.204,leaf)
    for(const s of sides) {
      box(tote,.068*s,.02,0,.015,.009,.2,'#7fb154')
      for(let k=0;k<7;k++) box(tote,.107*s,.019,.032*k-.096,.009,.008,.017,ivory)
    }
    path(tote,[[-.068,.014,-.106],[-.052,.014,-.185],[0,.014,-.204],[.052,.014,-.185],[.068,.014,-.106]],.017,green)
  }
  if(i===11) {
    const red='#b63837', black='#25202d'
    turned(g,0,0,0,[[.035,.264,.264,black],[.04,.259,.154,'#44303a'],[.013,.155,.15,gold],
      [.061,.12,.05,black],[.418,.044,.044,black],[.021,.063,.063,gold],
      [.071,.064,.19,black],[.021,.199,.199,black],[.039,.408,.408,wine],
      [.011,.414,.414,gold],[.024,.416,.416,red]])
    const p=group(g,0,.753,0)
    rim(p,0,.002,0,.379,.005,glint)
    cutlery(p,.242)
    goblet(p,.225,-.219)
    const number=group(p,-.294,0,-.121)
    cyl(number,0,.009,0,.035,.05,.018,bronze)
    cyl(number,0,.138,0,.008,.008,.265,gold)
    box(number,0,.275,0,.138,.15,.018,china)
    label(number,'9',0,.275,.011,.108,.136,black)
    const phones=group(p,0,.103,.066)
    const arch=[]
    for(let j=0;j<=18;j++) {
      const a=j*pi/18
      arch.push([.168*Math.cos(a),.047+.186*Math.sin(a),0])
    }
    path(phones,arch,.025,gold)
    path(phones,arch.slice(4,15).map(([x,y])=>[x,y-.02,0]),.026,black)
    for(const s of sides) {
      const e=group(phones,.134*s,0,0)
      e.rotation.z=-s*.166
      e.rotation.y=-s*.26
      ball(e,-s*.044,0,0,.047,.095,.094,black)
      ring(e,-s*.062,0,0,.061,.029,'#393443').rotation.y=pi/2
      const outer=group(e)
      outer.rotation.z=-s*pi/2
      turned(outer,0,-.025,0,[[.025,.088,.096,bronze],[.044,.096,.086,gold],[.014,.086,.066,glint],
        [.005,.056,.056,bronze],[.01,.044,.044,gold]])
    }
  }
  return g
}
