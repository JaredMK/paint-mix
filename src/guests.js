// Append only. The guest index also identifies their portrait, gift and visits in older saves.
export const GUESTS = [
  {
    ex: "masters",
    trigger: "ms-whistler",
    kind: "piece",
    target: "bench_oak",
    name: "Vera I. Saye",
    room: "Masterpieces",
    art: "Whistler’s Mother",
    hint: "The woman in the chair had a name.",
    font: "edu-nsw-act-foundation",
    bg: "#f4d7c7",
    ink: "#273865",
    entries: ["Anna. Four letters. You had room.","The college is showing six of me on Friday. I spelled Saye twice for the man with the clipboard.","Seated Woman. Seated Woman. Study. Figure. Seated Woman. Blue.","I had six return address labels in my purse. I cut off the addresses."],
    near: {
      "ms-mona": "Lisa. First name only, and the whole world knows who you mean.",
      "vg-straw": "He painted himself because he couldn’t pay a model. I’d have done Tuesdays.",
      "eg-fayum": "Woman in Red. So nobody asked her, either."
    },
    gift: "Vera’s folding stool",
    item: "A canvas seat on crossed wooden legs. V.I.S. is written underneath in permanent marker.",
    slot: "Corner",
    ask: "An oak bench in here, please. I’d like to see someone else sit for a change.",
    task: "Place an Oak bench in Masterpieces",
    pay: 30
  },
  {
    ex: "posters",
    trigger: "ps-glace",
    kind: "hang",
    target: "ps-avril",
    name: "Artie Zamora",
    room: "Poster Art",
    art: "Palais de Glace",
    hint: "A Paris ice rink had a lot of advertising.",
    font: "patrick-hand",
    bg: "#cdddf5",
    ink: "#24232a",
    entries: ["AT 25 MPH ALL YOU GET IS “PALAIS.” LOUSY POSTER.","MY SISTER’S NAME IN SIX-INCH TYPE. LUCY ZAMROA.\nSHE SAW IT ON THE BUS. I’VE GOT 600 OF THESE.","SOLD OUT. 86 PAID. 14 FAMILY. ONE MAN WHO THOUGHT IT WAS A DANCE.","She lost in the first round. On the drive home she made me stop at every telephone pole so she could see her name."],
    near: {
      "ps-divan": "THAT’S JANE AVRIL IN THE BLACK DRESS. CLUB GETS ITS NAME IN BIG LETTERS. SHE GETS NOTHING.",
      "ps-bruant": "BIG HAT. RED SCARF. NAME LIKE A STOREFRONT. THIS GUY GOT IT.",
      "ps-goulue": "MOULIN ROUGE THREE TIMES. LA GOULUE ONCE. SHE WAS THE ONE KICKING.",
      "ps-saxo": "SAME GUY WHO DID THE SKATER. LAMP OIL THIS TIME. YOU COULD READ IT FROM THE BUS."
    },
    gift: "Box office",
    item: "A narrow ticket counter with a brass cash drawer, a punch and a roll of faded pink tickets.",
    slot: "Side wall",
    ask: "Put up Jane Avril. I want to see how much room he gave her name.",
    task: "Hang Jane Avril in Poster Art",
    pay: 25
  },
  {
    ex: "first",
    trigger: "flowers",
    kind: "open",
    target: "vangogh",
    name: "Kit Navarro",
    room: "First paintings",
    art: "Sunflowers",
    hint: "Three sunflowers and a cup of tea.",
    font: "handlee",
    bg: "#fae3aa",
    ink: "#374b82",
    entries: ["ours has a cup too. did van gogh ever put the cup on the left? i have to know before my brother gets here.","we took it out of the frame. there’s a tiny 14 inside one of the petals.","mom painted it in 1978. she says the yellow dried up before she got to the last flower.","we had a copy made so we could each have one. my brother sent it back. they’d filled in the 14."],
    near: {
      "vg-sunflowers": "no cup. i looked twice. my brother’s going to say that proves something.",
      "vg-irises": "white jug. no cup. i’m going through all of them.",
      "vg-roses": "still no cup. mom painted roses too but she gave those to the dentist.",
      "kl-sunflowers": "wrong artist. i got excited in the doorway."
    },
    gift: "Paint box No. 14",
    item: "An open paint box on a wooden stand. Two stiff brushes, rows of numbered pots and a gap where the yellow goes.",
    slot: "Corner",
    ask: "could you open the van gogh room? there’s something i’d like to check before we get an appraiser involved.",
    task: "Open the Van Gogh exhibit",
    pay: 75
  },
  {
    ex: "first",
    trigger: "cat",
    kind: "hang",
    target: "fruit",
    name: "Jo Bell",
    room: "First paintings",
    art: "Window cat",
    hint: "That flowerpot is one paw from the edge.",
    font: "indie-flower",
    bg: "#c9e3eb",
    ink: "#27469b",
    entries: ["How long did the pot stay up after you finished?","I put a plastic cup by Dennis. He left it there all day.","Dad said use the same butter dish. We can’t, Dad.","He pushed the cup off. I was holding it."],
    near: {
      "ps-bodin": "Two of them. I’d have no cups left.",
      "uk-cat": "There’s a bowl right there on the sill and he’s looking out the window. What did they do differently?",
      "an-girlcat": "She’s got him with both arms. That’s the only way to save the cups.",
      "an-kittens": "There’s a bowl right behind him and he’s chasing the small stuff. Give it a minute.",
      "an-chatnoir": "Dennis sits like that when something’s already on the floor."
    },
    gift: "Dennis’s windowsill",
    item: "A low wooden shelf with a plastic cup screwed down through the bottom.",
    slot: "Side wall",
    ask: "Can I see the fruit bowl? I need to know how far the grapes are from the edge.",
    task: "Hang Fruit bowl in First paintings",
    pay: 15
  },
  {
    ex: "first",
    trigger: "light",
    kind: "hang",
    target: "boat",
    name: "Nils Pike",
    room: "First paintings",
    art: "Lighthouse",
    hint: "Red stripes above the rocks at dusk.",
    font: "caveat",
    bg: "#d2e5d0",
    ink: "#285444",
    entries: ["You can date these by counting the red stripes. Same principle as trees.","See how the lamp’s already lit? That’s the signal for the sun to go down. I’ve timed it twice.","Found out why the sea’s darker in oils. Takes longer to dry underneath.","They asked me to do the drive again. This time with a microphone. Apparently the back seat missed quite a bit."],
    near: {
      "reef": "Coral’s mostly lighthouse. One falls in, and it keeps growing.",
      "im-sunrise": "That one’s setting. You can tell by the orange. They come up yellow.",
      "ms-temeraire": "The small boat isn’t pulling. The big one just likes the smoke.",
      "pr-dutchman": "I’ve passed her. Didn’t wave. That’s how you know."
    },
    gift: "Nils’s tide clock",
    item: "A brass dial on a tall post. Both hands point to HIGH.",
    slot: "Corner",
    ask: "Could you find me a sailboat? I’d like to record what the white triangle does.",
    task: "Hang Sailboat in First paintings",
    pay: 20
  },
  {
    ex: "first",
    trigger: "fruit",
    kind: "wall",
    target: "#26386a",
    name: "Lottie & Sal",
    room: "First paintings",
    art: "Fruit bowl",
    hint: "An orange, a pear and a bunch of grapes.",
    font: "gochi-hand",
    bg: "#f4d5cf",
    ink: "#963429",
    entries: ["Lottie · The pear looks better on its own.\nSal · You put me there last year.","Lottie · We sat by height for the team photo.\nSal · She made me take my shoes off.","Lottie · There’s a hand behind my head.\nSal · That one’s mine.","Lottie · We ordered the one where I’m turning around to slap him.\nSal · Two wallets and an eight by ten."],
    near: {
      "kl-kiss": "Lottie · She’s got her eyes shut.\nSal · He’s wearing your mother’s curtains.",
      "ms-arnolfini": "Lottie · He’s holding her hand like it’s a fish.\nSal · Look in the mirror. Somebody walked in.",
      "im-sisters": "Lottie · They both kept their hats on.\nSal · Somebody told them they could."
    },
    gift: "Lane six",
    item: "A maple bench with two pairs of rental shoes beneath it. One pair is still tied together.",
    slot: "Side wall",
    ask: "Lottie · Could we have the walls in Navy for the picture?\nSal · She’s brought both shirts.",
    task: "Paint the walls of First paintings Navy",
    pay: 35
  },
  {
    ex: "oldmasters",
    trigger: "om-milkmaid",
    kind: "wall",
    target: "#e6d8b8",
    name: "Minna Voss",
    room: "Old Masters",
    art: "The Milkmaid",
    hint: "Someone is still pouring the milk.",
    font: "homemade-apple",
    bg: "#e1cde4",
    ink: "#582543",
    entries: ["That bread has been out since yesterday.","I took Mrs. Vale to see the milkmaid. I wanted her to see how little space one needs to make something from scratch.","Mrs. Vale has withdrawn from the supper club. We have a vacancy.","I have filled it with a small table for the wine."],
    near: {
      "om-pitcher": "She opens the window before anyone arrives. Mrs. Vale lights a candle.",
      "ms-pearl": "One earring. Mrs. Vale would have worn the brooch as well."
    },
    gift: "Reserved",
    item: "A single place setting on white linen. The name card faces the wall.",
    slot: "Side wall",
    ask: "Parchment on these walls, if you please. This red does Mrs. Vale a great many favors.",
    task: "Paint the walls of Old Masters Parchment",
    pay: 45
  },
  {
    ex: "impress",
    trigger: "im-bedroom",
    kind: "floor",
    target: "bleach",
    name: "Odell Finch",
    room: "Impressionists",
    art: "The Bedroom",
    hint: "Two chairs, two doors and only one bed.",
    font: "neucha",
    bg: "#d7dfed",
    ink: "#353c52",
    entries: ["2:10 a.m. Found this same picture on a postcard in the side pocket. Somebody circled the left door.","1:35 a.m. The card was addressed to the Lark. No stamp. Under the flap it says, “Leave the case in 16.”","3:00 a.m. Checked the old register. We went straight from 15 to 17 even then.","4:12 a.m. Someone called down for an iron. Said 16. I’m still on the line."],
    near: {
      "ms-starry": "3:20 a.m. Same man who did the bedroom. Whole town in bed and he’s up counting stars. I know the type.",
      "vg-cafe": "12:05 a.m. Somebody left all the tables out. I’d have been spoken to.",
      "vg-cypress": "4:40 a.m. Took it for smoke. Got as far as the extinguisher."
    },
    gift: "Night desk",
    item: "A brass bell on a pigeonhole cabinet. The slot between 15 and 17 is just wide enough for a postcard.",
    slot: "Side wall",
    ask: "Could you try Pale oak in the Impressionists room? That’s what we had upstairs before the carpet.",
    task: "Use Pale oak flooring in Impressionists",
    pay: 30
  },
  {
    ex: "space",
    trigger: "sp-earth",
    kind: "hang",
    target: "sp-marble",
    name: "Inez Cole",
    room: "Space",
    art: "Earthrise",
    hint: "From the Moon, it’s our turn to rise.",
    font: "architects-daughter",
    bg: "#c1e0e7",
    ink: "#213e69",
    entries: ["All those people in one shot. Nobody blinking as far as I can tell.","Senior class, 212 students. Counted 214 faces on the proof. The Bernal twins again.","Put the twins in the middle. Sat their mother at the left end. Stood at the right end myself. Remote shutter.","212 seniors. Perfect. The twins ordered forty copies of the first one."],
    near: {
      "sp-saturn": "One subject, and it brought its own hoop. I could shoot that all day.",
      "sp-twinjet": "Twins. Of course it’s twins.",
      "sp-helix": "That’s the look you get when the flash goes off early.",
      "sp-pillars": "Three tall ones right in front. Nobody behind them is ever going to buy a print."
    },
    gift: "Class camera",
    item: "A black panoramic camera on a wooden tripod. The long shutter cable coils around one leg.",
    slot: "Corner",
    ask: "I’d like Blue Marble next. I want to see what they did with the bottom edge.",
    task: "Hang Blue Marble in Space",
    pay: 30
  },
  {
    ex: "renaissance",
    trigger: "rn-ermine",
    kind: "hang",
    target: "rn-hare",
    name: "Basil Ngo",
    room: "Renaissance",
    art: "Lady with Ermine",
    hint: "A white animal is sitting for a portrait too.",
    font: "kalam",
    bg: "#f7ddac",
    ink: "#513a38",
    entries: ["See the pull across her sleeve? I’d have liked ten minutes with that seam.","Fitted the groom on Monday. Dog unavailable. Used a bag of rice.","Rice, I find, is a good deal shorter in the body and seldom wants to look behind it.","Put a pocketful of sausages on the bride’s side. He faced forward all the way down."],
    near: {
      "rn-ginevra": "No hands in the picture, so no cuffs. He saved himself a week there.",
      "in-vitruv": "At last, a man who’ll stand still with his arms out.",
      "in-rhino": "Not the animal I’m dressing. But look at how those panels meet.",
      "in-knight": "There’s a dog under the horse. No jacket. I checked."
    },
    gift: "Basil’s dress form",
    item: "A half-finished dinner jacket on a linen form. One sleeve is still pinned and the left pocket bulges.",
    slot: "Corner",
    ask: "May I see Young Hare? That’s much closer to the shape I was given over the phone.",
    task: "Hang Young Hare in Renaissance",
    pay: 25
  },
  {
    ex: "ukiyoe",
    trigger: "uk-rain",
    kind: "hang",
    target: "uk-ejiri",
    name: "Faye Okeke",
    room: "Woodblock prints",
    art: "Sudden Shower",
    hint: "Everybody on the bridge got caught in it.",
    font: "coming-soon",
    bg: "#f6cbad",
    ink: "#833225",
    entries: ["0:48   Long coat. Short steps. Terrific pace for a man in sandals.","0:43   Passed the woman with the green tote at the halfway point. She was on the phone.","0:41   Told her my time. First thing she’s ever said to me was “Which end are you starting from?”","0:36   Green tote.\n0:42   Me."],
    near: {
      "uk-wave": "0:00   Nobody’s crossing anything today.",
      "uk-storm": "0:39   Thunder behind me. Best time all week. Doesn’t count.",
      "uk-amida": "3:10   Stopped to look over the rail. Never stop to look over the rail.",
      "uk-snow": "1:26   Snow. Small steps. They’ve got the right idea with the hunch.",
      "uk-fire": "0:00   Whole city on the bridge, looking up. Went home.",
      "uk-plum": "0:52   Went around by the park. No bridge. Took the time anyway."
    },
    gift: "Finish line",
    item: "A narrow woven runner with two white stripes. A small green shopping bag is stitched into the winning lane.",
    slot: "Floor",
    ask: "Could I see Gust of Wind? I want to know what they’re doing with their arms.",
    task: "Hang Gust of Wind in Woodblock prints",
    pay: 25
  },
  {
    ex: "abstract",
    trigger: "ab-square",
    kind: "floor",
    target: "check",
    name: "Remy Sol",
    room: "Abstract Art",
    art: "Black Square",
    hint: "Four black edges. A little white left over.",
    font: "nanum-pen-script",
    bg: "#dcd4f1",
    ink: "#383053",
    entries: ["One, two, three, four. That’s the entire stage, including the white part.","Five, six. I can turn if the man at table nine keeps his elbows in.","Seven. The waiter ducked under my arm with a tray of sea bass. We did it twice more after closing.","Eight. He gets half. We’ve added the soup."],
    near: {
      "ab-airplane": "One, two, and. Everything’s off the floor at once. We’d need a bigger dining room.",
      "ab-mondrian": "Three, four. One big table by the wall. Everybody else squeezes past.",
      "ab-circles": "Five. Somebody’s dropped all the plates. Not one of them broke.",
      "ab-popova": "Six. That’s the kitchen door at eight o’clock."
    },
    gift: "Table nine",
    item: "A tiny round table set for one. There’s a pair of gold headphones where the plate should be.",
    slot: "Corner",
    ask: "Could you try Checkered tile in Abstract Art? I want to see how much of the next square my shoe gets into.",
    task: "Use Checkered tile flooring in Abstract Art",
    pay: 150
  }
];

// Visits are reserved when the painting is finished, not when the book is opened.
// Their order doubles as a queue and a record of who has waited longest.
// A visit with `near` is a drop-in: a painting close to the one the guest came for went up,
// and they came to look at it. It is not one of the guest's four entries.
export function loadGuests(saved) {
  const book = { visits: [], paid: {}, accepted: {}, finishes: 0, gap: 0, looked: null };
  const counts = GUESTS.map(() => 0), near = new Set();
  if (!saved || !Array.isArray(saved.visits)) return book;
  for (const visit of saved.visits) {
    const i = visit?.i, g = Number.isInteger(i) && GUESTS[i];
    if (!g) continue;
    const drop = visit.near;
    if (drop != null) {
      if (!counts[i] || !Object.hasOwn(g.near, drop) || near.has(drop)) continue;
      near.add(drop);
    } else if (counts[i]++ >= g.entries.length) continue;
    const at = Number.isFinite(visit.at) && visit.at > 0 && visit.at < 8.64e15 ? visit.at : Date.now();
    book.visits.push({ i, at, read: visit.read === true, ...(drop != null && { near: drop }) });
    if (saved.paid?.[i] === true) book.paid[i] = true;
    else if (saved.accepted?.[i] === true) book.accepted[i] = true;
  }
  if ([1, 2].includes(saved.finishes)) book.finishes = saved.finishes;
  if ([1, 2, 3].includes(saved.gap)) book.gap = saved.gap;
  if (Array.isArray(saved.looked)) book.looked = GUESTS.flatMap(g => Object.keys(g.near)).filter(id => near.has(id) || saved.looked.includes(id));
  return book;
}

export function meetGuests(book, hall, eligible, at = Date.now()) {
  const met = new Set(book.visits.map(v => v.i));
  let changed = false;
  GUESTS.forEach((g, i) => {
    if (!met.has(i) && eligible(g)) {
      book.visits.push({ i, at, read: false });
      met.add(i);
      changed = true;
    }
    if (met.has(i) && hall.own['sg' + i] !== 1) {
      hall.own['sg' + i] = 1;
      changed = true;
    }
  });
  return changed;
}

// Each related painting gets one look, the first time it is seen on the wall. One guest drops in at a time,
// and paintings already up when an older save loads bring nobody. Call before meetGuests: a guest has to have
// come once before they can come back for something else.
export function dropIn(book, onWall, at = Date.now()) {
  const first = !book.looked, met = new Set(book.visits.map(v => v.i));
  book.looked ||= [];
  let changed = first, came = first;
  GUESTS.forEach((g, i) => {
    for (const id of Object.keys(g.near)) {
      if (book.looked.includes(id) || !onWall(id)) continue;
      book.looked.push(id);
      changed = true;
      if (came || !met.has(i)) continue;
      book.visits.push({ i, at, read: false, near: id });
      came = true;
    }
  });
  return changed;
}

// Someone comes back after one to three paintings. The number is drawn again after each visit.
export function guestFinish(book, at = Date.now(), random = Math.random) {
  const last = GUESTS.map(() => -1), count = GUESTS.map(() => 0);
  book.visits.forEach(({ i, near }, n) => { if (!near) { last[i] = n; count[i]++; } });
  let pick = -1;
  GUESTS.forEach((g, i) => {
    if (count[i] && count[i] < g.entries.length && (pick < 0 || last[i] < last[pick])) pick = i;
  });
  if (pick < 0) return;
  book.gap ||= 1 + Math.floor(random() * 3);
  if (++book.finishes < book.gap) return;
  book.finishes = book.gap = 0;
  book.visits.push({ i: pick, at, read: false });
}

// The visit on show. Someone who dropped in goes ahead of the queue, once they have introduced themselves.
export function nextVisit(book, i = null) {
  const waiting = book.visits.filter(v => !v.read && (i == null || v.i === i));
  return waiting.find(v => v.near && book.visits.some(o => o.i === v.i && o.read)) || waiting.find(v => !v.near) || null;
}

// `notes` are the pages of a guest's book in the order they came: { at, n } for one of the four entries, { at, near } for a drop-in.
export function guestRecords(book) {
  return GUESTS.map((g, i) => {
    let n = 0;
    const visits = book.visits.filter(v => v.i === i).map(v => ({ ...v, n: v.near ? null : n++ })), read = visits.filter(v => v.read);
    return { notes: (read.length ? read : visits.slice(0, 1)).map(({ at, n, near }) => near ? { at, near } : { at, n }),
      unread: visits.length - read.length, paid: !!book.paid[i], seenGift: !!read.length };
  });
}

export function readVisit(book, i) {
  const v = nextVisit(book, i);
  if (v) v.read = true;
  return v;
}

export function tipGuest(book, i, met) {
  if (!met || book.paid[i] || !book.visits.some(v => v.i === i)) return 0;
  book.paid[i] = true;
  delete book.accepted[i];
  return GUESTS[i].pay;
}
