# Game dashboard skill

Turn boring work into a little pixel-art building. Each part of your work is a room. Small workers carry the real jobs around, and when there is nothing to do, they fall asleep.

This is an agent skill: instructions that your AI coding agent reads and follows. It comes with a small bakery that you can open and play with.

![The bakery at night: a robot carries a loaf to the mixing room, the others sleep](bakery.png)

## Try the bakery

Download [`starter/index.html`](starter/index.html) and open it in your browser. It installs nothing. The buttons under the picture show a quiet night, a new order, and what happens when something breaks.

## Use it

Install it with the [Skills CLI](https://skills.sh/docs/cli):

```sh
npx skills add amrtawfik160/skills --skill game-dashboard
```

Or copy this folder into your agent's skills folder, for example `~/.claude/skills/game-dashboard`.

Then tell your agent what you want to see:

> Use the game-dashboard skill. I run an online shop. Show me my orders as a little post office: new, packed, sent. Ask me what you need to know first.

## What is in it

- `SKILL.md`: how to turn work into a place, keep the picture honest, and check it
- `reference/art.md`: how to draw it if you cannot draw
- `starter/index.html`: the bakery, one file, all of its art drawn in code

The bakery and everything in it is made up.

## License

MIT, the art too. Use it for anything.
