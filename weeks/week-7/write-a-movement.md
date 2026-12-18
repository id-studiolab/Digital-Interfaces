---
layout: default
title: "2. Write a movement"
parent: "Week 7: A creature that feels alive"
grand_parent: "Weekly lessons"
nav_order: 2
lesson: true
---

# 2. Write a movement

A creature that breathes slowly feels calm. One that flickers fast feels nervous. With timers you could write this yourself, but it takes a lot of code. The **VarSpeed** library does it for you: you describe the movement, and the library works out each next value, without blocking.

Install it first: follow step 1 of the [VarSpeed library guide](../../assignments/07+08-animistic-design/varspeed-library-guide#download-and-install).

## A movement is a list of steps

```python
my_sequence = [
    (MAX, 2.0, 20, "SineEaseInOut"),
    (MIN, 2.0, 20, "SineEaseInOut"),
]
```

This is new Python. The square brackets `[ ]` make a **list**: several values in a row. Each value in this list is a **tuple**: a few values grouped together with round brackets `( )`. Each tuple is one step of the movement:

| Place | Example | Meaning |
|:--|:--|:--|
| 1 | `MAX` | Where to go |
| 2 | `2.0` | In how many seconds |
| 3 | `20` | In how many small steps |
| 4 | `"SineEaseInOut"` | How: the **easing**, which says how the movement speeds up and slows down |

<div class="quiz" markdown="1">
What does `(80, 0.5, 5, "QuadEaseOut")` do?

- Go to 80 in 0.5 seconds, in 5 steps, starting fast and slowing down <span class="say right">"EaseOut" means it slows down at the end, like a ball rolling to a stop.</span>
- Go to 0.5 in 80 seconds, in 5 steps <span class="say">The order matters: first where to go, then how long it takes.</span>
- Wait 80 seconds, then go to 5 <span class="say">None of the four values is a pause. Look at the table again.</span>
</div>

## Try it

Change the steps in the box, and press play. The graph shows what the light does over time, and the dashed line shows when your steps should be finished. The names of all easings are on [easings.net](https://easings.net).

<div class="sim seq-sim" data-seq="(MAX, 2.0, 20, &quot;SineEaseInOut&quot;)|(MIN, 2.0, 20, &quot;SineEaseInOut&quot;)" markdown="0"></div>

Try these:

1. Change `"SineEaseInOut"` to `"BounceEaseOut"` in the first step. How does the light arrive at the top?
2. Change the second step to `(MIN, 2.0, 2, "LinearInOut")`. What does a small number of steps look like?
3. Type `"sineEaseInOut"`, with a small s. What happens?

## Why does it take longer than you asked?

Now make a fast movement: a startle.

<div class="sim seq-sim" data-seq="(MAX, 0.2, 10, &quot;QuadEaseOut&quot;)|(MIN, 1.0, 50, &quot;QuadEaseIn&quot;)" markdown="0"></div>

<div class="predict" markdown="1">
**Predict.** These steps ask for 1.2 seconds. Play them with `time.sleep(0.01)`, as in the template. Then choose `time.sleep(0.1)`. What changes, and why?

<div class="compare" markdown="1">
With `time.sleep(0.01)` it takes about 1.4 seconds, close to what you asked. With `time.sleep(0.1)` it takes about 6 seconds, five times longer.

The library takes **at most one step per pass** through the main loop. With `time.sleep(0.1)`, a pass takes at least 0.1 second. So 60 steps can never take less than 6 seconds, whatever you write as the time.

Even slow movements get slower: a small step that's due just as a pass comes by often waits one pass more. Play the breathing in the first simulation with `time.sleep(0.1)`: it asks for 4 seconds, and takes 6.5.

That's why the template uses `time.sleep(0.01)`: a pass is so short that the library can take its steps almost on time. Anything else in your loop that takes time, such as reading a sensor, makes each pass longer again.

It's the same thing you saw with dots and dashes in week 6: the board only acts once per pass.
</div>
</div>

<div class="quiz" markdown="1">
You want a quick flash: up in 0.2 seconds. Which comes closest? Try them in the simulation if you're not sure.

- `(MAX, 0.2, 20, "QuadEaseOut")` with `time.sleep(0.1)` <span class="say">20 steps need at least 20 passes. That's more than 2 seconds.</span>
- `(MAX, 0.2, 2, "QuadEaseOut")` with `time.sleep(0.1)` <span class="say">Better, but each step waits for a pass, and often one more. It takes about 0.5 seconds.</span>
- `(MAX, 0.2, 5, "QuadEaseOut")` with `time.sleep(0.01)` <span class="say right">With a fast loop, the steps are taken almost on time: about 0.24 seconds.</span>
</div>

The rule: **every small step takes at least one pass of the main loop, and often one more.** The more steps, and the slower the loop, the slower your movement gets. For fast movements, use few steps, and check them in the simulation with the `time.sleep()` your code has.

## One function, three answers

In the main loop of the template, you ask the library for the next value:

```python
    position, running, changed = vs.sequence(sequence=my_sequence, loop_max=looping)
```

A function can give back more than one value. Here it gives back three, and Python puts them into three variables, in the same order:

- `position`: the value the light or motor should have now
- `running`: `True` while the sequence is still going, `False` when it's finished
- `changed`: `True` only if `position` is different from the last pass

<div class="predict" markdown="1">
Why would you only update the light when `changed` is `True`?

<div class="compare" markdown="1">
Most passes, the value doesn't change: the library waits for the next step. Sending the same value to the LED again does no harm, but it takes time. For a servo it can even cause small jitters.

So the template only acts on a change: `if changed:`.
</div>
</div>

## On your board

Put the template from the [assignment](../../assignments/07+08-animistic-design/#code-template) in `code.py`. Fill `my_sequence` with your steps, set `looping = 0`, and add one line inside `if changed:`:

```python
    if changed:
        print(f'Sequence Num: {vs.seq_pos}, Step: {vs.step}, Position: {position}')
        set_led_color((0, 0, 0, position))
```

{: .note }
> `(0, 0, 0, position)` sets the white part of the LED to `position`, from 0 (off) to 255 (full). Check that `led_pin` in the template matches the connector of your LED.

## Design two movements

Make two movements that feel **opposite**, for example calm and nervous, or sleepy and curious. Try them on your board, and save them in your code. You need them next week.

- Which two feelings did you choose?
- What are the steps of each movement?

## AI

You decide whether to use AI, and you keep your AI log at the top of `code.py`. A good use this week: describe the feeling you want, ask AI for a sequence, and then try it in the simulation above. Does it feel like what you asked for? Is it as fast as you asked, with the `time.sleep()` your code has?

## Before you go on

- Can you read any step and say what it does?
- Why can a fast movement take longer than you asked?
- What are the three values that `vs.sequence()` gives back?

[Next: your creature's diagram](your-creatures-diagram){: .btn .btn-blue }
