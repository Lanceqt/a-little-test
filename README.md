<img src="assets/icon.svg" width="64" height="64" alt="">

# Dungeon Jeopardy

A Dungeons & Dragons Jeopardy board for New Year's Eve. It is plain HTML, CSS and JavaScript with no build step, and it works offline.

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
| T | Start the timer |
| R | Reveal the answer |
| 1 to 6 | Mark that team right |
| Shift + 1 to 6 | Mark that team wrong |
| Esc | Back to the board |

## Host answers

Open `answers.html` to see every answer. Keep it off the shared screen.

In the same browser as the board, in its own window, it follows the game: it shows the current clue, its answer, and which teams can still answer.

On a phone or in a different browser it can't follow the game. Tap the clue on the mini board to see its answer.

## Change the questions

Edit `questions.js`.
