<img src="assets/icon.svg" width="64" height="64" alt="">

# Dungeon Jeopardy

**[Play it here](https://lanceqt.github.io/a-little-test/)**

A Dungeons & Dragons Jeopardy board for New Year's Eve. It is plain HTML, CSS and JavaScript with no build step, and it works offline apart from the phone buzzers.

## Play

Open `index.html` in a browser, ideally on a TV. One person hosts and runs the board.

1. Enter two to six teams. Each one rolls initiative, and the highest roll picks first.
2. Pick a room, read the clue aloud, and mark each answer right or wrong. Wrong answers lose gold.
3. One hidden room is a Natural 20. The team that finds it wagers and plays it alone.
4. Finish with the final boss. Teams write their wagers and answers on paper.

Closing a clue before revealing or scoring it leaves it unplayed. To fix a score, reopen the room and change the marks. Click a team's score to give it the next pick.

Progress is saved in the browser, so refreshing is safe.

| Key | Action |
| --- | --- |
| B | Open the phone buzzers |
| T | Start the timer |
| R | Reveal the answer |
| M | Turn sound on or off |
| 1 to 6 | Mark that team right |
| Shift + 1 to 6 | Mark that team wrong |
| Esc | Back to the board |

## Sound

The board plays a ticking clock, buzzers, fanfares and music for the final boss, so connect it to good speakers. Click **Sound** or press M to turn it off. Phones stay silent.

## Phone buzzers

These need the game to be opened from a web address, not from a file.

1. Start a game and click **Phone buzzers**. Players scan the QR code or open the link, then pick a name and team. Each game gets its own link.
2. On a clue, click **Open buzzers** when you want players to race. The first buzz locks everyone else out and starts the timer.
3. Mark a team wrong and the buzzers open again for the teams that have not missed.

Messages travel through free public MQTT relays (HiveMQ, with EMQX as a backup), so players can be on any Wi-Fi or mobile data. Everything is encrypted with a key that is only in the QR code link, and the board signs its messages so a player can't pose as it. The relays are run by other companies and come with no guarantee, so be ready to play with raised hands if both are down.

## Host answers

Open `answers.html` to see every answer. Keep it off the shared screen.

In the same browser as the board, in its own window, it follows the game: it shows the current clue, its answer, and which teams can still answer.

On a phone or in a different browser, click **Copy game code** on the setup screen or the board, send it to that device and paste it in. The code isn't shown on screen, because anyone who has it can see every answer. If the browser blocks copying, it appears for 15 seconds instead. Then tap a clue on the mini board to see its answer.

## Random games

Every new game deals a random board from `questions.js`: six categories, all about D&D. Each clue is picked at random for its value, and so is the final boss. The browser remembers what it has dealt and favors whatever has come up least.

## Change the questions

Edit `questions.js`, then check it with `node tools/check-questions.js`. A game in progress keeps the questions it started with.

The host answers page on another device deals from its own copy of the questions, so refresh both pages after publishing a change and before starting a game.
