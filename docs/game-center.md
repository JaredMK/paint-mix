# Game Center: App Store Connect setup

Written by `node tools/game-center.mjs` from `src/achieve.js`; change that, not this. Pictures: `assets/app/game-center/`
(`npm run achievement-art`).

**An ID can never be changed, and points can't change once an achievement is live.** Copy the IDs exactly.

## 1. Leaderboard

Apps > The Perfect Palette > Game Center (sidebar) > Add Leaderboard.

| Field | Enter |
| --- | --- |
| Reference Name | Longest Endless Streak |
| Leaderboard ID | `com.jarheadlabs.perfectpalette.streak` |
| Type | Classic Leaderboard |
| Score Format | Integer |
| Score Submission Type | Best Score |
| Sort Order | High to Low |
| Score Range | leave empty |

Then Add Localization, English (U.S.):

| Field | Enter |
| --- | --- |
| Display Name | Longest Endless Streak |
| Leaderboard Description | Your longest run of good mixes in Endless. |
| Score Format Suffix | leave empty |
| Image | `leaderboard.png` |

## 2. Achievements

Game Center > Achievements > add (+). For all 15: Reference Name is the name below, Hidden is **No**, Achievable More Than
Once is **No**. Then Add Localization, English (U.S.). 870 of the 1,000 points are used, so there is room for more later.

### 1. Spot On

| Field | Enter |
| --- | --- |
| Achievement ID | `com.jarheadlabs.perfectpalette.perfect1` |
| Point Value | 10 |
| Display Name | Spot On |
| Pre-earned Description | Mix a perfect 100% match. |
| Earned Description | You mixed a perfect 100% match. |
| Image | `perfect1.png` |

### 2. Fifty Perfect

| Field | Enter |
| --- | --- |
| Achievement ID | `com.jarheadlabs.perfectpalette.perfect50` |
| Point Value | 50 |
| Display Name | Fifty Perfect |
| Pre-earned Description | Mix 50 perfect matches in Endless. |
| Earned Description | You mixed 50 perfect matches in Endless. |
| Image | `perfect50.png` |

### 3. Ten in a Row

| Field | Enter |
| --- | --- |
| Achievement ID | `com.jarheadlabs.perfectpalette.streak10` |
| Point Value | 25 |
| Display Name | Ten in a Row |
| Pre-earned Description | Reach a streak of 10 in Endless. |
| Earned Description | You reached a streak of 10 in Endless. |
| Image | `streak10.png` |

### 4. Twenty-Five in a Row

| Field | Enter |
| --- | --- |
| Achievement ID | `com.jarheadlabs.perfectpalette.streak25` |
| Point Value | 50 |
| Display Name | Twenty-Five in a Row |
| Pre-earned Description | Reach a streak of 25 in Endless. |
| Earned Description | You reached a streak of 25 in Endless. |
| Image | `streak25.png` |

### 5. Fifty in a Row

| Field | Enter |
| --- | --- |
| Achievement ID | `com.jarheadlabs.perfectpalette.streak50` |
| Point Value | 100 |
| Display Name | Fifty in a Row |
| Pre-earned Description | Reach a streak of 50 in Endless. |
| Earned Description | You reached a streak of 50 in Endless. |
| Image | `streak50.png` |

### 6. A Thousand Colors

| Field | Enter |
| --- | --- |
| Achievement ID | `com.jarheadlabs.perfectpalette.mix1000` |
| Point Value | 100 |
| Display Name | A Thousand Colors |
| Pre-earned Description | Mix 1,000 colors in Endless. |
| Earned Description | You mixed 1,000 colors in Endless. |
| Image | `mix1000.png` |

### 7. First Painting

| Field | Enter |
| --- | --- |
| Achievement ID | `com.jarheadlabs.perfectpalette.painting1` |
| Point Value | 10 |
| Display Name | First Painting |
| Pre-earned Description | Finish a painting. |
| Earned Description | You finished a painting. |
| Image | `painting1.png` |

### 8. Ten Paintings

| Field | Enter |
| --- | --- |
| Achievement ID | `com.jarheadlabs.perfectpalette.painting10` |
| Point Value | 25 |
| Display Name | Ten Paintings |
| Pre-earned Description | Finish 10 paintings. |
| Earned Description | You finished 10 paintings. |
| Image | `painting10.png` |

### 9. Fifty Paintings

| Field | Enter |
| --- | --- |
| Achievement ID | `com.jarheadlabs.perfectpalette.painting50` |
| Point Value | 100 |
| Display Name | Fifty Paintings |
| Pre-earned Description | Finish 50 paintings. |
| Earned Description | You finished 50 paintings. |
| Image | `painting50.png` |

### 10. Three Stars

| Field | Enter |
| --- | --- |
| Achievement ID | `com.jarheadlabs.perfectpalette.stars3` |
| Point Value | 25 |
| Display Name | Three Stars |
| Pre-earned Description | Finish a painting with three stars. |
| Earned Description | You finished a painting with three stars. |
| Image | `stars3.png` |

### 11. Master Painter

| Field | Enter |
| --- | --- |
| Achievement ID | `com.jarheadlabs.perfectpalette.master1` |
| Point Value | 75 |
| Display Name | Master Painter |
| Pre-earned Description | Finish a Master painting. |
| Earned Description | You finished a Master painting. |
| Image | `master1.png` |

### 12. First Exhibit

| Field | Enter |
| --- | --- |
| Achievement ID | `com.jarheadlabs.perfectpalette.exhibit1` |
| Point Value | 50 |
| Display Name | First Exhibit |
| Pre-earned Description | Finish every painting in an exhibit. |
| Earned Description | You finished every painting in an exhibit. |
| Image | `exhibit1.png` |

### 13. Five Exhibits

| Field | Enter |
| --- | --- |
| Achievement ID | `com.jarheadlabs.perfectpalette.exhibit5` |
| Point Value | 100 |
| Display Name | Five Exhibits |
| Pre-earned Description | Finish every painting in five exhibits. |
| Earned Description | You finished every painting in five exhibits. |
| Image | `exhibit5.png` |

### 14. Room of Gold

| Field | Enter |
| --- | --- |
| Achievement ID | `com.jarheadlabs.perfectpalette.goldroom` |
| Point Value | 100 |
| Display Name | Room of Gold |
| Pre-earned Description | Earn three stars on every painting in an exhibit. |
| Earned Description | You earned three stars on every painting in an exhibit. |
| Image | `goldroom.png` |

### 15. New Wing

| Field | Enter |
| --- | --- |
| Achievement ID | `com.jarheadlabs.perfectpalette.wing1` |
| Point Value | 50 |
| Display Name | New Wing |
| Pre-earned Description | Add a wing to your museum. |
| Earned Description | You added a wing to your museum. |
| Image | `wing1.png` |

## 3. Turn it on for the version

1. Apps > The Perfect Palette > the app version in the sidebar. Scroll down and select the checkbox next to Game Center.
2. For the leaderboard and each achievement: Add for Review. The first ones have to go in the same submission as the app version.
3. Once a version is approved with Game Center on, it can't be turned off for that version.

## Privacy labels

Nothing to add. Scores and achievements go to Apple only; we don't receive them.
