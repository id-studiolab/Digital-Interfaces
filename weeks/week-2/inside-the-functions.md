---
layout: default
title: "1. Inside the functions"
parent: "Week 2: Make it fair"
grand_parent: "Weekly lessons"
nav_order: 1
lesson: true
---

# 1. Inside the functions

Last week you read `set_led_color(led_white)` as "make the LED white". That was enough to follow the game. To repair it, you need to know what happens inside.

## A function is a command you make yourself

```python
def greet(name):
    print("Hello " + name)

print("Start")
greet("Red")
greet("Blue")
```

<div class="quiz" markdown="1">
What is the **first** thing this prints?

- `Hello name` <span class="say">`def` only teaches Python the command. Does anything run at that moment?</span>
- `Start` <span class="say right">`def` means "remember this for later". Nothing happens until you use the command's name.</span>
- `Hello Red` <span class="say">Which line that isn't part of the function comes first?</span>
</div>

<div class="predict" markdown="1">
The word `name` is written once, but the program says hello to two players. How?

<div class="compare" markdown="1">
`name` is a blank that you fill in each time you use the command. With `greet("Red")`, `name` is "Red". With `greet("Blue")`, the same line runs again, but now `name` is "Blue".
</div>
</div>

**In the game:**

```python
def set_led_color(color):
    global leds
    leds.fill(color)
    leds.show()
```

<div class="quiz" markdown="1">
The game runs `set_led_color(led_red)`. What is `color` at that moment?

- `(255, 0, 0, 0)` <span class="say right">That is the value of `led_red`, and it fills the blank.</span>
- All colours <span class="say">The blank is filled with what's between the brackets. Look up `led_red` in the Variables part.</span>
- Nothing yet <span class="say">It had no value while Python was reading the `def`. But now the command is used.</span>
</div>

`fill` prepares the colour and `show` sends it to the LED. You always need both. Thanks to the function, you only have to remember one command.

## A function can give an answer

```python
def is_high(number):
    return number > 100

print(is_high(7))
```

<div class="quiz" markdown="1">
What does this print?

- `7` <span class="say">7 is what goes in. What comes out, after `return`?</span>
- `True` <span class="say">Fill in the blank: is 7 greater than 100?</span>
- `False` <span class="say right">`7 > 100` isn't true. `return` gives that answer back to the place where the function was used.</span>
</div>

So there are two kinds of functions. Some **do** something, such as `set_led_color`. Others **answer** something, such as `timer_expired`. You can often recognise the second kind because they come after `if`.

## The timer is a sum

These two functions are the timer of the game:

```python
def set_timer(duration):
    global timer_duration, timer_mark
    timer_duration = duration
    timer_mark = time.monotonic()

def timer_expired():
    global timer_mark, timer_duration
    if time.monotonic() - timer_mark > timer_duration:
        return True
    else:
        return False
```

`time.monotonic()` is a clock on the board that counts seconds and never stops. It doesn't know what time of day it is, but that doesn't matter here.

Think of baking without a kitchen timer. You look at the clock and remember when you started. Then you keep looking: *now, minus when I started, is that more than 20 minutes?*

<div class="predict" markdown="1">
**Work it out.** `set_timer(5)` runs when the clock says 130. A moment later, the clock says 134. What does `timer_expired()` give back? And when the clock says 136?

<div class="compare" markdown="1">
- At 134: `134 - 130 > 5`, so `4 > 5`. That's `False`.
- At 136: `136 - 130 > 5`, so `6 > 5`. That's `True`.
</div>
</div>

Now watch the sum while it runs. Set the timer, and **say "now" when you think the answer becomes `True`**.

<div class="sim timer-sim" markdown="0">
<h4>What timer_expired() works out</h4>
</div>

### Why not just sleep?

`time.sleep(5)` also waits 5 seconds, and it's only one line.

<div class="predict" markdown="1">
Why would `time.sleep` be a bad choice for the wait before the white light? Think of what you want to repair this week.

<div class="compare" markdown="1">
During `time.sleep` the board does nothing else. It can't notice that someone presses too early. With the timer, the loop keeps going around, so there is time to check the buttons **while** you wait.

With `sleep` you close your eyes until the cake is ready. With the timer you keep looking at the clock, and you can do something else in between.
</div>
</div>

## What does `global` do?

`timer_mark` was made outside the function. A function can look at such a variable. If it wants to **change** it, it has to say so first, with `global`. Otherwise Python makes a new, private variable with the same name, and forgets it when the function is done.

<div class="predict" markdown="1">
**Predict, then try it on your board.** Put a `#` in front of `global timer_duration, timer_mark` in `set_timer`. How will the game behave?

<div class="compare" markdown="1">
The light turns white almost immediately, in every round. `set_timer` now fills in its own private variables, and the real ones stay 0. So `timer_expired` works out "clock minus 0, is that more than 0?" and the answer is always `True`.

There is no error message. The game runs, but it does the wrong thing. Remove the `#` again before you go on.
</div>
</div>

## Two questions in one

Sometimes one question isn't enough:

- `red and blue` is true if **both** are true
- `red or blue` is true if **at least one** of them is true
- `not red` is true if red is **not** true

```python
red = True
blue = False

print(red and blue)
print(red or blue)
print(not blue)
```

<div class="quiz" markdown="1">
What does it print?

- `False`, `True`, `True` <span class="say right">Not both, at least one, and blue is indeed not true.</span>
- `True`, `True`, `False` <span class="say">Look at the first one again: are **both** true?</span>
- `False`, `False`, `True` <span class="say">Look at the second one again: one is enough for `or`.</span>
</div>

<div class="quiz" markdown="1">
You want to know whether **someone** is pressing, and it doesn't matter who. Which do you use?

- `red_button.value and blue_button.value` <span class="say">This is only true if both players press at the same time.</span>
- `red_button.value or blue_button.value` <span class="say right">One player is enough. You may need this line in the next step.</span>
</div>

## Before you go on

Explain to someone next to you:

- What's the difference between `def greet(name):` and `greet("Red")`?
- How does the game know that the time is up, without stopping?
- What does `return` do?

[Next: repair the game](repair-the-game){: .btn .btn-blue }
