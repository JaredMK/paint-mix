// Game Center's achievements and leaderboard (Jared, 2026-12-22): what they are called, what they are worth and when each is
// earned. Every one is read from the save, so what a player did before the update counts, and one missed offline is
// sent the next time. Pure: nothing here knows the phone or the page (src/gamecenter.js sends them).
//
// The ids, names, words and points must match App Store Connect (docs/game-center.md, written from this list by
// tools/game-center.mjs). An id is for good, and the points cannot change once an achievement is live.
const P = 'com.jarheadlabs.perfectpalette.';
export const LEADERBOARD = { id: P + 'streak', name: 'Longest Endless Streak', about: 'Your longest run of good mixes in Endless.' };

// before: said while it is still to do; after: said once it is earned; test(f): earned, from facts() below.
export const ACHIEVEMENTS = [
  { k: 'perfect1', name: 'Spot On', before: 'Mix a perfect 100% match.', after: 'You mixed a perfect 100% match.', pts: 10, test: f => f.perfect > 0 || f.painted100 },
  { k: 'perfect50', name: 'Fifty Perfect', before: 'Mix 50 perfect matches in Endless.', after: 'You mixed 50 perfect matches in Endless.', pts: 50, test: f => f.perfect >= 50 },
  { k: 'streak10', name: 'Ten in a Row', before: 'Reach a streak of 10 in Endless.', after: 'You reached a streak of 10 in Endless.', pts: 25, test: f => f.streak >= 10 },
  { k: 'streak25', name: 'Twenty-Five in a Row', before: 'Reach a streak of 25 in Endless.', after: 'You reached a streak of 25 in Endless.', pts: 50, test: f => f.streak >= 25 },
  { k: 'streak50', name: 'Fifty in a Row', before: 'Reach a streak of 50 in Endless.', after: 'You reached a streak of 50 in Endless.', pts: 100, test: f => f.streak >= 50 },
  { k: 'mix1000', name: 'A Thousand Colors', before: 'Mix 1,000 colors in Endless.', after: 'You mixed 1,000 colors in Endless.', pts: 100, test: f => f.mixes >= 1000 },
  { k: 'painting1', name: 'First Painting', before: 'Finish a painting.', after: 'You finished a painting.', pts: 10, test: f => f.paintings >= 1 },
  { k: 'painting10', name: 'Ten Paintings', before: 'Finish 10 paintings.', after: 'You finished 10 paintings.', pts: 25, test: f => f.paintings >= 10 },
  { k: 'painting50', name: 'Fifty Paintings', before: 'Finish 50 paintings.', after: 'You finished 50 paintings.', pts: 100, test: f => f.paintings >= 50 },
  { k: 'stars3', name: 'Three Stars', before: 'Finish a painting with three stars.', after: 'You finished a painting with three stars.', pts: 25, test: f => f.gold >= 1 },
  { k: 'master1', name: 'Master Painter', before: 'Finish a Master painting.', after: 'You finished a Master painting.', pts: 75, test: f => f.master >= 1 },
  { k: 'exhibit1', name: 'First Exhibit', before: 'Finish every painting in an exhibit.', after: 'You finished every painting in an exhibit.', pts: 50, test: f => f.exhibits >= 1 },
  { k: 'exhibit5', name: 'Five Exhibits', before: 'Finish every painting in five exhibits.', after: 'You finished every painting in five exhibits.', pts: 100, test: f => f.exhibits >= 5 },
  { k: 'goldroom', name: 'Room of Gold', before: 'Earn three stars on every painting in an exhibit.', after: 'You earned three stars on every painting in an exhibit.', pts: 100, test: f => f.goldRooms >= 1 },
  { k: 'wing1', name: 'New Wing', before: 'Add a wing to your museum.', after: 'You added a wing to your museum.', pts: 50, test: f => f.wings >= 1 },
].map(a => Object.assign({ id: P + a.k }, a));

// What the save says. rooms: the exhibits on show; levelOf(p): a painting's difficulty (2 Master); find(id): a painting;
// starsOf(avg): its stars.
export function facts(S, { rooms, find, levelOf, starsOf }) {
  const done = (S.pt && S.pt.done) || {}, ids = Object.keys(done).filter(id => done[id] && find(id));
  const gold = id => !!done[id] && starsOf(done[id].avg) >= 3;
  const areas = (S.hall && S.hall.areas) || {}, rows = [...Object.values(done), ...Object.values((S.pt && S.pt.cur) || {})];
  return {
    perfect: S.exact || 0, mixes: S.rounds || 0, streak: S.clean || 0,
    painted100: rows.some(d => d && Array.isArray(d.pcts) && d.pcts.some(p => p >= 100)),
    paintings: ids.length, gold: ids.filter(gold).length, master: ids.filter(id => levelOf(find(id)) === 2).length,
    exhibits: rooms.filter(x => x.paintings.length && x.paintings.every(p => done[p.id])).length,
    goldRooms: rooms.filter(x => x.paintings.length && x.paintings.every(p => gold(p.id))).length,
    wings: Object.values(areas).filter(Array.isArray).length,
  };
}
export const earned = f => ACHIEVEMENTS.filter(a => a.test(f)).map(a => a.id);
