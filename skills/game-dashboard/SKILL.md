---
name: game-dashboard
description: Build a dashboard that looks like a small video game, a pixel-art building where each part of the work is a room, little workers carry real jobs from room to room, and everybody sleeps when there is nothing to do. Use when someone wants a game-like, pixel-art or "living" screen for their agents, automations, orders, builds or any other work, or wants to turn a plain status page into a place.
---

# Game dashboard

A plain dashboard asks you to read it. This one you look at: lights on means work, a sleeping worker means there is none, a yellow sign means it needs you.

The one rule everything else serves: **the picture never lies.** If a worker walks, a real job moved. If you add movement for beauty, people stop believing the rest.

Start from [`starter/index.html`](starter/index.html), a made-up bakery in one file with no installs. Open it, press the buttons under it, then turn it into the user's own place. It is drawn for a few jobs at a time, and its art belongs to the bakery, so expect to replace parts 1 and 4 whole.

## 1. Ask before you draw

Get these from the user or from their system, in plain words:

1. What work happens, and what are its 3 to 6 steps?
2. Who does each step: an AI agent, a script, a person?
3. What travels through the steps: an order, a ticket, a video, a build?
4. When does it need the user?
5. How does it break, and how would the user know?
6. Where can the screen read all this: a file, an address, a database?

If nothing can be read yet, build with made-up states and say on the screen that they are made up. If the user cannot answer now, choose for them, and tell them what you chose.

## 2. Turn the work into a place

Choose a place that fits the user's work and that they would enjoy: a bakery, a ship, a post office, a greenhouse. Never copy the bakery, or a game that exists.

| In the work | On the screen |
|---|---|
| A step | A room, with one object that tells what happens there |
| Whoever does the step | A worker in that room |
| One job | One thing that is carried, always the same thing |
| The job is in this step | Lights on, worker awake, the thing stands there |
| The job goes to the next step | The worker carries it there and walks back |
| Nothing to do | Lights off, worker asleep |
| A person has to decide | A yellow sign over the worker |
| It broke | A red sign, and words that say what to do |
| The news stopped | Everything stands still and dim, with the time of the last news |

Write this table for the user's own work and show it to them. Go on when they agree. Changing a row now is free.

Start with 4 rooms. Add a second building only when the first is full.

## 3. One state, read by everything

The drawing reads one small object and nothing else:

```json
{
  "readAt": "2026-05-04T08:00:00Z",
  "jobs": [
    { "id": "a1", "name": "Rye loaf", "room": "oven", "status": "working", "note": "" }
  ]
}
```

- `status` is `working`, `waiting` or `stuck`. A finished job leaves the list. If the user wants to see it, give finished work a room of its own and count it there in words.
- `readAt` is when the facts were read at their source, not when the page loaded.
- Write one small adapter from the user's system to this object. The drawing never talks to the system.
- Leave out what the screen does not show. Never put a key, a password or a customer's details in it: whoever opens the page can read all of it.

## 4. Keep the picture true

- **Asleep is the resting state.** Do not fill a quiet moment with fake work.
- **Decoration must not look like data.** No loaf on the shelf if a loaf means a finished job, and no wall clock with a wrong time.
- **Old news looks old.** After a time you choose, stop the movement and say since when.
- **A failed read keeps the last picture** and lets it grow old. It never becomes an empty, peaceful room.
- **A job in a room that does not exist is said in words**, never dropped.
- **Movement follows the state, never the other way round.** When a job jumps two rooms, the worker goes straight to the last one.
- **A pretend mode says that it is pretend**, on the screen, all the time.

## 5. Draw it

Read [`reference/art.md`](reference/art.md) before the first rectangle. In short: draw small, enlarge by whole numbers only, light from the top left, few colours, and a dark edge around everything that can be used.

Make the art yourself, in code or in a pixel editor. Do not take sprites, tiles or fonts from a game or a site unless their licence allows it, and keep that licence next to the file.

## 6. Say it in words too

A canvas is invisible to a screen reader and hard to read on a phone. So next to the picture, in normal HTML:

- one sentence that sums it up: "Rye loaf waits for you."
- every room as a real button with its state
- the note of a job that waits or is stuck, with what to do next

Someone who cannot see the picture must miss nothing but the fun. Never write small words inside the pixel art. Respect the setting for reduced motion: things then appear in their new room without the walk.

## 7. Build in this order

Stop after each step, open the page and look at it.

1. Rooms as flat coloured boxes, with the words beside them, on made-up states.
2. The five states: asleep, working, waiting, stuck, no news.
3. The art of the rooms and the workers.
4. The walk between the rooms.
5. The real source in place of the made-up one.
6. Extras that are also true: the user's own day and night, or the weather where they live.

Most of the joy is in steps 2 to 4. Do not start with step 6.

## 8. Check it before you call it done

Take a screenshot of each and look at it:

- [ ] All five states, on a wide screen and at phone width.
- [ ] Covered up, does the picture alone answer "is it working, and does it need me"?
- [ ] Covered up, do the words alone answer the same?
- [ ] Turn the source off (a small test server that stops answering will do). Does the screen say that the news stopped?
- [ ] Move a job twice, quickly. Is there still one job on the screen?
- [ ] Put as many jobs in one room as a busy day brings. Can you see them all, or a count? Move two at once: is neither lost on the way?
- [ ] Send a room name that does not exist. Is the job named in words?
- [ ] With reduced motion on, is each job in the right room at once?
- [ ] Leave the page in a hidden tab for a minute. Does it come back in order?

Then try it for a day. Remove every movement that you stopped noticing, and every one that made you worry for nothing.

## Before anyone films or shares the screen

Switch to the made-up states, or hide names, amounts, addresses and account names. A screen like this is nice to film, and that is how private work ends up in public.
