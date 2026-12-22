// Static object studies. The jokes are part of the geometry even at the back.
export function giftsA(i, kit) {
  const {T,group,box,ball,rod,cyl,ring,path,label}=kit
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
    const shape=new T.Shape()
    for(let j=0;j<10;j++){
      const u=j*pi/5,l=(j%2?.45:1)*r
      shape[j?'lineTo':'moveTo'](Math.sin(u)*l,Math.cos(u)*l)
    }
    shape.closePath()
    const m=new T.Mesh(new T.ShapeGeometry(shape),new T.MeshStandardMaterial({color:c,side:T.DoubleSide}))
    m.position.set(x,y,z)
    p.add(m)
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
      box(g,x,.18,-.138,.062,.342,.041,teal)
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
    const shell=new T.Mesh(new T.LatheGeometry(profile.map(([x,y])=>new T.Vector2(x,y)),40),new T.MeshStandardMaterial({color:cherry}))
    shell.castShadow=shell.receiveShadow=true
    cup.add(shell)
    flatRing(cup,0,.215,0,.108,.009,cream)
    for(let j=0;j<3;j++)flatRing(cup,0,.144-j*.015,0,.105-j*.003,.004,j===0?cream:'#c6362f')
    flatRing(cup,0,.012,0,.081,.004,'#bd2929')
    cyl(cup,0,.025,0,.028,.028,.008,steel)
    for(const angle of [0,pi/2])box(cup,0,.03,0,.032,.003,.006,navy).rotation.y=angle
    cyl(cup,0,-.15,0,.015,.015,.128,steel)
    for(let j=0;j<6;j++)flatRing(cup,0,-.158-.009*j,0,.015,.003,navy)
    cyl(cup,0,-.104,0,.047,.047,.031,steel)
    const nut=new T.Mesh(new T.CylinderGeometry(.034,.034,.033,6),new T.MeshStandardMaterial({color:navy}))
    nut.position.y=-.115
    cup.add(nut)
    g.rotation.y=.12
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
    g.rotation.y=.24
    g.rotateOnWorldAxis(new T.Vector3(1,0,-.53).normalize(),-.117)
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
    g.rotation.y=.144
    g.rotateOnWorldAxis(new T.Vector3(1,0,-.53).normalize(),-.105)
  }
  return g
}
