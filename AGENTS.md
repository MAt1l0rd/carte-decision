# Setup guide for AI agents

You are helping someone install a Claude skill that shows decision cards. Goal: the skill is in their Claude folder and a first card appears. The [README](README.md) explains the project.

## Rules

- The person may know nothing about code. Speak their language, avoid jargon, and give one step at a time.
- Do the work yourself. Only leave them what you cannot do: signing in, pasting a secret, clicking in a window.
- Before installing a program, say what it is and why, then wait for a yes. Never use administrator rights.
- If a step fails, read the error and fix the cause. Do not go on as if it had worked.
- Check each result yourself before saying it works.
- If you cannot run commands on their computer, say so, then give them one command at a time and ask what they see.

## Before you start

- The skill is made for Claude Code. Cards are drawn in the Claude desktop app. In a terminal, the same content appears as text. Other AI tools do not load it by themselves.
- The cards and the instructions in `SKILL.md` are in French. Say so, and offer to translate the installed copy of `SKILL.md`. The labels drawn by `carte.js` would stay in French.
- Each card loads `carte.js` from the public jsDelivr service, at a fixed version. The content of the card is not sent there.

## 1. Get the files

Skip this if you are already in the project folder.

- With git: `git clone https://github.com/MAt1l0rd/carte-decision.git`
- Without git: download and unzip <https://github.com/MAt1l0rd/carte-decision/archive/refs/heads/main.zip>

Open `demo.html` in their browser to show the three cards. **Check:** a click on an option shows the message Claude would receive.

## 2. Install the skill

The destination is `.claude/skills/carte-decision/` in their home folder: `~/.claude/skills/carte-decision/` on macOS and Linux, `%USERPROFILE%\.claude\skills\carte-decision\` on Windows.

1. If that folder already exists, stop and ask before replacing anything.
2. Create it, then copy `SKILL.md` and `carte.js` into it.

**Check:** both files are there, and the first line of `SKILL.md` is `---`.

## 3. Try it

Ask them to open a new Claude Code session, then type:

> /carte-decision Je veux créer une app de recettes. Aide-moi à choisir où garder les données.

A card with two or three options should appear. If it says « Carte indisponible », the network blocks jsDelivr: `SKILL.md` explains how to use the local `carte.js`.

## 4. Before you leave

Tell them that Claude will now use a card by itself when a choice really matters, and that deleting the `carte-decision` folder removes the skill.
