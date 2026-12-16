---
layout: default
title: "4. Change the game"
parent: "Week 1: Reaction game"
grand_parent: "Weekly lessons"
nav_order: 4
lesson: true
---

# 4. Change the game

You can read the game, so now you can change it. You don't need much: often a single number makes it feel different.

## Work like this

1. **Keep a copy** of the working game on your laptop.
2. Change **one thing**.
3. **Say what you expect** before you save.
4. Save and play.
5. Surprised? Find out why before you change anything else.

If you change three things at once and it breaks, you won't know which one did it.

## Small changes

Find the line yourself. Open the hint only if you're stuck.

### A. Your own colours

Give one player a different colour when they win.

<details markdown="1">
<summary>Hint</summary>

The colours are in the Variables part. The order is red, green, blue, white. What do you get if you mix red and green?
</details>

**It works when** the LED shows your new colour after that player wins, and the other player's colour is still the same.

<div class="predict" markdown="1">
You changed one line at the top, and nothing in the main loop. Why does the main loop still use your new colour?

<div class="compare" markdown="1">
The main loop uses the **name**, `led_red`, and not the numbers. What the name stands for is decided in one place. But if `led_red` is now yellow, the name is lying. What would be a better name, and where would you have to change it?
</div>
</div>

### B. More tension

Make the wait before the white light feel more exciting.

<details markdown="1">
<summary>Hint</summary>

Search for `randint`. The first number is the shortest wait, the second the longest.
</details>

**It works when** you've played five rounds with the new wait, and someone else can tell you what feels different.

<div class="quiz" markdown="1">
Which one makes the moment hardest to guess?

- `random.randint(5, 5)` <span class="say">What numbers can this pick?</span>
- `random.randint(9, 10)` <span class="say">It's long, but after 9 seconds you know it's coming.</span>
- `random.randint(1, 10)` <span class="say right">The wider the range, the less you know. But is hardest to guess also the most fun? Only playing will tell you.</span>
</div>

### C. Celebrate longer, or shorter

Change how long the winner's colour stays on.

<details markdown="1">
<summary>Hint</summary>

Search for `time.sleep`. You'll find it twice. Why twice?
</details>

**It works when** it's the same for both players. Did you change only one? Then you've just built a game that treats the players differently. That could also be a choice!

## Write a little yourself

### D. Get ready

At the moment, the LED is off while the players wait. Let it glow softly instead, so that everyone can see the round has started.

You need two things: a new colour with a name of its own, and a place to use it.

<details markdown="1">
<summary>Hint 1: the new colour</summary>

Look at how `led_white` is made. Write a line like that below it, with your own name and low numbers.
</details>

<details markdown="1">
<summary>Hint 2: the place</summary>

In which part of the main loop is the LED switched off?
</details>

<details markdown="1">
<summary>One way to do it</summary>

```python
led_ready = (20, 10, 0, 0)
```

And in `state_wait`:

```python
set_led_color(led_ready)
```

Is the white light still clear enough? If not, that's a design problem, and you can solve it with two numbers.
</details>

**It works when** the LED glows during the wait and the white light is still impossible to miss.

### E. Let the game talk

Let the serial monitor say something when a winner is shown, in the style of your own game.

<details markdown="1">
<summary>Hint</summary>

You can copy the shape of an existing `print` line. Watch the indentation: your line has to start at the same position as its neighbours.
</details>

**It works when** your text appears once per win, and not hundreds of times.

## If it breaks

That's normal, and it's how you learn this. Go through these in order:

1. Read the **last line** in the serial monitor. Which line number does it mention?
2. Compare that line, and the line above it, with your copy. Look at brackets, quotes, colons and spaces.
3. Still stuck? Explain the problem aloud to someone, line by line.
4. Then ask AI: *"Explain what this error means. Don't fix my code, tell me where to look."* Paste the error and the few lines around it.
5. Nothing helps? Go back to your copy and make the change again, in smaller steps.

## What can you do now?

Try to do this without looking back:

- Point to the line that decides how long players wait
- Explain why someone who keeps the button pressed always wins
- Say what `current_state` is for
- Explain **your own change**: which line, what you expected, and what happened

Is one of these difficult? Take that one to your coach or the helpdesk on Wednesday.

**Next week** you'll repair the trick with the pressed button, and look inside the functions. Until then, think about what kind of game yours could be.

[Back to the week overview](./){: .btn }
[Go to week 2](../week-2/){: .btn .btn-blue }
