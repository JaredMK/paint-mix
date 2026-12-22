const fs=require('fs'),data=require('./data.cjs'),{visits,terms}=require('./rules.cjs')
const rows=items=>items.map(([h,t])=>'- **'+h+'** — '+t).join('\n')
const gifts=i=>i?'gift'+i:'object0'
const intro=`# Perfect Palette · Special guests

Design studies for [Perfect Palette](https://github.com/JaredMK/paint-mix) at **pm-v235**. Read [the project notes](https://github.com/JaredMK/paint-mix/blob/main/docs/PROJECT_NOTES.md) first. These are proposed designs and static scenes. They are not in the live game.

[Illustrated PDF](Perfect-Palette-Guests.pdf) · [All 12 gifts](Perfect-Palette-Gifts.jpg) · [Cast](Perfect-Palette-Cast.jpg) · [Five screens](Perfect-Palette-Screens.png) · [Offline copy](Perfect-Palette-Guests.html) · [Writing and scripts](Perfect-Palette-Claude.md)

## Player experience

Ordinary visitors keep their seven personalities, behavior and dialogue. Unmet special guests appear in the book as silhouettes with a clue. Kit, Jo, Nils and the bowling partners can all arrive through First paintings alone.

The first signature brings a gift unavailable in the store. Place it or keep it. Three more entries follow on the same page, in order, with dates. Scroll if needed. Lottie and Sal share a page and sign in different hands.

Vera counts four letters in Anna. Artie prints ZAMROA instead of ZAMORA on his sister’s posters. The typo is intentional. Kit’s mother is moving to a smaller apartment. Nils mistakes the lighthouse beam for a signal to the sun. Keep his confidence.

## Return visits

${rows(visits)}

## What each guest pays

${rows(terms)}

| Guest | Request | Covered up to | Tip |
|---|---|---:|---:|
${data.map(g=>'| '+g.name+' | '+g.task+' | '+g.cost+' | +'+g.pay+' |').join('\n')}
| **Total drops** | | **900** | **+505** |

Remy buys the 500-drop tile for Abstract Art, then leaves 150 drops. If you already own the tile in that room, he only pays the 150. Either way your balance goes up by 150.

## The gifts

![Twelve modeled gifts](Perfect-Palette-Gifts.jpg)

Shown at different scales for readability. Each guest has a full-size gift study below.

## Character sheets

`
const sheets=data.map((g,i)=>`### ${i+1}. ${g.name}

![${g.name} and ordinary visitors](out/card${i}.jpg)

[Hall view](out/hall${i}.png) · [Portrait](out/pose${i}.png) · [Gift study](out/${gifts(i)}.png)

${g.bio}

${g.look} Handwriting study uses ${g.font}${i===5?' and comic-neue':''}.

**Clue** — ${g.hint}

**Arrival** — ${g.art} in ${g.room}.

${g.entries.map((v,j)=>'**'+(j?'Return '+j:'First entry')+'**\n\n> '+v.replaceAll('\n','\n>\n> ')).join('\n\n')}

**Exclusive gift** — ${g.gift} (${g.slot.toLowerCase()}). ${g.item}

**Request · +${g.pay} drops** — ${g.task}. ${g.cost?'Guest covers up to '+g.cost+' drops.':'Hanging is free.'}

> ${g.ask.replaceAll('\n','\n>\n> ')}`).join('\n\n')
const captions=['Three signatures and three clues on the first spread.','All four visits are visible together.','Tap Vera to replace the walking controls with a guest book link at the bottom. The painting stays clear. Close the link or start walking to restore the usual controls.','Vera covers the 50-drop bench and pays 30 more when you place it. If you own one, the first row reads “Bench owned” and the tip stays +30.','The stool is a first-visit gift independent of the request.']
const file=intro+sheets+'\n\n## Five screens\n\n'+['Guest book','Vera’s page','Vera in Masterpieces','Request','Gift arriving'].map((s,i)=>'### '+(i+1)+'. '+s+'\n\n!['+s+'](out/ui'+i+'.png)\n\n'+captions[i]).join('\n\n')+'\n\n## The 13 cuts\n\n'+require('./cut.cjs').map(([n,p,r],i)=>(i+1)+'. **'+n+'** — '+p+' '+r).join('\n')+`

## Scope

Custom ceiling colors, free placement outside décor slots and rewriting labels would require new controls. All twelve requests use existing actions. The guest system, including sponsorship, still needs implementation.

The 12 static gift models use separate studio lighting. In-room placement and collisions remain untested. The guest studies use the game’s hall and ordinary visitors in Chromium. They have no walk rig. Performance on iPhone remains untested.

See [the source guide](source/README.md) for reproduction steps.
`
fs.writeFileSync('../README.md',file)
const scripts=['.', 'models'].flatMap(folder=>fs.readdirSync(folder).filter(f=>/\.[cm]?js$/.test(f)&&!['handoff.cjs','print.cjs'].includes(f)).sort().map(f=>folder==='.'?f:'models/'+f))
const full=file+'\n## Design source files\n\n'+scripts.map(f=>'### source/'+f+'\n\n```javascript\n'+fs.readFileSync(f,'utf8').trimEnd()+'\n```').join('\n\n')
fs.writeFileSync('../Perfect-Palette-Claude.md',full+'\n')
