# Editing the art

Open a PNG, draw over it, and save it with the same name and the same canvas size.
To see your changes, double-click `play.command` in the game folder, then refresh the page after each save.
(Opening index.html directly works, but with no sound and everyone in the same colors.)

- Never resize the image. One pixel here is one chunky pixel in the game.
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
| thrower.png | 24x32 | empty-handed, holding a fish up, walking out 1, walking out 2 |
| fish-king.png, fish-coho.png, fish-pink.png | 32x16 | 1, facing right (the game spins it) |
| slap.png | 32x32 | 1 |
| boss.png | 96x96 | point 1, point 2 |
| background.png | 180x320 | 1: bay, floor and fish tray, behind everyone |
| stalls.png | 180x320 | 1: drawn over the crowd; keep the middle transparent |
| gameover.png | 180x320 | 1: room and door, behind the boss |

For people, the feet go on row 28, counting from 0 at the top, and the body is centered on column 12.
Don't draw the fish in the thrower's or customer's hands. The game adds it.

In an editor such as Piskel, import the file as a sprite sheet with the frame size above,
and export it as a single-row sheet with no gaps.

## Marker colors

In passerby.png and customer.png, the game swaps these exact colors to make everyone look different.
Any other color stays as you drew it.

| Part | Main | Shading |
|---|---|---|
| Shirt (passers-by only) | `#ff7aa2` | `#b85875` |
| Skin | `#f6cfae` | `#b1957d` |
| Hair | `#a0522d` | `#733b20` |
