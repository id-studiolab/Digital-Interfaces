---
layout: default
title: "3. Test and finish"
parent: "Week 8: Bring your creature to life"
grand_parent: "Weekly lessons"
nav_order: 3
lesson: true
---

# 3. Test and finish

Your creature works on the table. This page helps you make sure it also works for someone who doesn't know it, and that you can explain every line of it.

## Let it tell you what it does

When something odd happens, you want to know which state your creature is in. Add this at the bottom of the main loop, just above `time.sleep(0.01)`:

```python
    if current_state != last_state:
        print("state:", current_state)
        last_state = current_state
```

And above the main loop: `last_state = -1`

<div class="predict" markdown="1">
Why not simply `print("state:", current_state)` on every pass?

<div class="compare" markdown="1">
Then the serial monitor fills with up to 100 lines per second, all the same. With `last_state`, it only prints when the state **changes**. You see exactly when, and how often, your creature switches. If it prints many lines when you hold your hand still, you have flickering.

It's the same idea as `changed` in the library: only act when something is different.
</div>
</div>

## Test every arrow

Go through every arrow in your diagram. What should make it happen, and what do you expect to see? Try each one, and also try what should **not** make it happen.

For the example creature, the questions are:

1. *sleeping* to *awake*: bring your hand closer than 100 mm. Does it wake up?
2. *awake* to *sleeping*: take your hand away and wait 3 s. Does it fall asleep?
3. No arrow: hold your hand still at about 120 mm. Does it stay in its state?
4. No arrow: leave nothing in front of the sensor. Does it keep sleeping?

Ask the same questions about your own arrows.

## Let someone else try it

Give your creature to someone from another team, and don't explain anything. Watch what they do.

- Do they find out how to wake it up?
- Do they understand what it "feels"?
- Do they do something you didn't expect? What does your creature do then?

Each surprise is either a new arrow in your diagram, or a reason to change a movement.

## Tidy your code

Code that you hand in is read by others: your coach, and maybe a teammate next year. Go through this list:

1. Do the names of states say what the creature does, such as `state_sleeping`, and not `state_behaviour_1`?
2. Are all pins and thresholds at the top, with a comment saying what they're for?
3. Did you remove code that isn't used anymore?
4. Does each sequence have a comment saying what it should look like?
5. Is your AI log at the top complete?

## The explain test

This is the last week, and you decide how much you use AI. One rule stays: **you have to be able to explain every line of your code.**

Test it in pairs. Your partner points at three lines in your code, at random. For each line, explain:

1. What does this line do?
2. Why is it here, and what would happen without it?

If you can't explain a line, find out what it does, or remove it. A line you can't explain is a line you can't repair when it breaks.

## Look back

Eight weeks ago, you read your first `while True:`. Look at what you can do now:

| Week | What you learned |
|:--|:--|
| [1](../week-1/) | Read code, and follow what the board does line by line |
| [2](../week-2/) | Use functions, and a timer instead of `sleep` |
| [3](../week-3/) | Turn a diagram with states into code |
| [4](../week-4/) | Measure a sensor, and use two thresholds |
| [5](../week-5/) | Send messages between boards, build in parts, and find faults by halving |
| [6](../week-6/) | Compare text, and measure time |
| [7](../week-7/) | Write non-blocking code, and movements as sequences |
| [8](./) | Bring all of it together in one creature |

<div class="predict" markdown="1">
Which of these was hardest for you, and what helped you understand it in the end? And how did you use AI, and what did you learn about when it helps you and when it doesn't?

<div class="compare" markdown="1">
There's no right answer here. Keep what you wrote: it's a good start for the reflection in your report, and it helps you decide how you want to use AI in your next project.
</div>
</div>

[Back to the week overview](./){: .btn }
[All weekly lessons](../){: .btn }
