---
layout: default
title: "1. Waiting without stopping"
parent: "Week 7: A creature that feels alive"
grand_parent: "Weekly lessons"
nav_order: 1
lesson: true
---

# 1. Waiting without stopping

A creature that sleeps peacefully glows slowly on and off. When you touch it, it should startle: turn red, straight away. Here are two versions of that creature. They look the same until you touch them.

<div class="predict" markdown="1">
**Think first.** Read both programs below before you try them. Which creature will react faster when you touch it, and why?

<div class="compare" markdown="1">
The one on the right. The one on the left only checks `touch.value` at the top of the loop. In between, it sits in `time.sleep(1)` twice: up to 2 seconds in which it doesn't look at the sensor at all.

The one on the right never waits longer than 0.05 seconds. It checks the sensor about 20 times per second.
</div>
</div>

<div class="sim block-sim" markdown="0"></div>

Try both:

- Hold the button for a few seconds. How long does each creature take to react?
- Give a very short tap. What happens?

<div class="quiz" markdown="1">
You give a short tap of 0.3 seconds. What does the creature with `time.sleep` do?

- It reacts, but late <span class="say">Only if your tap happens to fall on the moment it checks. Most of the time, the tap is over before it looks again.</span>
- It usually misses the tap completely <span class="say right">It's asleep in `time.sleep(1)` for the whole tap. When it checks again, you've already let go.</span>
- It reacts straight away <span class="say">Look at where the left program is when you tap. Is that a line that reads the sensor?</span>
</div>

## Blocking and non-blocking

Code like the left program is called **blocking**: `time.sleep()` blocks the board. While it waits, it reads no sensors and changes no outputs.

Code like the right program is **non-blocking**: it never waits long. Each pass through the loop it checks the clock, and it only acts when it's time.

You already know this idea. In week 2 you compared it to baking: with `sleep` you close your eyes until the cake is ready, with a timer you keep glancing at the clock and can do something else in between.

## The timer, written shorter

The assignment gives you these two functions:

```python
def start_timer(duration):
    global last_timer_mark, timer_duration
    last_timer_mark = time.monotonic()
    timer_duration = duration

def is_timer_expired():
    return (time.monotonic() - last_timer_mark) > timer_duration
```

Compare them with the timer from the reaction game in [week 2](../week-2/inside-the-functions#the-timer-is-a-sum):

```python
def timer_expired():
    global timer_mark, timer_duration
    if time.monotonic() - timer_mark > timer_duration:
        return True
    else:
        return False
```

<div class="predict" markdown="1">
`is_timer_expired` has no `if` and no `else`. Does it still give the same answer? Explain why.

<div class="compare" markdown="1">
Yes. A comparison like `6 > 5` already *is* `True` or `False`. The week 2 version asks the question, and then says `True` if the answer is `True`, and `False` if it's `False`. The new version simply gives back the answer of the comparison.

It doesn't need `global` either: a function may *read* a global variable without it. It only needs `global` to *change* one, like `start_timer` does.
</div>
</div>

<div class="quiz" markdown="1">
`start_timer(2)` runs at 10.0 seconds. The main loop calls `is_timer_expired()` at 11.5 and at 12.3 seconds. What are the answers?

- `False`, then `True` <span class="say right">At 11.5: `1.5 > 2` is `False`. At 12.3: `2.3 > 2` is `True`.</span>
- `True`, then `True` <span class="say">Work out `11.5 - 10.0` first. Is that more than 2?</span>
- `False`, then `False` <span class="say">Work out `12.3 - 10.0`. Is that more than 2?</span>
</div>

## So, never sleep?

The template of the assignment still ends with `time.sleep(0.01)`. That's fine: a very short sleep gives the board a moment of rest, and 0.01 seconds is far too short for anyone to notice. The problem is a *long* sleep in the middle of a behaviour.

<div class="quiz" markdown="1">
Which of these lines would make your creature feel dead?

- `time.sleep(0.05)` at the end of the main loop <span class="say">The board looks again within 0.05 seconds. Nobody notices that.</span>
- `time.sleep(3)` while it "breathes" in <span class="say right">For 3 seconds it doesn't notice anything. That's what the timer, or the VarSpeed library on the next page, is for.</span>
</div>

## Before you go on

Explain to someone next to you:

- What does "blocking" mean, and why does it make a creature feel dead?
- How does a timer let the board wait without stopping?
- Why can `is_timer_expired()` give back a comparison directly?

[Next: write a movement](write-a-movement){: .btn .btn-blue }
