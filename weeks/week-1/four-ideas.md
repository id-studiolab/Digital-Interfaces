---
layout: default
title: "2. Four ideas"
parent: "Week 1: Reaction game"
grand_parent: "Weekly lessons"
nav_order: 2
lesson: true
---

# 2. Four ideas

The whole reaction game is built from four ideas. You'll meet each one in a tiny program first.

For every program: **guess, then check**. You can run each one by pasting it into `code.py` and watching the serial monitor.

## Idea 1: a variable remembers something

```python
score = 5
score = 6
print(score)
```

<div class="quiz" markdown="1">
What does this print?

- `5` <span class="say">Python reads from top to bottom. What happens to `score` on the second line?</span>
- `6` <span class="say right">The second line puts a new value in `score`. The old one is gone.</span>
- `11` <span class="say">Nothing is added here. `=` doesn't add, it stores.</span>
</div>

A **variable** is a name for a value that the program has to remember. Read `=` as "**becomes**": *score becomes 6*.

Now a harder one. Read it with "becomes":

```python
score = 5
score = score + 1
print(score)
```

<div class="predict" markdown="1">
**Predict.** What does it print, and why is the second line not nonsense?

<div class="compare" markdown="1">
It prints `6`. Python works out the right side first: `5 + 1`. Then `score` becomes that answer. In maths the line would be nonsense, but here `=` is an action, not a claim.
</div>
</div>

**In the game:** `led_red = (255, 0, 0, 0)` gives a colour a name. The four numbers are the amounts of red, green, blue and white, from 0 to 255.

<div class="quiz" markdown="1">
Which one is dim white?

- `(50, 0, 0, 0)` <span class="say">The first number is red, so this is dim red.</span>
- `(0, 0, 0, 50)` <span class="say right">The fourth number is white, and 50 is far below the maximum of 255.</span>
- `(0, 0, 0, 255)` <span class="say">That is white, but at full strength.</span>
</div>

## Idea 2: `while True` keeps going

```python
import time

print("A")

while True:
    print("B")
    time.sleep(1)

print("C")
```

<div class="quiz" markdown="1">
What do you see?

- A, B, C <span class="say">When would the loop be finished? Read the line with `while` again.</span>
- A, then B again and again <span class="say right">`while True` never ends, so Python never reaches C.</span>
- A, B, C, A, B, C, and so on <span class="say">Only the indented lines repeat. Is `print("A")` indented?</span>
</div>

The spaces at the start of a line are called **indentation**. They tell Python what belongs together: the two indented lines are *inside* the loop.

Why would you want a program that never stops? Because a product has to keep paying attention. A doorbell that checks its button once isn't much use.

**In the game:** everything that happens while you play is inside one `while True:`.

## Idea 3: `if` and `elif` choose

```python
red_pressed = True
blue_pressed = True

if red_pressed:
    print("red won")
elif blue_pressed:
    print("blue won")
```

<div class="quiz" markdown="1">
Both are `True`. What does it print?

- `red won` and `blue won` <span class="say">`elif` is short for "else, if". When does Python get to the "else" part?</span>
- Only `red won` <span class="say right">Python takes the first one that is true and skips the rest. It doesn't even look at blue.</span>
- Nothing, because it's a tie <span class="say">Python doesn't know what a tie is. It checks one line after the other.</span>
</div>

<div class="predict" markdown="1">
**Look closer.** This piece is almost exactly what the game does. Is it fair to both players?

<div class="compare" markdown="1">
Not completely. If both buttons are down at the moment Python checks, red wins, only because red is checked first. The check happens so often that this is rare, but someone decided that order. Small choices in code can be design choices.
</div>
</div>

You'll also see `==`. One `=` means "becomes". Two, `==`, asks a question: "**is it equal to?**"

<div class="quiz" markdown="1">
Which line asks a question?

- `current_state = 2` <span class="say">Read it with "becomes". This line changes something.</span>
- `if current_state == 2:` <span class="say right">"Is current_state equal to 2?" The line checks, but changes nothing.</span>
</div>

## Idea 4: a state is where you are

Read this one slowly. Keep track of `light` on paper.

```python
import time

light = "off"

while True:
    if light == "off":
        print("switching on")
        light = "on"
    elif light == "on":
        print("switching off")
        light = "off"
    time.sleep(1)
```

<div class="predict" markdown="1">
**Predict** the first four lines it prints.

<div class="compare" markdown="1">
```
switching on
switching off
switching on
switching off
```

Each time around the loop, only one of the two parts runs. That part also changes `light`, and so decides what happens **the next time around**.

Did you think both would print at once? Look at idea 3 again: after the first match, Python skips the `elif`.
</div>
</div>

The variable `light` remembers which **state** the program is in. A state is the answer to "what are we doing right now?"

You know this from things around you. A traffic light is red, green or orange. A washing machine is filling, washing or spinning. In each state, the same machine pays attention to different things.

**In the game:** the variable `current_state` remembers whether the game is waiting, running, or showing a winner.

<div class="predict" markdown="1">
**Your turn.** Think of a product near you. Name two of its states, and what makes it go from one to the other.

<div class="compare" markdown="1">
Check your answer with these questions:

- Can the product be in both states at once? Then they aren't two states of the same thing.
- Is there a clear event that moves it, such as a press, a signal, or time that passes?

For example, a kettle goes from *off* to *heating* when you press the switch, and back to *off* when the water boils.
</div>
</div>

## Before you go on

Say these lines aloud in normal words. If you get stuck on one, go back to that idea.

```python
current_state = 1
while True:
if red_button.value:
elif current_state == 3:
```

<details markdown="1">
<summary>Check your words</summary>

1. "The current state becomes 1."
2. "Keep repeating what's inside, forever."
3. "If the red button is pressed right now..."
4. "Otherwise, if the current state is equal to 3..."
</details>

[Next: read the game](read-the-game){: .btn .btn-blue }
