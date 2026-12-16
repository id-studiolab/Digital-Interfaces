---
layout: default
title: "3. Your own game"
parent: "Week 2: Make it fair"
grand_parent: "Weekly lessons"
nav_order: 3
lesson: true
---

# 3. Your own game

This week the game gets a body. The code should fit it: a duel needs something different from a game for small children.

## Start from the player

<div class="predict" markdown="1">
Finish this sentence for your design: *"When my players..., the game should..."*

<div class="compare" markdown="1">
Check your sentence:

- Does it say what the player **does** and what the game **does back**?
- Can you point to the state in which this happens?
- Could you test it in one round?

If so, you can probably build it. If it contains the word "and", start with the first half.
</div>
</div>

Now choose **one** idea below, or build your own sentence. Use the same way of working as before: keep a copy, change one thing, say what you expect, then test.

## Idea A: too slow

At the moment the light stays white forever if nobody presses. Let the game start again after 5 seconds.

You don't need anything new. The timer isn't being used once the light is white, so you can set it again.

<details markdown="1">
<summary>Hint 1: two places</summary>

The timer has to be **set** at the moment the light turns white. It has to be **checked** while the game waits for a button.
</details>

<details markdown="1">
<summary>Hint 2: the check</summary>

In `state_wait_button_press` there is an `if` for red and an `elif` for blue. Add a third question. To which state should the game go?
</details>

<details markdown="1">
<summary>One way to do it</summary>

In `state_start_game`, next to the line that makes the LED white:

```python
set_led_color(led_white)
set_timer(5)
```

In `state_wait_button_press`, below the part for blue:

```python
elif timer_expired():
    print("too slow!")
    current_state = state_wait
```
</details>

**It works when** the light goes out after 5 seconds without a press, and a new round begins.

## Idea B: keep the score

Let the game remember how often each player has won, and show it in the serial monitor.

<div class="quiz" markdown="1">
Where do you put `score_red = 0`?

- In the Variables part, above the main loop <span class="say right">It runs once, at the start. After that, the score can only go up.</span>
- At the start of `while True:` <span class="say">How often does that line run? What happens to the score each time?</span>
- In `state_red_wins` <span class="say">Then red would go back to 0 with every win.</span>
</div>

<details markdown="1">
<summary>Hint: adding one</summary>

Remember `score = score + 1` from week 1? In which state do you know for sure that red has won?
</details>

<details markdown="1">
<summary>One way to do it</summary>

In the Variables part:

```python
score_red = 0
score_blue = 0
```

In `state_red_wins`, above `time.sleep(3)`:

```python
score_red = score_red + 1
print("red has", score_red)
```

Do the same for blue.
</details>

**It works when** the score goes up by exactly one per win.

**One step further:** what should happen when someone reaches 3? Give the winner a light that you don't see in a normal round.

## Idea C: how fast were you?

Show how many seconds the winner needed. For this you need idea A first.

<details markdown="1">
<summary>Hint</summary>

After idea A, `set_timer(5)` runs at the moment the light turns white. Which variable then holds that moment? And which clock tells you what time it is now?
</details>

<details markdown="1">
<summary>One way to do it</summary>

Next to `print("red won")`, and the same for blue:

```python
print(time.monotonic() - timer_mark)
```

This is the same sum as in `timer_expired()`: now, minus when it started.
</details>

**It works when** a slow press gives a higher number than a quick one.

## Does it still work in its new body?

Code that worked on the table can fail in a finished prototype. Usually it isn't the code. Test after **every** building step:

- **Before you glue:** does everything work with loose parts?
- **Cables:** did you use another connector because it fitted better? Then change the pin number in the code too.
- **Access:** can you still reach the USB port and the reset button?
- **Button:** can it move back by itself? A button that stays stuck is "pressed" all the time. Your new rule will react to that!

<div class="quiz" markdown="1">
Your finished game says "red was too early" in every round, and nobody is touching it. What do you check first?

- The code for the timer <span class="say">The message says which question got a "yes". Which question is that?</span>
- Whether the red button is stuck in the housing <span class="say right">The code says that red is pressed, and it's probably right. Look at `red_button.value`: the board believes what the button tells it.</span>
- Whether the LED is broken <span class="say">The LED is an output. It can't cause this message.</span>
</div>

## What can you do now?

Try to do this without looking back:

- Explain what your repaired part does, question by question
- Say why the game uses a timer and not `time.sleep` while waiting
- Point to a function that does something, and to one that gives an answer
- Name one line you added yourself, and what would happen without it

Put a short comment above every piece you changed, such as `# too early: the other player wins`. It helps your coach, and it helps you when you open this code again later.

[Back to the week overview](./){: .btn }
[Go to week 3](../week-3/){: .btn .btn-blue }
