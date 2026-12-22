# Decision cards for Claude

A Claude Code skill. When a choice really matters, Claude stops writing paragraphs and shows one card: the question, two or three options, and what each one changes for you.

![A decision card: progress bar, question, and two options, one recommended](card.webp)

*The cards are in French.*

## Why

Long AI answers bury the question. A card asks one thing, in your words, and a click answers it. The skill also tells Claude when **not** to use a card: small, reversible choices get one line of text.

## Three kinds of card

| Card | When | What you get |
|---|---|---|
| Decision | A choice that is costly to undo | Two or three options, one recommended |
| Approval | A design or a plan is ready | Five points at most, then yes or a change |
| Action | Only you can do it | Steps to tick, with commands to copy |

## How it works

Claude only writes the data. `carte.js` draws the card, so every card looks the same and costs few tokens.

```js
carte({
  phase: 1,
  question: "Where should the app keep its data?",
  options: [
    { id: "A", titre: "On this computer", effet: "Works offline, but only here", reco: true },
    { id: "B", titre: "On the home server", effet: "Available everywhere, needs the network" }
  ]
})
```

## Let an AI set it up

No need to know how to code. Give this message to an AI agent that can run commands on your computer, such as Claude Code or Codex:

```text
Set up https://github.com/MAt1l0rd/carte-decision on my computer.
Read AGENTS.md in that project first and follow it. I am not a programmer.
```

It asks before installing anything, and leaves passwords and keys to you.

## Install it yourself

Copy `SKILL.md` and `carte.js` to `~/.claude/skills/carte-decision/`. Open `demo.html` to see the three cards without Claude.

MIT licence.
