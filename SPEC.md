# Family Jeopardy: what to build

A Jeopardy-style quiz for a family evening. One Mac shows the board, the host judges answers from his phone, and players follow on their own phones.

`mockup.html` is the reference for the look and the rules. Open it and read it first. Its script is split into numbered sections: questions, game rules, text in both languages, drawings, screens. Reuse the rules, text, drawings and styles instead of rewriting them.

## How to work with me
- I am a beginner. I can read simple code but I don't write it. Explain each step in plain English and comment the code.
- Do one step at a time. At the end of each step, stop, tell me exactly how to test it, and wait for my OK.
- Tell me when I have to do something myself (install, login, click in a website) and give me the exact clicks.

## Tools
- Plain HTML, CSS and JavaScript. No framework and no build step.
- Hosting: GitHub Pages (public repository).
- Live sync: Firebase Realtime Database, free Spark plan. Never add a payment method or upgrade the plan.
- Before starting, check that Node.js is version 22 or later, because the Firebase CLI needs it.

## Pages
| File | Who | What |
|---|---|---|
| `board.html` | Mac | Lobby with QR code, board and ranking, question, final podium |
| `host.html` | Host's phone | Team, category, points, answer, right, wrong, hint, undo, timer |
| `index.html` | Players' phones | Join with a language and a team name, then score, medal, rank, gap, hints left, timer, rules |

Everything is one website with three addresses. The Mac opens `board.html`. Players scan the QR code on the Mac, which opens `index.html` with the room code already filled in. The host opens `host.html` from a second, smaller QR code that the Mac shows only when he clicks "Host". The "Host" button exists only in the lobby. After that, a click on Loki (the last cat on the lights, on the right) opens a pop-up with both QR codes, in case someone gets disconnected. Another click or Esc closes it. The timer keeps running, so the host can pause first.

Shared files: `game.js` (rules), `sync.js` (Firebase), `style.css`, `questions-1.js`, `questions-2.js`, and a `media/` folder for pictures and sounds.

## A full round
1. **Lobby.** The Mac shows a QR code and a 4-letter room code. Players scan it, choose French or English with a flag button, and type a team name. Names appear on the Mac. The host presses Start, and the playing order is drawn at random and then stays fixed.
2. **Pick.** The next team in the order picks. The host clicks the square on the Mac. The question opens and the timer starts at once on every screen. There is no start button for the timer.
3. **Judge.** The host presses right or wrong on his phone.
   - Right: the points are added, with confetti on that team's phone and on the Mac.
   - Wrong: a random team that has not tried yet gets 30 seconds to steal.
   - Everyone wrong: nobody scores.
4. **Answer.** The Mac shows the answer until the host presses "Back to the board". The square is then crossed out in red and cannot be opened again.
5. **End.** When every square is used, the Mac shows the podium show (`podium.js`): a spotlight finds the third place (left), the second (right), then the winner with a crown, confetti and fireworks. Each team is shown by its cat. Then the results appear on the right: points, right answers, steals, mistakes, points missed, fastest answer, best streak and up to three fun titles. Teams with the same score share a place and appear together. After a reload the results show at once; "Replay" plays the show again. `board.html?podium=3` plays it with invented teams (2 to 8) and saves nothing. The host can also end the game early, but only after a full round, so every team has had the same number of picks. If he presses "End game" in the middle of a round, the game finishes that round first.

## Rules
- Time to answer: 60 s for 100 and 200, 90 s for 300 and 400, 120 s for 500. Steals: 30 s.
- At zero the snowball and the snowman fall off the ledge. The answering team's phone shows only "ANSWER NOW!" in big red letters and shakes. It also vibrates on phones that allow it (Android; iPhones don't let websites vibrate). The game never judges by itself: the host decides.
- The host can pause and resume the timer. While paused, the question is hidden on the Mac so nobody gets extra thinking time, and the snowman dances until the game resumes.
- Each steal takes 100 points off 200, 300 and 400 squares, never below 100. Squares worth 100 and 500 never drop.
- A wrong answer never lowers a team's total. A total never goes below 0.
- Hints: only for the team that picked, before any steal, on 200, 300 and 400. Two per team per game. A hint costs 100 points from the total, or nothing at 0. The host gives it from his phone and it appears on the Mac.
- Background music: the Mac loops `media/music.mp3` if that file exists, and gets quieter during a question. The host turns it on and off from his phone. If the file is missing, hide the button and show no error. Only `board.html` loads the music, never the phones. The file may be about an hour long: before the first push, check its size and, if it is over 50 MB, tell me how to make it smaller, because GitHub rejects files over 100 MB.
- The host can undo his last actions, one at a time, and correct any score by hand.
- Works with 2 to 8 teams.

## Languages
- Each player chooses French or English when joining. Their phone, rules included, uses only that language.
- The Mac shows one language at a time: the language of the team whose turn it is. That covers the category names, the question, the hint and the messages. When a steal goes to a team with the other language, the Mac switches.
- The answer screen shows both languages if the teams chose different ones.
- The lobby on the Mac shows both. The host's phone is in English, but shows the category, the answer and the rules in both languages.

## Look
- Keep the Christmas scene: snow, lights and trees, with six cats hanging from the lights: Ted, Tater, Alice, Marvel, Christopher and Loki, clear of the title. On the board, Santa flies past pulled by four Valais Blacknose sheep, then Lily the black bearded collie chases a stray sheep, then Archie the pomsky and Violet the westie chase a red ball they never catch, then Bilbo and Poppy the bearded dragons chase a cockroach that always gets away. They take turns, stop during a question, and never cover the ranking. The drawings live in `draw.js`.
- Avatars: when joining, each team chooses one of eleven characters: the six cats, the dogs Archie, Violet and Lily, and the bearded dragons Bilbo and Poppy. Each one can only be chosen once. Its face shows next to the team name in the lobby, the ranking, the question and the final ranking, and on the team's phone.
- Music stays in the background: volume 0.3 on the board and 0.1 during a question.
- Pictures: a question can have `img` (shown with the question) and `imgA` (shown with the answer), both files in `media/`.
- The ranking uses gold, silver and bronze medals, on the Mac and on the phones. Fourth place and below get a plain disc.
- The timer is a snowman rolling a snowball from right to left.
- Player phones show a short joke that depends on their rank.

## Things that must not break
- Timers: store one end time in the database and let each device count down to it. Correct for clock differences with Firebase's `.info/serverTimeOffset`.
- A phone that locks, reloads or loses its connection comes back to the same team and score. Keep the screens awake where the browser allows it.
- Reloading the Mac does not lose the game.
- Save and continue later: the game is always saved. When I open `board.html` again, even days later, it offers "Continue the last game" or "New game". Scores, used squares, hints and the playing order are all kept. Phones reconnect to their team by themselves. If a phone has forgotten its team, the player can pick it from a list.
- Two quick taps on right or wrong count once.
- Browsers block sound until someone clicks, so the Start button on the Mac must unlock it.
- Database rules: access only inside one room, no listing of rooms, and no access to anything else.
- No real names, ages or other personal details anywhere in the repository.

## Questions
- Two boards: `questions-1.js` and `questions-2.js`, chosen in the lobby. A new game starts on board 2. The number of categories can change.
- Each question has French and English text, an answer in both languages, an optional hint in both languages, and optional media: up to three emojis, a picture, a zoomed-in picture, or a sound.
- Zoomed-in pictures start close up and zoom out when the answer is shown.
- Board 1 categories: Cinéma, Arts, Animaux, Gastronomie, Alcool, Véhicules, Jeux vidéo, YouTube, Histoire, Géographie, Sciences, Noël. That makes 60 squares, so 2, 3, 4, 5 or 6 teams all get the same number of picks.
- Use the questions from the mockup for now. The final file, `questions-1.js`, will come later.

## Steps
1. **Sync test.** Set up GitHub Pages and Firebase. Make one bare page where a button on my phone changes a score in two windows on my Mac. Nothing else.
2. **Lobby.** QR codes, languages, team names, random order.
3. **Full game** with the questions from the mockup: board, question, host phone, player phones, timers, pause, steals, hints, undo, languages, rules page, and the Christmas look from the mockup.
4. **Real questions**, pictures and sounds.
5. **Fun extras**: the final podium (done). Sound effects (not done).

## Statistics and small touches
- `game.js` keeps counters for each team in `st` (right answers, steals, mistakes, points missed, fastest answer, streaks, hints). They are only shown at the end and never change a score. Undo restores them too.
- The Mac has a Christmas cursor (`media/cursor*.png`, `media/hand*.png`), squares pop out under it, and a question grows out of its square.
- Full screen: a button at the bottom left of the Mac page (or the F key) hides the browser's bars. It disappears while full screen is on; Esc leaves it. Never use `alert` or `confirm` on the Mac page, because they close full screen: "New game" asks for a second click instead.
