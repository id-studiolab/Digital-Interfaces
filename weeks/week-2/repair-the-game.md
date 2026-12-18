---
layout: default
title: "2. Repair the game"
parent: "Week 2: Make it fair"
grand_parent: "Weekly lessons"
nav_order: 2
lesson: true
---

# 2. Repair the game

Holding your button early always wins. You're going to change that in four steps: find the place, choose a rule, write it, and test it.

**First save a copy** of your working game on your laptop.

## Find the place

<div class="quiz" markdown="1">
In which part of the main loop can you catch someone who presses **too early**?

- `state_wait` <span class="say">This part runs once and is over in an instant. Nobody is that fast.</span>
- `state_start_game` <span class="say right">This is where the game waits for the timer. It's active the whole time that pressing is "too early".</span>
- `state_wait_button_press` <span class="say">By then the light is already white. Pressing is allowed.</span>
</div>

This is the part you're going to change:

```python
elif current_state == state_start_game:
    if timer_expired():
        print("timer expired, press your buttons!")
        set_led_color(led_white)
        current_state = state_wait_button_press
```

<div class="predict" markdown="1">
Which questions does this part ask now? And which question is missing?

<div class="compare" markdown="1">
It only asks: "is the time up?" What's missing is: "is someone pressing already?"
</div>
</div>

## Choose a rule

What *should* happen when someone presses too early? That's not a question about code. It's a question about your game.

Try two rules. Press too early on purpose, and also hold a button down for a while. Use your mouse or finger, or the <kbd>A</kbd> and <kbd>L</kbd> keys.

<div class="sim game-sim" data-rules markdown="0">
<h4>Which rule suits your game?</h4>
</div>

<div class="predict" markdown="1">
Which rule do you choose, and why does it suit your game? How does each rule **feel** for the player who was too early?

<div class="compare" markdown="1">
There's no right answer, but your reason matters.

- **Rule A** is strict and clear. It creates tension, and can feel harsh.
- **Rule B** is mild. But a player can use it to keep the other one waiting. And does anyone notice that the wait has started again?

Did you think of a third rule? Great. Write it down in one sentence that starts with "If". You can build that one instead.
</div>
</div>

## Say it, then write it

Write your rule in normal words first, in the order in which the board should check it. For example:

> If red presses, then blue wins. Otherwise, if blue presses, then red wins. Otherwise, if the time is up, the light turns white.

Each "if" becomes an `if`. Each "otherwise, if" becomes an `elif`. Now try to write it yourself. Open one hint at a time.

### If you chose rule A

<details markdown="1">
<summary>Hint 1: which lines do you already have?</summary>

In `state_wait_button_press` there is already a piece that checks both buttons. Which line do you have to change if the player who presses should *lose*?
</details>

<details markdown="1">
<summary>Hint 2: the shape</summary>

Fill in the dots:

```python
elif current_state == state_start_game:
    if red_button.value:
        print("red was too early")
        current_state = ...
    elif ...:
        print("blue was too early")
        current_state = ...
    elif timer_expired():
        print("timer expired, press your buttons!")
        set_led_color(led_white)
        current_state = state_wait_button_press
```
</details>

<details markdown="1">
<summary>One way to do it</summary>

```python
elif current_state == state_start_game:
    if red_button.value:
        print("red was too early")
        current_state = state_blue_wins
    elif blue_button.value:
        print("blue was too early")
        current_state = state_red_wins
    elif timer_expired():
        print("timer expired, press your buttons!")
        set_led_color(led_white)
        current_state = state_wait_button_press
```
</details>

### If you chose rule B

<details markdown="1">
<summary>Hint 1: which command do you already have?</summary>

"Wait again" means: set the timer again. Where in the game does that happen already?
</details>

<details markdown="1">
<summary>Hint 2: the shape</summary>

Fill in the dots:

```python
elif current_state == state_start_game:
    if ... or ...:
        set_timer(...)
    elif timer_expired():
        print("timer expired, press your buttons!")
        set_led_color(led_white)
        current_state = state_wait_button_press
```
</details>

<details markdown="1">
<summary>One way to do it</summary>

```python
elif current_state == state_start_game:
    if red_button.value or blue_button.value:
        set_timer(random.randint(3, 10))
    elif timer_expired():
        print("timer expired, press your buttons!")
        set_led_color(led_white)
        current_state = state_wait_button_press
```
</details>

<div class="predict" markdown="1">
**Look closely.** In both rules, the old `if timer_expired():` became `elif timer_expired():`. Why?

<div class="compare" markdown="1">
With `elif`, the light can only turn white if nobody is pressing too early at that moment. It's one list of questions, and the first "yes" wins.

With a second, separate `if`, Python would ask about the timer even after someone was too early. If the time is up at that same moment, the light turns white anyway and your rule is skipped. That happens rarely, so it would be a very annoying bug to find.
</div>
</div>

## Test it like a designer

"It works" means: you tried to break it and couldn't. Before each test, say what should happen. Then try it.

1. What should happen when red presses after the white light?
2. And when blue presses after the white light?
3. What should happen when red presses too early?
4. And when blue presses too early?
5. What should happen when someone holds the button down from the previous round?
6. What should happen when nobody presses?

<div class="predict" markdown="1">
The fifth test is the interesting one. With your rule, what happens if the winner **never lets go** of the button?

<div class="compare" markdown="1">
- **Rule A:** as soon as the new round begins, the winner is "too early" and loses straight away.
- **Rule B:** the timer is set again and again. The light doesn't turn white until everyone lets go.

Is that what you want? Then it's a rule of your game, and you should tell your players. If not, you've found your next improvement.
</div>
</div>

## Use AI as a critic

Only do this when you have a version of your own. You're not asking for a solution, but for a comparison:

```
I'm learning to program with CircuitPython. This is a part of my
reaction game. The rule is: [your rule in one sentence].

[paste your version of the state_start_game part]

Don't rewrite it. Name one situation in which this code doesn't
do what my rule says, and explain how I can test it.
```

Then **do the test** on your board.

<div class="predict" markdown="1">
Was the AI right? What did you do with its answer?

<div class="compare" markdown="1">
All of these are good outcomes:

- It found a real problem. You saw it happen on your board and can explain it.
- It named a problem that doesn't exist. Your test showed that.
- It's right, but you keep your version, because it suits your game.

Is there code in your program that you can't explain? Take it out, or find out what it does. The coach may ask about any line.
</div>
</div>

## Stuck on an error?

Adding a piece inside another piece often goes wrong with the **spaces**. Check these first:

- Does every `if` and `elif` line end with a colon?
- Do `if` and the `elif`s that belong to it start at exactly the same position?
- Are the lines below them indented one step further?

Then read the last line of the error, and the line number.

## Before you go on

Show your repaired game to someone who doesn't know the trick yet. Then explain, with your finger on the code, why it no longer works.

[Next: your own game](your-own-game){: .btn .btn-blue }
