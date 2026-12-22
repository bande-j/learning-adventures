# Kids Learning Adventure — new game (own GitHub repository)

This is a separate game from "Reynard & Uriel's Learning Adventure". Anyone can install it, type their own
name, and play. Several children can share one phone.

## Files (upload all of them to the MAIN page of a NEW repository, with these exact names)
| File | What it does |
|---|---|
| `index.html` | The game |
| `status.json` | The switches (trial, payment, who may play) |
| `controlpanel.html` | Easy panel that writes `status.json` for you |
| `manifest.webmanifest`, `icon-192.png`, `icon-512.png` | Let phones install it like an app |
| `sw.js` | Lets it work offline after the first visit |

## Put it online (free)
1. On github.com create a **new public repository**, for example `learning-adventure` (do not reuse the old one).
2. **Add file → Upload files**, drag in all the files above, **Commit**.
3. **Settings → Pages → Deploy from a branch → main → / (root) → Save**.
4. After a minute the game is at `https://YOUR-NAME.github.io/learning-adventure/`
   and the control panel at `.../controlpanel.html`.
5. Android: open the link in Chrome → ⋮ → **Install app**. iPhone: Safari → Share → **Add to Home Screen**.

The game finds `status.json` by itself, so nothing needs to be edited when you choose the repository name.

## How the game works
- **First start:** it asks for the player's name and a friendly animal. Names are only kept on that phone.
- **Several players:** "➕ Add a player" on the welcome screen. "✏️ Edit players" renames or removes
  (removing asks a grown-up question). Each player has their own points, stars and levels.
- **Praise:** the game uses the player's name when it praises them.
- **Lessons (19):** Letter Lab (names, sounds, tracing letters and numbers), Alphabet, Reading & Spelling,
  Counting, Add & Subtract, Shapes, Telling Time, Days of the Week, Months of the Year, Animals,
  African Animals, Fruits, Local Foods, Colours, Kitchen Things, Home Things, Body Parts,
  Family & People, ICT Tools.

## Free trial, then payment
Open the control panel and look at **2. Free trial and payment**.
1. Tick **Free trial, then only the free lessons**. Choose the number of trial days.
2. Tick the lessons that stay **free** after the trial (the others show a 🔒).
3. Type your **WhatsApp number** with the country code, add your **plans and prices**, and edit the message.
4. Copy the result into `status.json` on GitHub (button in section 4) and commit.

What the player sees: a banner "Free trial: 5 days left". When the trial ends, free lessons stay open and the
others ask a **grown-up question**, then show your payment screen with a green **Pay on WhatsApp** button
(your number is not shown as text; the chat message already names the player and the plan).

### When someone pays
1. Section 3 → **➕ Add a person**, type the name, tap 🎲 for a code, tap **+1 month / +6 months / +1 year**.
2. Tap **📋 Copy activation message** and send it to the customer on WhatsApp.
3. Copy the result into `status.json` on GitHub and commit.
4. The customer taps **🔑 Access code** in the game's menu (or "I have my code" on the payment screen) and types the code.
   All lessons open until the end date. After it, the game goes back to the free lessons.

To block one person, untick **Allowed to play**. Change the date to extend or shorten a pass.
Use **⬇️ Load what is on GitHub now** first if you are on a different phone or computer.

## Good to know
- The trial and passes are **friendly locks**, not copy protection. Clearing the game's data starts a new trial,
  and the files are public on GitHub. Putting the clock back does not extend a trial or pass.
- Turn the trial ON only when the WhatsApp number and prices are filled in. The panel warns you if they are missing.
- "Private mode" (section 3) means only people with a code can play at all (no trial).
- Payment is done by chat and mobile money by you, so nothing sensitive is stored in the game.
- If you make an APK, type your full `status.json` address in `CONFIG_STATUS_URL` near the bottom of `index.html`
  and rebuild it. Apps made this way usually cannot talk: use **🔊 Sound checks** in the menu to see.
- If you ever use Google Play, read its rules about taking payments outside Google Play first.

## Updating later
Replace `index.html`, change `learn-adventure-v1` in `sw.js` to `v2`, change `APP_VERSION = 1` to `2` in `index.html`,
and set the latest version to 2 in the control panel. Phones then show "A new version is ready - tap to update".
