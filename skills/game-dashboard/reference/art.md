# The art

You do not have to be able to draw. A room is about twenty rectangles.

## The grid

- Pick one small picture size and draw everything on it. The bakery is 320 by 164.
- Enlarge it by whole numbers only: 2, 3 or 4 screen pixels for each art pixel. At 2.5 some pixels become fatter than others, and the picture looks broken. Count real screen pixels (`devicePixelRatio`), not CSS pixels.
- Turn smoothing off: `imageSmoothingEnabled = false`, and `image-rendering: pixelated` on the canvas.
- Round every position before you draw. A worker at 41.6 shimmers.

## Light

- Choose one side for the light, for the whole world. Here it is the top left.
- Give each material three tones: dark, middle, light. The light tone goes on the top and left edge, the dark tone on the bottom and right.
- Move the hue too. Shadows lean to blue or purple, light leans to yellow. The same colour with black mixed in looks dirty.
- Put a one-pixel dark edge around things that stand in front. Leave it off for what is painted on the wall.
- Use a very dark purple or blue for that edge, never pure black.

## Colour

- 16 to 24 colours in total. Write them down once, by name.
- One wall colour for each room, so a room is known before its objects are.
- Keep two colours for signals, here yellow and red, and use them for nothing else.
- The brightest thing on the screen is what needs a person.

## Light means work

Draw every room fully lit. For a sleeping room, lay one dark blue rectangle at about 60 per cent over it. For a working one, add a soft cone under the lamp. This single trick makes the screen readable from across the room.

## Workers

- 12 by 14 pixels is enough. A big head and two bright eyes make it alive.
- Three poses carry it: stand, step, sleep. Swap stand and step about 7 times a second while it walks, and lift it by one pixel now and then while it works.
- Write a pose as rows of letters, one letter for each colour. Then you can see it in the code and change it there.
- A sleeping worker sits lower than one that is awake, so the outline alone tells them apart.
- Speed: about 30 art pixels a second. Slower feels stuck, faster looks nervous.

## Objects

- One object tells what the room does: an oven, a bowl, a desk with cards. Place it first, and large.
- Add two or three small things. Then stop, and leave wall and floor empty where the worker walks.
- Keep the place where a job stands free, and always the same.

## Speed of the page

- Paint what never moves once, into a hidden canvas, and copy that picture in each frame.
- Work out positions from the time that passed, not from the number of frames, and cap that time. A tab that was hidden for an hour must not throw a worker through a wall.
- One canvas is enough for hundreds of small things. You need no game engine.

## When it looks wrong

| You see | Do this |
|---|---|
| Flat and childish | Three tones for each material, with the light tone on top |
| Noisy | Remove textures first, then small objects |
| Muddy | Fewer colours, further apart in brightness |
| Blurry | A scale that is not a whole number, or smoothing that is still on |
| Nothing stands out | Turn the lights off where nobody works |
