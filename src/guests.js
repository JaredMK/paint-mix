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
export function loadGuests(saved) {
  const book = { visits: [], paid: {}, accepted: {}, finishes: 0 };
  const counts = GUESTS.map(() => 0);
  if (!saved || !Array.isArray(saved.visits)) return book;
  for (const visit of saved.visits) {
    const i = visit?.i;
    if (!Number.isInteger(i) || !GUESTS[i] || counts[i] >= GUESTS[i].entries.length) continue;
    counts[i]++;
    book.visits.push({ i, at: Number.isFinite(visit.at) && visit.at > 0 && visit.at < 8.64e15 ? visit.at : Date.now(), read: visit.read === true });
    if (saved.paid?.[i] === true) book.paid[i] = true;
    else if (saved.accepted?.[i] === true) book.accepted[i] = true;
  }
  if ([1, 2].includes(saved.finishes)) book.finishes = saved.finishes;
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

export function guestFinish(book, at = Date.now()) {
  const last = GUESTS.map(() => -1), count = GUESTS.map(() => 0);
  book.visits.forEach(({ i }, n) => { last[i] = n; count[i]++; });
  let pick = -1;
  GUESTS.forEach((g, i) => {
    if (count[i] && count[i] < g.entries.length && (pick < 0 || last[i] < last[pick])) pick = i;
  });
  if (pick < 0 || ++book.finishes < 3) return;
  book.finishes = 0;
  book.visits.push({ i: pick, at, read: false });
}

export function guestRecords(book) {
  return GUESTS.map((g, i) => {
    const visits = book.visits.filter(v => v.i === i), read = visits.filter(v => v.read);
    return { dates: (read.length ? read : visits.slice(0, 1)).map(v => v.at), unread: visits.length - read.length,
      paid: !!book.paid[i], seenGift: !!read.length };
  });
}

export function readVisit(book, i) {
  const v = book.visits.find(v => v.i === i && !v.read);
  if (v) v.read = true;
}

export function tipGuest(book, i, met) {
  if (!met || book.paid[i] || !book.visits.some(v => v.i === i)) return 0;
  book.paid[i] = true;
  delete book.accepted[i];
  return GUESTS[i].pay;
}
