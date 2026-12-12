# The Thirteenth Room

You are on the night shift at the Hôtel Belle Lune. One of thirteen rooms is hiding a small ghost. The concierge, pianist and other staff have left enough clues to work out which one.

Open [dist/index.html](dist/index.html) in a modern browser. No installation, connection or third-party libraries are needed to play.

## Working the desk

- Read the reports. Every statement is true. The first floor has rooms 01–04, the second has 05–08, and the third has 09–12. Room 13 is alone in the penthouse. Adjacent rooms share a wall on the same floor.
- Select a window to inspect its curtains and furnishings. Use **Rule out** to mark an unlikely room, or **Restore** to clear its mark. Arrow keys move focus between windows. Enter or Space selects a room.
- Tap a report to light up all its matches. **Hint** replaces your marks using the first report, then adds the next report with each tap.
- Ring a room's bell to test the answer. A wrong call reveals a conflicting report. Solve without a wrong call or a hint to earn a flawless night.
- **Nights** lists twelve stories and 9,999 numbered extras. **Daily** opens the current UTC mystery. Progress is saved locally if the browser permits it. Review a solved night to replay it.

## Verification

Run `node verify.cjs` in this directory with Node.js 18 or later. The verifier independently checks room relationships, clue matches, progressive hints, and the unique solution. It tests all twelve stories, all numbered extras and a year of daily mysteries. Removing any single report must leave at least two possible rooms.

[The generator](dist/mysteries.js) and [the illustrated façade](dist/facade.js) share the same room data. The bundled [DM Sans](dist/assets/dm-sans-license.txt) and [Fraunces](dist/assets/fraunces-license.txt) fonts are distributed under the SIL Open Font License.

Part of [Pocket Arcade](https://github.com/FengyanWong/pocket-arcade). [Browse the GitHub topic](https://github.com/topics/fengyanwong-arcade).
