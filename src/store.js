// Real purchases in the iOS app (SHOP's packs in src/econ.js), through StoreKit by the NativePurchases plugin
// (@capgo/native-purchases). The web page has no plugin, so it sells nothing.
//
// A pack is never lost and never given twice. Apple hands over a paid transaction again and again until it is finished,
// so it is finished only once the pack is in the wallet and the save is written; the wallet remembers the transactions
// it has had (grantPack). A game closed halfway, or a purchase a parent approves days later, lands the next time it opens.
import { plugin } from './platform.js';
import { SHOP } from './econ.js';

const IDS = SHOP.packs.concat(SHOP.refills).map(k => k.id);
const SETTLE_MS = 1000;        // from the save to finishing with Apple: time for the phone to put the save on disk
const store = () => plugin('NativePurchases');
let grant = () => false, changed = () => {};
let prices = {}, loading = null, buying = '';
const landing = {};            // the transactions being handled, by id: the purchase and the update can both bring one

// Apple's own price for a pack, in the player's currency ('' until it is known).
export const packPrice = id => prices[id] || '';
// The pack being bought, or ''.
export const packBuying = () => buying;

// onGrant(product id, transaction id): puts the pack in the wallet and saves; true once the save is written.
// onChange(): the prices or the pack being bought changed.
export function startStore(onGrant, onChange) {
  if (!store()) return;
  grant = onGrant; changed = onChange;
  try { store().addListener('transactionUpdated', land); } catch (e) { /* the sweep finds it instead */ }
  sweep(); loadPrices();
}

// The prices, asked for again until they come (the phone can be offline).
export function loadPrices() {
  if (!store() || Object.keys(prices).length) return Promise.resolve();
  loading = loading || (async () => {
    try {
      const r = await store().getProducts({ productIdentifiers: IDS, productType: 'inapp' });
      for (const p of (r && r.products) || []) if (IDS.includes(p.identifier)) prices[p.identifier] = p.priceString;
      if (Object.keys(prices).length) changed();
    } catch (e) { /* no App Store now */ }
    loading = null;
  })();
  return loading;
}

// Paid transactions not finished yet: at the start, and each time the app comes back to the front.
export async function sweep() {
  if (!store()) return;
  try { const r = await store().getUnfinishedTransactions(); for (const t of (r && r.transactions) || []) await land(t); } catch (e) { /* next time */ }
}

// A paid transaction: into the wallet, saved, then finished. A refunded one is only finished.
function land(t) {
  const id = t && t.transactionId;
  if (!id || !IDS.includes(t.productIdentifier)) return Promise.resolve(false);
  landing[id] = landing[id] || (async () => {
    try {
      if (!t.revocationDate) {
        if (!grant(t.productIdentifier, id)) return false;          // not saved: Apple brings it again
        await new Promise(done => setTimeout(done, SETTLE_MS));
      }
      try { await store().finishTransaction({ transactionId: id }); } catch (e) { /* it comes back, and is only finished then */ }
      return true;
    } catch (e) { return false; } finally { delete landing[id]; }
  })();
  return landing[id];
}

// Buys a pack: 'bought', 'cancelled', 'pending' (Ask to Buy: it lands once approved), 'busy', 'offline', 'unsaved' (paid, but the
// save could not be written: it lands on a later start) or 'failed'.
export async function buyPack(id) {
  if (!store() || !IDS.includes(id)) return 'failed';
  if (buying) return 'busy';
  buying = id; changed();
  try {
    await loadPrices();
    if (!prices[id]) return 'offline';
    await sweep();                                                   // an unfinished pack would come back in place of a new one
    const t = await store().purchaseProduct({ productIdentifier: id, productType: 'inapp', quantity: 1, autoAcknowledgePurchases: false });
    return await land(t) ? 'bought' : 'unsaved';
  } catch (e) {
    const m = String((e && (e.message || e.code)) || '');
    return /cancel/i.test(m) ? 'cancelled' : /pending/i.test(m) ? 'pending' : 'failed';
  } finally { buying = ''; changed(); }
}
