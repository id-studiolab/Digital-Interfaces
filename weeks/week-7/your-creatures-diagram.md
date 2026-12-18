---
layout: default
title: "3. Your creature's diagram"
parent: "Week 7: A creature that feels alive"
grand_parent: "Weekly lessons"
nav_order: 3
lesson: true
---

# 3. Your creature's diagram

Next week you build your creature. This week you decide what it does. A diagram on paper is much quicker to change than code.

## Look at an example first

The [trigger example](../../assignments/07+08-animistic-design/trigger-different-sequences-index) in the assignment is a creature that sleeps until it's touched, and gets angry while you touch it. Its main loop looks like this, without the details:

```python
while True:
    if touch.value == False:
        # play the sleep sequences
    elif touch.value == True:
        # play the angry sequences
```

<div class="predict" markdown="1">
This creature has no `current_state`. It looks at the sensor on every pass. What *can't* this creature do? Think of a creature that stays angry for a while after you let go.

<div class="compare" markdown="1">
It can't remember anything. The moment you let go, it's asleep again, because the code only asks "is it touched *now*?".

A creature that stays angry for 5 seconds, or that only wakes up after being touched three times, needs to remember where it is. That's what states are for, just like in your controller and walkie-talkie.
</div>
</div>

## What changes between the two examples

When the example switches from the sleep sequence to the angry one, the library starts the new sequence from its first step, from wherever the light is at that moment. The light doesn't jump.

<div class="quiz" markdown="1">
The light is at 120, halfway through breathing in, when you touch the creature. The angry sequence starts with `(MAX_LED, 0.01, 1, "QuadEaseInOut")`. What happens?

- The light jumps to 0 first, then goes to the maximum <span class="say">The library starts from where the light is now, not from 0.</span>
- The light goes from 120 to the maximum <span class="say right">The new sequence starts from the current value. That's why switching looks smooth.</span>
- The sleep sequence finishes first, then the angry one starts <span class="say">The example asks for the angry sequence on the very next pass, and the library switches straight away.</span>
</div>

## Design your creature

Answer these on paper, in this order.

**1. Who is it, and what are its two opposite states?**
For example *sleeping* and *awake*, *shy* and *curious*, *calm* and *agitated*. Which one does it start in? That's the circle with the double line.

**2. What does it do in each state?**
Each state plays its own movement. Use the two movements you designed on the previous page.

**3. What makes it change?**
Each arrow needs a cause above the line: a sensor, or a timer. Think of what you learned in week 4: is it a button, or a number with thresholds?

**4. What does it do on the way?**
The action below the line of an arrow: change colour, start a timer, make a sound.

<div class="predict" markdown="1">
Your creature wakes up when your hand comes closer than 100 mm, and falls asleep again when it's further away. What problem from week 4 will you see when a hand hovers at about 100 mm?

<div class="compare" markdown="1">
It will flicker between asleep and awake, because the sensor's number jumps up and down around the threshold. Use two thresholds, as in [week 4](../week-4/from-number-to-button#two-thresholds): wake up below 100 mm, fall asleep again above 150 mm.

Or add a timer: once it's awake, it stays awake for at least 3 seconds.
</div>
</div>

## Check your diagram

Go through these questions. Each "no" is something you can fix now, on paper, instead of next week in your code.

| Question | Yes? |
|:--|:--|
| Does every state have at least one arrow out of it? | |
| Can you get back to the starting state from every other state? | |
| Does every arrow have a cause that the board can measure? | |
| Does every state have a movement, written as steps? | |
| Are your fast movements still fast with your main loop's `time.sleep()`? Check them in the simulation. | |

## Ask for a second opinion

Show your diagram to someone from another team, and let them explain it back to you without your help. Where they get stuck, your diagram isn't clear yet.

You can also describe your diagram to AI, and ask: *"which situations did I forget?"* Check every suggestion yourself: does it fit what you want your creature to be? Write it in your AI log.

## What can you do now?

Bring these to next week's studio:

- Your diagram, with a cause and an action on every arrow
- At least two sequences, tried on your board
- The sensor you want to use, and its thresholds

Try to do this without looking back:

- Explain why the trigger example can't stay angry after you let go
- Explain why switching sequences doesn't make the light jump
- Point to the arrow in your diagram that's most likely to flicker, and say how you prevent it

[Back to the week overview](./){: .btn }
[Go to week 8](../week-8/){: .btn .btn-blue }
