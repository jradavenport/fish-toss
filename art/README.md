# Editing the art

Open a PNG, draw over it, and save it with the same name and the same canvas size.
To see your changes, double-click `play.command` in the game folder, then refresh the page after each save.
(Opening index.html directly works, but with no sound and everyone in the same colors.)

- Never resize the image. One pixel here is one chunky pixel in the game, except in background.png and stalls.png.
- Use the hard pencil, and keep the background transparent.
- Keep feet on the same row in every frame, or people will bob up and down.
- Draw walkers facing right. The game flips them to walk left.
- To go back to the built-in drawing, delete the PNG.

## Files

Frames sit side by side, left to right.

| File | One frame | Frames |
|---|---|---|
| passerby.png | 24x32 | walk 1, walk 2, slapped walk 1, slapped walk 2 |
| customer.png | 24x32 | wave 1, wave 2, holding a fish, storm off 1, storm off 2, slapped 1, slapped 2 |
| thrower-neutral.png, thrower-ready.png | any size | 1: feet at the bottom edge |
| thrower-walk-1.png, thrower-walk-mid.png, thrower-walk-2.png | any size | 1: walking out at game over, feet at the bottom edge |
| word-king.png, word-coho.png, word-pink.png | any size | 1: the names in orders |
| word-king-bold.png, word-coho-bold.png, word-pink-bold.png | any size | 1: thicker names for the tray |
| dot-1.png to dot-3.png | any size | 1: white, the game colors them; for aiming, the how-to-play hint and the version number |
| word-slap.png, pow-1.png, pow-2.png | any size | 1: the word on a hit, and the bursts behind it and the fish |
| bubble-1.png to bubble-3.png | 60:53 | 1: speech bubbles, the bottom 10 of the 53 is the tail |
| swear-at.png, -hash, -and, -dollar | any size | 1: what a customer who gave up says |
| shout.png | any size | 1: ! ? ! from anyone slapped |
| word-nope.png, word-score.png, tap-to-start.png, tap-to-restart.png | any size | 1: white, the game colors them |
| digit-0.png to digit-9.png, digit-plus.png | any size | 1: white, the game colors them; for the score and +1 |
| strike.png | any size | 1: white, the X marks at the top; the game colors and fills it |
| get-on-out.png | any size | 1: the game over words, with an arrow to the door |
| sound-on.png, sound-off.png | any size | 1: the mute button |
| customer-up.png | any size | 1: waiting customer, feet at the bottom edge; marker colors below |
| customer-walk-1.png, customer-walk-2.png | any size | 1: a customer who gave up, walking right; marker colors below |
| coffee-up.png, coffee-walk-1.png, coffee-walk-3.png, coffee-walk-4.png, coffee-spill.png | any size | 1: the coffee drinker, a customer or passer-by, walking left; spills when slapped; marker colors below |
| woman-up.png, woman-walk-1.png, woman-walk-2.png | any size | 1: a customer or passer-by, walking right; hands up to order or when slapped; marker colors below |
| dogwalk-1.png to dogwalk-3.png | any size | 1: a man walking his dog, to the right; the dog is in the hair marker color |
| jogger-1.png, jogger-2.png, jogger-3.png | any size | 1: a jogger with earbuds, running left; the track suit is in the shirt marker color |
| note-1.png to note-5.png | any size | 1: music notes that float up from the jogger; white, the game tints them |
| nana-up.png, nana-walk-1.png, nana-walk-2.png | any size | 1: a grandmother with a book, a customer or passer-by, walking right; marker colors below, the skirt as pants |
| bike-1.png to bike-3.png | any size | 1: a cyclist riding to the right, three pedal positions in order; the bike frame is in the shoe marker color |
| word-paused.png, word-resume.png, word-restart.png, word-sound.png, word-on.png, word-off.png | any size | 1: white lettering for the pause menu, tinted by the game |
| button-1.png to button-3.png | any size | 1: the pause menu's buttons, top to bottom, white for tinting |
| pause-button.png | any size | 1: the pause button at the top |
| hint-circle.png, hint-arrow-1.png to hint-arrow-3.png | any size | 1: the how-to-play hint, white for tinting; the arrows share one frame |
| bigfoot-1.png, bigfoot-4.png, bigfoot-5.png, bigfoot-hit.png | any size | 1: Bigfoot, three steps walking right (4 comes between the others), and falling |
| ferry.png | any size | 1: a ferry on the bay, heading left |
| snowman-1.png, snowman-2.png, snowman-splat.png | any size | 1: a waving snowman, two poses, and blown up by a fish; only when it snows |
| hat-1.png to hat-3.png | any size | 1: the snowman wears one, and they blow across like the cup |
| cloud-1.png to cloud-3.png | any size | 1: white clouds, tinted for rain and snow |
| flake-1.png to flake-3.png, snow-pile-1.png to snow-pile-4.png | any size | 1: falling snow, and snow on the ground (snow-pile-3 isn't used in the game) |
| drop-1.png to drop-4.png, splash-1.png to splash-3.png, puddle-1.png to puddle-4.png | any size | 1: falling rain, and rain on the ground |
| umbrella.png, eagle.png, eagle-down.png | any size | 1: the eagle faces right, wings up and wings down |
| cup.png | any size | 1: a coffee cup that blows across |
| lemonade-cart.png | any size | 1: wheels at the bottom edge |
| lemonade-man-1.png, lemonade-man-2.png | any size | 1: walking left, feet at the bottom edge; he pulls the cart |
| fish-king.png, fish-king-special.png, fish-coho.png, fish-pink.png | any size | 1, facing right (the game spins it) |
| slap.png | 32x32 | 1 |
| boss-kick.png, boss-ready.png | any size | 1: the boss on the game over screen, kicking to the right |
| background.png | 720x1280 | 1: bay and floor, behind everyone |
| stalls.png | 720x1280 | 1: stalls, fish tray, ice counter and pig, drawn over the crowd; keep the middle transparent |
| gameover.png | 720x1280 (or 1, 2 or 3 times 180x320) | 1: scanned room with the exit, behind the boss |
| paper-rules.png, paper-card.png | any size | 1 each: papers that swing on the corkboard |

background.png and stalls.png are sharper than the rest: 4 pixels to each chunky one.
The game also takes them at 180x320, 360x640 or 540x960.

The fish and the thrower are scanned drawings, trimmed to their edges with a transparent background.
Their size in the game is set by `wide` in the `ART` table in index.html, not by the size of the picture.

For passers-by and customers, the feet go on row 28, counting from 0 at the top, and the body is centered on column 12.
Don't draw the fish in the thrower's or customer's hands. The game adds it.

In an editor such as Piskel, import the file as a sprite sheet with the frame size above,
and export it as a single-row sheet with no gaps.

## Marker colors

In passerby.png, customer.png and the customer- pictures, the game swaps these exact colors to make everyone look different.
Any other color stays as you drew it.

| Part | Main | Shading |
|---|---|---|
| Shirt (passers-by only) | `#ff7aa2` | `#b85875` |
| Skin | `#f6cfae` | `#b1957d` |
| Hair | `#a0522d` | `#733b20` |
