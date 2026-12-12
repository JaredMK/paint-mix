// What the other visitors say when you tap them. Each has a way of talking (a snob, a joker, a first-timer, a grump,
// a softie, someone with sore feet, a nan) and picks a line that fits where they stand: the frame on the picture they
// are looking at, how good the whole room is, how busy it is, and how many frames are still empty.
// Nothing here is saved: who someone is comes from their seed, so the same person says the same kind of thing every visit.

// {name}: the picture's name; {room}: the room's; {by}: the painter it was inspired by (lines with {by} are skipped without one)
//   bad: a wood frame (one star), ok: silver, great: gold
//   low: every picture painted in the room is a one-star (or no-star) frame; high: every one is gold
//   busy: a full room; empty: two people at most; gaps: half the frames or more not painted yet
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
    ],
    ok: [
      'Competent. Which is, of course, the enemy of great.',
      'There\'s something here. I\'d like to speak to it alone.',
      'Nearly. The colours almost know what they want.',
      'Fine. I\'ll allow it on the wall.',
      'A quiet confidence. I respect that, quietly.',
      'Silver. Yes. That feels about right.',
      '{by} would nod at this. Not smile. Nod.',
    ],
    great: [
      'Ah. Now this is a conversation.',
      'The colour. The restraint. I may need to sit down.',
      'This is the one people will lie about having seen first.',
      'I came for the room. I\'m staying for this.',
      'Luminous. I don\'t use that word lightly. I use it often, but not lightly.',
      'Whoever mixed this understands grief. Or at least green.',
      'I\'d write about this, but words would cheapen it. I\'ll write about it anyway.',
      'They call it {name}. I call it a turning point.',
      'Frankly, {by} should be nervous.',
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
      'I don\'t do the hall. I go straight to the rooms nobody likes.',
    ],
    any: [
      'I studied this period. Well, I read a book about it. Well, the back of one.',
      'I prefer to look at the wall next to the painting. It\'s where the real work happens.',
    ],
  },

  wit: {
    bad: [
      'Looks like the painter sneezed halfway through.',
      'I think it\'s upside down. I hope it\'s upside down.',
      'Bold of them to frame this.',
      'My fridge has better art, and it\'s mostly magnets.',
      'It\'s like the colours had an argument and nobody won.',
      'Somebody\'s mum is very proud of this.',
      'They called it {name}. I\'d have called it "oops".',
      'The frame\'s doing a lot of heavy lifting here.',
    ],
    ok: [
      'Not bad. I\'d steal it, but only if it was easy.',
      'Solid. Like a good sandwich.',
      'Nice one. Don\'t tell it I said so.',
      'I\'d hang this in my hallway. Not the living room. The hallway.',
      'It\'s good. Annoyingly good. I had a joke ready.',
    ],
    great: [
      'Okay, that\'s ridiculous. In a good way.',
      'Pretty sure this one\'s showing off.',
      'If this were a song, it\'d be stuck in my head for a week.',
      'This is the one the gift shop puts on a mug.',
      'I\'d frame it, but somebody already did. In gold, no less.',
      '{by} called. They want their reputation back.',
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
    ],
    any: [
      'I\'m only here because it was raining.',
      'I\'ve been standing like this for ten minutes so people think I get it.',
    ],
  },

  naive: {
    bad: [
      'I like it! Is it supposed to be a boat? I like boats.',
      'Is this one finished? Oh, it\'s in a frame. So it\'s finished!',
      'I think I could paint this. Is that a compliment?',
      'The colours are a bit muddy. Maybe it was a muddy day.',
      'My nephew does ones like this! He\'s six.',
    ],
    ok: [
      'Ooh, pretty! Can you buy these?',
      'How do they get the colours so nice? Do they buy them like that?',
      'This one makes me happy. I don\'t know why. It just does.',
      'I\'d put this one on my phone background.',
      '{name}! Is that a real place?',
    ],
    great: [
      'Wow. Is it real? Like, real paint?',
      'I didn\'t know paint could look like that.',
      'Do you think they\'d let me touch it? Just a tiny bit?',
      'This is the best one. I\'ve decided. I haven\'t seen the others.',
      'Whoever did this must be really, really good at colours.',
      'Who\'s {by}? Are they here today?',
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
    ],
    any: [
      'I\'ve never been to a museum before. I keep wanting to clap.',
      'Is it rude to take a photo? I took four.',
    ],
  },

  grump: {
    bad: [
      'I paid to get in for this?',
      'My cat could do better. My cat is dead.',
      'No. Just no.',
      'Somebody looked at this and said "hang it".',
      'I\'ve had sandwiches with more going on.',
    ],
    ok: [
      'It\'s alright. Don\'t tell anyone I said that.',
      'Fine. It\'s fine. Happy now?',
      'Could be worse. Most of them are.',
      'The frame\'s nice.',
    ],
    great: [
      'Hmph. Alright. That\'s actually good.',
      'I hate that I like this.',
      'Fine. This one can stay.',
      'Somebody finally got the colours right. Took them long enough.',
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
    ],
    any: [
      'In my day paintings were brown and we were grateful.',
      'Don\'t talk to me. I\'m looking.',
    ],
  },

  gush: {
    bad: [
      'Aw, it\'s trying its best! I love it for that.',
      'It\'s a bit wonky, but so am I!',
      'There\'s love in this. Not much skill. But so much love!',
    ],
    ok: [
      'Oh, that\'s lovely. That\'s really lovely.',
      'I want to give it a hug. Is that weird?',
      'Look at the colours! Just look at them!',
      '{name}! Even the name is beautiful.',
    ],
    great: [
      'I\'m going to cry. I\'m actually going to cry.',
      'I could stand here forever. Somebody bring me a chair.',
      'Most beautiful thing I\'ve ever seen. Again.',
      'My heart just did a little flip.',
      'I want to live inside this painting.',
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
      'I\'ve walked round the hall three times. I just love it.',
    ],
    any: [
      'Art just makes everything better, doesn\'t it?',
    ],
  },

  tired: {
    bad: [
      'Is this the last room? Please say it\'s the last room.',
      'I\'ll look at this one longer if it means I can sit down.',
      'Lovely. Very nice. Can we go now?',
    ],
    ok: [
      'Nice. Is there a café?',
      'I like it. I\'d like it more from a bench.',
      'Good one. My feet say hello.',
    ],
    great: [
      'Okay, this one\'s worth standing up for.',
      'Right. I\'m awake now.',
      'So good I forgot my feet hurt. Oh. They\'re back.',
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
    ],
    any: [
      'My friend said this would take an hour. It\'s been three.',
    ],
  },

  nan: {
    bad: [
      'It\'s lovely, dear. Did you do it at school?',
      'My grandson does ones like this. They go on the fridge.',
      'Very nice. Bit dark. Could do with a lamp.',
    ],
    ok: [
      'Oh, that\'s nice. That would look lovely over a fireplace.',
      'Reminds me of a holiday we had. It rained the whole time.',
      'Your granddad would have liked this. He liked anything with a frame.',
    ],
    great: [
      'Oh my. That\'s proper art, that is.',
      'I\'d have that in my front room. I\'d have to move the clock.',
      'Now that\'s a painting. Somebody\'s very clever.',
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
    ],
    any: [
      'I brought sandwiches. Don\'t tell the guard.',
    ],
  },
};

export const KIND_LIST = Object.keys(KINDS);
const NAMES = ['Margot', 'Gerald', 'Priya', 'Dev', 'Ines', 'Walter', 'June', 'Tomás', 'Bea', 'Oskar', 'Ruth', 'Kofi',
  'Lena', 'Hugo', 'Mei', 'Frank', 'Ada', 'Rafael', 'Nell', 'Sami', 'Agnes', 'Theo', 'Rosa', 'Ken'];
const NAN_NAMES = ['Nan', 'Granny Pat', 'Nana Jo', 'Auntie Vi', 'Grandma Lou'];

// how much more likely a line about each thing is than a line about nothing in particular
const WEIGHT = { bad: 3, ok: 3, great: 3, low: 3, high: 3, busy: 1.6, empty: 1.6, gaps: 1, hall: 3, any: 1 };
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
