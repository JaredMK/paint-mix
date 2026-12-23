// What the other visitors say when you tap them. Each has a way of talking (a snob, a joker, a first-timer, a grump,
// a softie, someone with sore feet, a nan) and picks a line that fits where they stand: the frame on the picture they
// are looking at, how good the whole room is, how busy it is, and how many frames are still empty.
// Nothing here is saved: who someone is comes from their seed, so the same person says the same kind of thing every visit.

// {name}: the picture's name; {room}: the room's; {by}: the painter it was inspired by (lines with {by} are skipped without one)
//   bad: a wood frame (one star), ok: silver, great: gold
//   low: every picture painted in the room is a one-star (or no-star) frame; high: every one is gold
//   busy: a full room; empty: two people at most; gaps: half the frames or more not painted yet
//   company: another visitor at this painting. Moods and fixtures use their Decorate keys.
//   hall: standing in the round hall itself; any: anywhere
export const KINDS = {
  snob: {
    bad: [
      'Derivative. Of what, I couldn\'t tell you.',
      'I see what they were going for. I just wish they\'d gone.',
      'Ah. A brave place to stop.',
      'The brushwork is... present.',
      'One senses the painter was rushed. Or hungry.',
      'It\'s giving community centre.',
      'I\'ve seen more tension in a bath towel.',
      'A first draft, hung with enormous confidence.',
      '{by} would be... interested. Let\'s say interested.',
      'They called it {name}. Ambitious.',
      "I see the influence of a deadline.",
    ],
    ok: [
      'Competent. Which is, of course, the enemy of great.',
      'There\'s something here. I\'d like to speak to it alone.',
      'Nearly. The colors almost know what they want.',
      'Fine. I\'ll allow it on the wall.',
      'A quiet confidence. I respect that, quietly.',
      'Silver. Yes. That feels about right.',
      '{by} would nod at this. Not smile. Nod.',
      "One more drop and I might have applauded.",
    ],
    great: [
      'Ah. Now this is a conversation.',
      'The color. The restraint. I may need to sit down.',
      'This is the one people will lie about having seen first.',
      'I came for the room. I\'m staying for this.',
      'Luminous. I don\'t use that word lightly. I use it often, but not lightly.',
      'Whoever mixed this understands grief. Or at least green.',
      'I\'d write about this, but words would cheapen it. I\'ll write about it anyway.',
      'They call it {name}. I call it a turning point.',
      'Frankly, {by} should be nervous.',
      "I took my glasses off. Still exquisite.",
    ],
    low: [
      'A room full of earnest attempts. How brave of everyone.',
      'I\'ve seen better curation in a dentist\'s waiting room.',
      'The whole room is a cry for help. In beige.',
      'I need a palate cleanser. And possibly a palette cleanser.',
    ],
    high: [
      'Every frame gold. It\'s almost vulgar. I adore it.',
      'Finally, a room that understands me.',
      'I could live in here. I\'d change the lighting, but still.',
    ],
    busy: [
      'So many people. Half of them looking at it wrong.',
      'Crowds. The natural enemy of contemplation.',
      'Must everyone breathe so loudly near the art?',
      "Someone else just called it luminous. Now I'll have to wait.",
    ],
    empty: [
      'Quiet. As it should be. Art is not a theme park.',
      'At last, some silence to judge things in.',
    ],
    gaps: [
      'The empty frames are the most honest thing in here.',
      'I rather like the blank ones. Very conceptual.',
    ],
    hall: [
      'The dome is fine. I\'d have gone bigger.',
      'You can tell a lot about a museum from its floor. This floor says "trying".',
      'I don\'t do the lobby. I go straight to the rooms nobody likes.',
      "Do you suppose the echo has a second opinion?",
    ],
    any: [
      'I studied this period. Well, I read a book about it. Well, the back of one.',
      'I prefer to look at the wall next to the painting. It\'s where the real work happens.',
      "Do they sell a catalog? I'd like to correct it.",
      "I used to paint. Criticism dries faster.",
    ],
    sconces: ["I prefer a single candle. The fire marshal disagrees."],
    spots: ["At last, a spotlight on the right person. Almost."],
    chandelier: ["The chandelier is making an opening statement."],
    warm: ["Warm light. Very forgiving. Stand here."],
    dramatic: ["Even my shadow looks important."],
    evening: ["That blue at dusk. I'd forgive a great deal for that blue."],
    company: ["I said 'hmm' and they wrote it down."],
  },

  wit: {
    bad: [
      'Looks like the painter sneezed halfway through.',
      'I think it\'s upside down. I hope it\'s upside down.',
      'Bold of them to frame this.',
      'My fridge has better art, and it\'s mostly magnets.',
      'It\'s like the colors had an argument and nobody won.',
      'Somebody\'s mum is very proud of this.',
      'They called it {name}. I\'d have called it "oops".',
      'The frame\'s doing a lot of heavy lifting here.',
      "Squint a little. More. Perfect. Keep them shut.",
    ],
    ok: [
      'Not bad. I\'d steal it, but only if it was easy.',
      'Solid. Like a good sandwich.',
      'Nice one. Don\'t tell it I said so.',
      'I\'d hang this in my hallway. Not the living room. The hallway.',
      'It\'s good. Annoyingly good. I had a joke ready.',
      "Silver suits it. Goes with my fillings.",
    ],
    great: [
      'Okay, that\'s ridiculous. In a good way.',
      'Pretty sure this one\'s showing off.',
      'If this were a song, it\'d be stuck in my head for a week.',
      'This is the one the gift shop puts on a mug.',
      'I\'d frame it, but somebody already did. In gold, no less.',
      '{by} called. They want their reputation back.',
      "I was going to buy a postcard. Now I need a wall.",
    ],
    low: [
      'This room\'s a buffet where everything is beige.',
      'Five minutes in here and I already miss the corridor.',
      'Every painting in here looks a bit embarrassed.',
    ],
    high: [
      'Everything\'s gold in here. I feel underdressed.',
      'This room is all killer, no filler.',
    ],
    busy: [
      'It\'s like a concert in here, but nobody\'s singing.',
      'One more elbow and I\'m becoming part of the exhibit.',
      'I can see a third of the painting and most of a man\'s ear.',
      "We've both stepped left three times. We're a dance act now.",
    ],
    empty: [
      'Hardly anyone in here. Should I start giving tours?',
      'Is it closing time? Did nobody tell me?',
      'I could do cartwheels in here and nobody would know.',
    ],
    gaps: [
      'Love the empty frames. Very minimalist. Very cheap.',
      'That blank one\'s my favourite. No notes.',
    ],
    hall: [
      'Big room. Big echo. Big feelings.',
      'I came in looking for the toilets and stayed for the dome.',
      "I tried to whistle. The dome did a much better job.",
    ],
    any: [
      'I\'m only here because it was raining.',
      'I\'ve been standing like this for ten minutes so people think I get it.',
      "Is there a map of where I put the map?",
      "My favorite medium? A medium coffee.",
    ],
    sconces: ["Brass sconces. Try saying that with a cookie in your mouth."],
    spots: ["I stood under one. Nobody bid."],
    chandelier: ["Think they'll notice if I borrow one crystal?"],
    warm: ["Is it warm in here or am I standing in a sunset?"],
    dramatic: ["The lighting knows who did it."],
    evening: ["I came in at noon. Did we miss lunch?"],
    company: ["That one nodded. I nodded back. We're both bluffing."],
  },

  naive: {
    bad: [
      'I like it! Is it supposed to be a boat? I like boats.',
      'Is this one finished? Oh, it\'s in a frame. So it\'s finished!',
      'I think I could paint this. Is that a compliment?',
      'The colors are a bit muddy. Maybe it was a muddy day.',
      'My nephew does ones like this! He\'s six.',
      "Do the colors change as it dries? Let's wait.",
    ],
    ok: [
      'Ooh, pretty! Can you buy these?',
      'How do they get the colors so nice? Do they buy them like that?',
      'This one makes me happy. I don\'t know why. It just does.',
      'I\'d put this one on my phone background.',
      '{name}! Is that a real place?',
      "Do you get to pick the frame? I'd have picked that one!",
    ],
    great: [
      'Wow. Is it real? Like, real paint?',
      'I didn\'t know paint could look like that.',
      'Do you think they\'d let me touch it? Just a tiny bit?',
      'This is the best one. I\'ve decided. I haven\'t seen the others.',
      'Whoever did this must be really, really good at colors.',
      'Who\'s {by}? Are they here today?',
      "I want a tiny one for my pocket.",
    ],
    low: [
      'They\'re all a bit wobbly. Maybe that\'s the style?',
      'Maybe the good ones are in the next room.',
    ],
    high: [
      'Every single one has a gold frame! Is it real gold?',
      'Is this the famous room? It feels like the famous room.',
    ],
    busy: [
      'So many people! Is somebody famous here?',
      'Everyone\'s so quiet. Are we allowed to talk?',
      "Am I in the way? I keep saying that to a statue.",
    ],
    empty: [
      'Oh! Am I allowed in here? Hardly anyone else is.',
      'It\'s so quiet. I\'m whispering and I don\'t know why.',
    ],
    gaps: [
      'Why are some frames empty? Did somebody steal them?',
      'I think the empty ones are still drying.',
    ],
    hall: [
      'Which way is the gift shop? Is there a gift shop?',
      'It\'s so big! Like a church, but for paintings.',
      "Can you hear that? My shoes sound so official.",
    ],
    any: [
      'I\'ve never been to a museum before. I keep wanting to clap.',
      'Is it rude to take a photo? I took four.',
      "Are we doing the rooms in order? Is there an order?",
      "Do painters try the colors on their hands? I do.",
    ],
    sconces: ["Do they polish the little lamps every morning?"],
    spots: ["How do they get the light to stop right there?"],
    chandelier: ["Does anyone know how many crystals? I lost count."],
    warm: ["How did they get the whole room to look like honey?"],
    dramatic: ["Is something about to start?"],
    evening: ["Is it that late already?"],
    company: ["Did you hear? Someone else picked this one too!"],
  },

  grump: {
    bad: [
      'I paid to get in for this?',
      'My cat could do better. My cat is dead.',
      'No. Just no.',
      'Somebody looked at this and said "hang it".',
      'I\'ve had sandwiches with more going on.',
      "I put my glasses on for this.",
    ],
    ok: [
      'It\'s alright. Don\'t tell anyone I said that.',
      'Fine. It\'s fine. Happy now?',
      'Could be worse. Most of them are.',
      'The frame\'s nice.',
      "I came back to check. Still decent.",
    ],
    great: [
      'Hmph. Alright. That\'s actually good.',
      'I hate that I like this.',
      'Fine. This one can stay.',
      'Somebody finally got the colors right. Took them long enough.',
      "Now I'll have to take back what I said.",
    ],
    low: [
      'I want to leave. I\'d like to leave now.',
      'Whole room\'s rubbish. Where\'s the exit?',
      'If I wanted to look at mud, I\'d have stayed in my garden.',
    ],
    high: [
      'Gold, gold, gold. Show-offs.',
      'Fine. This room\'s good. I\'m still not smiling.',
    ],
    busy: [
      'Too many people. Too many elbows.',
      'Why is everyone standing exactly where I want to stand?',
      'Can\'t see a thing. Story of my life.',
      "I was here first. I think.",
    ],
    empty: [
      'Nearly empty. Good. People ruin everything.',
      'No queue. First nice thing all day.',
    ],
    gaps: [
      'Half the frames are empty. Do I get half my money back?',
    ],
    hall: [
      'Why\'s it round? Rooms should have corners.',
      'My feet hurt and I haven\'t even started.',
      "Every squeak I make comes back twice.",
    ],
    any: [
      'In my day paintings were brown and we were grateful.',
      'Don\'t talk to me. I\'m looking.',
      "There's always one more room. Always.",
      "My shoes have opinions too. Loud ones.",
    ],
    sconces: ["Nice lamps. I suppose I'm paying for those."],
    spots: ["The painting gets a spotlight. I get a glare on my glasses."],
    chandelier: ["That's a lot of dusting."],
    warm: ["Nice light. Makes my coat look expensive."],
    dramatic: ["Now where did my shadow go?"],
    evening: ["Is it closing time or did someone lean on a switch?"],
    company: ["That one keeps nodding. Once is plenty."],
  },

  gush: {
    bad: [
      'Aw, it\'s trying its best! I love it for that.',
      'It\'s a bit wonky, but so am I!',
      'There\'s love in this. Not much skill. But so much love!',
      "Look at that little patch of color, trying so hard!",
    ],
    ok: [
      'Oh, that\'s lovely. That\'s really lovely.',
      'I want to give it a hug. Is that weird?',
      'Look at the colors! Just look at them!',
      '{name}! Even the name is beautiful.',
      "Oh! I kept a ribbon that exact shade for years.",
    ],
    great: [
      'I\'m going to cry. I\'m actually going to cry.',
      'I could stand here forever. Somebody bring me a chair.',
      'Most beautiful thing I\'ve ever seen. Again.',
      'My heart just did a little flip.',
      'I want to live inside this painting.',
      "I walked away twice. Here I am again!",
    ],
    low: [
      'Every one of them is special in its own way! So special.',
      'It\'s like a nursery fridge. I mean that nicely!',
    ],
    high: [
      'I want to stay here forever. Can I stay here forever?',
      'This whole room! I don\'t know where to look first!',
    ],
    busy: [
      'Everyone loves it too! We\'re all in love together!',
      'It\'s so nice to see so many people here!',
      "I love hearing everyone pick a different favorite.",
    ],
    empty: [
      'All this beauty and nobody to share it with!',
      'I\'ve nearly got it all to myself! Is that allowed?',
    ],
    gaps: [
      'The empty frames are so hopeful. Something\'s coming!',
    ],
    hall: [
      'Isn\'t it gorgeous? The light! The ceiling!',
      'I\'ve walked round the lobby three times. I just love it.',
      "I wish I could send my sister this whole ceiling.",
    ],
    any: [
      'Art just makes everything better, doesn\'t it?',
      "I want to take someone by the hand and show them this room.",
      "Do you ever miss a color? I do.",
    ],
    sconces: ["Those little lights look like pairs of earrings!"],
    spots: ["It's like the painting just took a bow!"],
    chandelier: ["Little rainbows! Look up!"],
    warm: ["I feel like I'm inside a peach."],
    dramatic: ["That light! I just got goose bumps."],
    evening: ["It feels like we stayed after closing."],
    company: ["We both smiled at the very same bit!"],
  },

  tired: {
    bad: [
      'Is this the last room? Please say it\'s the last room.',
      'I\'ll look at this one longer if it means I can sit down.',
      'Lovely. Very nice. Can we go now?',
      "I think I liked it better from the doorway.",
    ],
    ok: [
      'Nice. Is there a café?',
      'I like it. I\'d like it more from a bench.',
      'Good one. My feet say hello.',
      "Very nice. I admire it a little more with each shoe I take off.",
    ],
    great: [
      'Okay, this one\'s worth standing up for.',
      'Right. I\'m awake now.',
      'So good I forgot my feet hurt. Oh. They\'re back.',
      "My feet voted to leave. I overruled them.",
    ],
    low: [
      'I want to leave. I\'m going to tell them I want to leave.',
      'I\'ve seen everything in here twice. By accident.',
    ],
    high: [
      'I\'d stay all day if there were a bench. There should be a bench.',
    ],
    busy: [
      'All these people and not one free bench.',
      'I\'ll wait till it gets quieter. Could be days.',
      "I keep following people who look like they know a shortcut.",
    ],
    empty: [
      'Hardly anyone here. I could have a little nap.',
    ],
    gaps: [
      'The empty frames are the restful ones.',
    ],
    hall: [
      'How many rooms are there? Don\'t tell me. No, tell me.',
      'I came for the gift shop. I\'m told this is not the gift shop.',
      "A round lobby. So that's why I keep passing myself.",
    ],
    any: [
      'My friend said this would take an hour. It\'s been three.',
      "I folded the map into a little fan.",
      "I've done six thousand steps. Four of them on purpose.",
    ],
    sconces: ["Those lights look like the ones by my bed. Big mistake."],
    spots: ["Could they point one of those at the exit?"],
    chandelier: ["Someone had to climb a ladder for every one of those."],
    warm: ["Warm, quiet, and I'm blinking very slowly."],
    dramatic: ["At least nobody can see me yawn."],
    evening: ["This is exactly when I take a nap."],
    company: ["Let me know when they move. I'm leaning on them in spirit."],
  },

  nan: {
    bad: [
      'It\'s lovely, dear. Did you do it at school?',
      'My grandson does ones like this. They go on the fridge.',
      'Very nice. Bit dark. Could do with a lamp.',
      "Keep it, dear. You'll want to see how far you've come.",
    ],
    ok: [
      'Oh, that\'s nice. That would look lovely over a fireplace.',
      'Reminds me of a holiday we had. It rained the whole time.',
      'Your granddad would have liked this. He liked anything with a frame.',
      "I'd knit you a sweater in those colors.",
    ],
    great: [
      'Oh my. That\'s proper art, that is.',
      'I\'d have that in my front room. I\'d have to move the clock.',
      'Now that\'s a painting. Somebody\'s very clever.',
      "Maureen said it was lovely. She never says that.",
    ],
    low: [
      'They all look like they were done in a hurry, love.',
      'Well. Everybody starts somewhere.',
    ],
    high: [
      'Ooh, all gold. Somebody\'s been busy.',
    ],
    busy: [
      'Mind your bags, dear. Lot of people about.',
      'Busy, isn\'t it? Like the shops before Christmas.',
      "Hold on to my sleeve, dear.",
    ],
    empty: [
      'Nice and quiet. Just how I like it.',
    ],
    gaps: [
      'Shame about the empty ones. Maybe they\'re being cleaned.',
    ],
    hall: [
      'Ooh, lovely floor. You could eat your dinner off that floor.',
      'I\'ve lost my friend Maureen. Have you seen a Maureen?',
      "Listen, dear. Even my knees echo.",
    ],
    any: [
      'I brought sandwiches. Don\'t tell the guard.',
      "I'd take the whole room, but the car's full.",
      "I told Maureen to meet me by the painting. Oh dear.",
    ],
    sconces: ["Brass! A little lemon will bring that right up."],
    spots: ["One of those lights would be handy for threading a needle."],
    chandelier: ["Maureen had one like that. Over a very small table."],
    warm: ["This light takes ten years off. Let's stay."],
    dramatic: ["That's how I light the house when I haven't dusted."],
    evening: ["Such a lovely evening. I hope I brought my keys."],
    company: ["We've agreed to disagree. Nicely."],
  },
};

export const KIND_LIST = Object.keys(KINDS);
const NAMES = ['Margot', 'Gerald', 'Priya', 'Dev', 'Ines', 'Walter', 'June', 'Tomás', 'Bea', 'Oskar', 'Ruth', 'Kofi',
  'Lena', 'Hugo', 'Mei', 'Frank', 'Ada', 'Rafael', 'Nell', 'Sami', 'Agnes', 'Theo', 'Rosa', 'Ken'];
const NAN_NAMES = ['Nan', 'Granny Pat', 'Nana Jo', 'Auntie Vi', 'Grandma Lou'];

// how much more likely a line about each thing is than a line about nothing in particular
const WEIGHT = { bad: 3, ok: 3, great: 3, low: 3, high: 3, busy: 1.6, empty: 1.6, gaps: 1, hall: 3, any: 1, company: 2, sconces: 2, spots: 2, chandelier: 2, warm: 2, dramatic: 2, evening: 2 };
const STAR_KEY = ['bad', 'bad', 'ok', 'great'];

export const BUSY = 8, QUIET = 2;   // people in a room for it to be busy, or quiet

// who a visitor is, from their seed alone
export function persona(who) {
  const s = who.seed >>> 0;
  const kind = KIND_LIST[s % KIND_LIST.length];
  const names = kind === 'nan' ? NAN_NAMES : NAMES;
  return { kind, name: names[Math.floor(s / KIND_LIST.length) % names.length] };
}

// what is true where they stand: a list of the keys above
export function situation(plan, who) {
  const out = ['any'];
  const it = who.item, w = who.wing;
  if (!w) {
    out.push('hall');
    if (plan.hallPeople.length >= 4) out.push('busy');
    return out;
  }
  if (it && it.d) out.push(STAR_KEY[Math.max(0, it.stars)]);
  if (it?.people?.length > 1) out.push('company');
  if (w.mood) out.push(w.mood);
  if (w.fixture) out.push(w.fixture);
  const done = w.items.filter(q => q.d);
  if (done.length >= 2 && done.every(q => q.stars <= 1)) out.push('low');
  if (done.length >= 2 && done.every(q => q.stars === 3)) out.push('high');
  if (w.people.length >= BUSY) out.push('busy');
  if (w.people.length <= QUIET) out.push('empty');
  if (w.items.length - done.length >= w.items.length / 2) out.push('gaps');
  return out;
}

const fill = (line, it, w) => line
  .replace(/\{name\}/g, it ? it.p.name : '')
  .replace(/\{room\}/g, w ? w.x.name : '')
  .replace(/\{by\}/g, it ? it.p.by || '' : '');

// every line this visitor could say here, with its weight
export function linesFor(plan, who) {
  const k = KINDS[persona(who).kind], it = who.item, w = who.wing, out = [];
  for (const key of situation(plan, who)) {
    for (const line of k[key] || []) {
      if (line.includes('{by}') && !(it && it.p.by)) continue;
      if (line.includes('{name}') && !(it && it.p.name)) continue;
      out.push({ key, text: fill(line, it, w), wt: WEIGHT[key] });
    }
  }
  return out;
}

// the next thing they say: never one they said lately, until they have said them all
export function nextLine(plan, who, rand = Math.random) {
  const all = linesFor(plan, who);
  if (!all.length) return '';
  const heard = who.heard || (who.heard = []);
  let pool = all.filter(l => !heard.includes(l.text));
  if (!pool.length) { heard.length = 0; pool = all; }
  let sum = 0;
  for (const l of pool) sum += l.wt;
  let r = rand() * sum, pick = pool[pool.length - 1];
  for (const l of pool) { r -= l.wt; if (r <= 0) { pick = l; break; } }
  heard.push(pick.text);
  return pick.text;
}
