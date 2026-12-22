// Still-life studies for Minna through Remy. Dimensions are in meters.
export function giftsB(i, kit) {
  const {T,group,box,ball,rod,cyl,ring,path,label}=kit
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
    g.rotation.set(.25,.487,0,"YXZ")
    g.rotateY(-.46)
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
    g.rotation.y=.205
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
    for(let j=1;j<profile.length;j++) {
      const [y,x,z]=profile[j-1], [yt,xt,zt]=profile[j]
      const a=cyl(body,0,(y+yt)/2,0,xt,x,yt-y,j===6?thread:jacket)
      const attr=a.geometry.attributes.position
      for(let k=0;k<attr.count;k++)
        attr.setZ(k,attr.getZ(k)*(attr.getY(k)>0?zt/xt:z/x))
      a.geometry.computeVertexNormals()
    }
    turned(body,0,.66,0,[[.163,.079,.064,thread],[.018,.075,.075,wood],[.012,.069,.069,gold]])
    ball(body,0,.873,0,.041,.039,.041,wood)
    // Sewn panels lie over the torso, following its curved front.
    function panel(points,color){
      const geom=new T.BufferGeometry()
      geom.setAttribute('position',new T.Float32BufferAttribute(points.flat(),3))
      const index=[]
      for(let t=2;t<points.length;t++)index.push(0,t-1,t)
      geom.setIndex(index)
      geom.computeVertexNormals()
      const m=new T.Mesh(geom,new T.MeshStandardMaterial({color,side:T.DoubleSide}))
      m.castShadow=m.receiveShadow=true
      body.add(m)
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
    g.rotation.y=.203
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
    // Lay the weave toward the camera for this overhead study.
    g.rotation.set(.53,.487,0,'YXZ')
    g.rotateY(-.55)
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
    g.rotation.y=.109
  }
  return g
}
