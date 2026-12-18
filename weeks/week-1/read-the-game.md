---
layout: default
title: "3. Read the game"
parent: "Week 1: Reaction game"
grand_parent: "Weekly lessons"
nav_order: 3
lesson: true
---

# 3. Read the game

Two players wait for a light. When it turns white, the first to press wins.

## Get it running

Open [assignment 1](../../assignments/01-reaction-game-discover/) next to this page. Copy the code for the game into `code.py`, but don't save yet.

<div class="predict" markdown="1">
**Find it in the code.** Which connector does the red button need? The blue button? The LED? Search for `board.`.

<div class="compare" markdown="1">
- Red button: `board.D6`, so connector D6/D7
- Blue button: `board.D8`, so connector D8/D9
- LED: `board.D10`, so connector D10/D11. Use the side of the LED marked **IN**.
</div>
</div>

Connect them, save, open the serial monitor, and play a few rounds.

## Don't start at the top

Nobody reads a program like a book. First look at how it is divided. The lines with `##---` are signs for people. Python ignores everything after a `#`.

| Part | What it's for |
|:--|:--|
| Imports | Which libraries do we need? |
| Variables | What has to be remembered? |
| Functions | Our own commands, such as `set_led_color` |
| Main loop | What happens, again and again |

Start at the **main loop**, because that's where the game is. When you meet a name you don't know, look it up in the parts above.

<div class="quiz" markdown="1">
In the main loop you read `set_led_color(led_off)`. You want to know what `led_off` is. Where do you look?

- Imports <span class="say">There you find whole libraries. `led_off` is something this game has to remember.</span>
- Variables <span class="say right">You'll find `led_off = (0, 0, 0, 0)`: no red, no green, no blue, no white.</span>
- Functions <span class="say">There you find `set_led_color`, the command. But `led_off` is the value we give to it.</span>
</div>

A **function** is a command with a name. `set_led_color(led_white)` means "make the LED white". This week it's enough to know *what* a function does. Next week you'll look at *how*.

## Watch the code while you play

This is the same game, running on this page. The yellow part is the code that is active. Hold a button with your mouse or finger, or use the <kbd>A</kbd> and <kbd>L</kbd> keys.

Play one round to see how it works. Then play another, and **watch the code instead of the light**.

<div class="sim game-sim" markdown="0">
<h4>Reaction game</h4>
</div>

The first part is on screen a little longer than on the real board, where it's too quick to see.

<div class="quiz" markdown="1">
Which part is active for the longest time before anyone presses?

- `state_wait` <span class="say">Play again and watch the yellow part. How long does it stay there?</span>
- `state_start_game` <span class="say right">This is where the game waits for the timer. `state_wait` only prepares the round and moves on straight away.</span>
- `state_red_wins` <span class="say">That part only starts after someone has pressed.</span>
</div>

## One round, piece by piece

### Prepare

```python
if current_state == state_wait:
    set_led_color(led_off)
    set_timer(random.randint(3, 10))
    print("starting game!")
    current_state = state_start_game
```

<div class="predict" markdown="1">
Why does the game use a **random** number here? What would happen to the game with `set_timer(5)`?

<div class="compare" markdown="1">
With `set_timer(5)` the light would turn white after 5 seconds in every round. After a few rounds you'd press from memory, and you'd be testing rhythm instead of reaction. `random.randint(3, 10)` picks a whole number from 3 up to and including 10.
</div>
</div>

<div class="quiz" markdown="1">
How many times does this part run in one round?

- Once <span class="say right">Its last line changes the state. The next time around the loop, this `if` is no longer true.</span>
- All the time, until the timer ends <span class="say">Read the last line of the part. What is `current_state` after that?</span>
</div>

### Wait for the timer

```python
elif current_state == state_start_game:
    if timer_expired():
        print("timer expired, press your buttons!")
        set_led_color(led_white)
        current_state = state_wait_button_press
```

<div class="predict" markdown="1">
What does the board do in this part while the timer is **still running**?

<div class="compare" markdown="1">
It goes around the loop very quickly, and asks every time: "has the timer expired?" As long as the answer is no, it does nothing else.

Notice what it does **not** ask: whether someone is pressing a button. Remember that for later.
</div>
</div>

### Who is first?

```python
elif current_state == state_wait_button_press:
    if red_button.value:
        print("red won")
        current_state = state_red_wins
    elif blue_button.value:
        print("blue won")
        current_state = state_blue_wins
```

<div class="quiz" markdown="1">
Nobody presses. What happens?

- Blue wins, because red didn't press <span class="say">`elif` has its own question. Is `blue_button.value` true when nobody presses?</span>
- The game starts again after a while <span class="say">Is there anything about time in this part?</span>
- The LED stays white, forever <span class="say right">Both questions get "no", nothing changes the state, and the loop keeps asking.</span>
</div>

### Show the winner

```python
elif current_state == state_red_wins:
    set_led_color(led_red)
    time.sleep(3)
    current_state = state_wait
```

`time.sleep(3)` makes the board do nothing at all for 3 seconds. It doesn't check the buttons either.

<div class="predict" markdown="1">
**Predict, then test in the game above.** Red wins. While the LED is red, blue taps the button quickly. What happens?

<div class="compare" markdown="1">
Nothing. The board is "asleep" and never sees the tap. After 3 seconds, `current_state` becomes `state_wait` and a new round begins.
</div>
</div>

## The diagram and the code

Here is the diagram from the assignment. Circles are states. Arrows show what makes the game move on.

![Diagram with four states: wait, start game, player1 wins and player2 wins](../../assignments/01-reaction-game-discover/acting_machine_diagram.png)

<div class="predict" markdown="1">
Count the circles in the diagram and the states in the code. They don't match! Which circle became **two** states in the code?

<details markdown="1">
<summary>Hint</summary>

Follow the arrow from *wait* to *start game*. It says the LED turns white. In which state in the code is the LED already white?
</details>

<div class="compare" markdown="1">
The circle *wait*. In the code it is split into `state_wait`, which prepares the round, and `state_start_game`, which waits for the timer.

| Diagram | Code |
|:--|:--|
| wait | `state_wait` and `state_start_game` |
| start game | `state_wait_button_press` |
| player1 wins | `state_blue_wins` |
| player2 wins | `state_red_wins` |

Watch out: *start game* in the diagram is **not** `state_start_game` in the code. Names are chosen by people, and they can be confusing. Look at what the code does, not only at what it's called.
</div>
</div>

## Watch the diagram and the code together

Here is the same game again, now with the diagram next to the code. The circle that lights up is where the game is in the diagram. The yellow code is where it is in the code. When the game follows an arrow, the arrow lights up too.

<div class="sim game-sim" data-diagram markdown="0">
<h4>Reaction game with its diagram</h4>
</div>

Play a round, and watch both:

- Which circle is lit while the code is in `state_wait`? And in `state_start_game`?
- Which arrow lights up when the light turns white?
- Win as blue. Which circle lights up, and which part of the code?

## Be a detective

Work these out from the code. Then test them, on your board or in the game on this page.

**1. Can you win without reacting?** Find a way to win every round.

<details markdown="1">
<summary>Hint 1</summary>

In which part does the code look at the buttons? In which part doesn't it?
</details>

<details markdown="1">
<summary>Hint 2</summary>

`red_button.value` asks "is it pressed right now?" It doesn't ask "was it *just* pressed?"
</details>

<details markdown="1">
<summary>What's going on</summary>

Hold your button down before the light turns white. Nobody checks it while the timer runs. As soon as the light is white, the first check already says `True`. You'll repair this in week 2.
</details>

**2. What if a line is missing?** Suppose you delete `current_state = state_start_game` from the first part. What will you see?

<details markdown="1">
<summary>Hint</summary>

Without that line, what is `current_state` the next time around the loop?
</details>

<details markdown="1">
<summary>What's going on</summary>

The game stays in `state_wait`. The LED stays off, and the serial monitor fills up with `starting game!`. Try it, and put the line back afterwards. When you see one message repeating very fast, it often means that the program is stuck in a state.
</details>

## Ask AI, then check

You may use AI in this course. This week, use it for one thing: **explaining a line you already tried to understand yourself.**

Choose one line from the game that is still a bit vague. First write down what *you* think it does. Then ask an AI tool:

```
I'm learning to program for the first time, with CircuitPython.
Explain this line in two short sentences. Don't rewrite my code.
Then give me one small experiment to check your explanation.

set_timer(random.randint(3, 10))
```

Then do the experiment on your board.

<div class="predict" markdown="1">
How did the AI's explanation differ from yours? And what did your board say?

<div class="compare" markdown="1">
Use these questions to judge any AI answer:

- **Can you repeat it in your own words?** If not, ask for a simpler version.
- **Does it fit your board?** AI only knows what you tell it. If it uses a name like `board.GP6`, it is thinking of a different version of this board. Check the name with `dir(board)`.
- **Did you test it?** AI can be wrong and still sound sure. Your board can't pretend.
</div>
</div>

Don't put names or other personal details in an AI tool.

## Before you go on

Put your finger on the first line of the main loop. Tell someone next to you the story of one round, from a dark LED to a winner, and point at each line when you get to it.

[Next: change the game](change-the-game){: .btn .btn-blue }
