---
layout: default
title: "3. Your controller"
parent: "Week 4: Beyond buttons"
grand_parent: "Weekly lessons"
nav_order: 3
lesson: true
---

# 3. Your controller

Now choose the input that suits your design. A button, the distance sensor, or another sensor: what matters is what the player does and how that feels.

## Start from the movement

<div class="predict" markdown="1">
What should the player **do** with your controller? Describe the movement, not the sensor. Then think: which sensor can notice that movement?

<div class="compare" markdown="1">
Some examples:

- Ducking or reaching → distance sensor
- Leaning, steering or shaking → IMU
- Turning a dial → potentiometer
- Covering something with a hand → photoresistor
- Shouting or blowing → sound sensor

Not sure? Measure two sensors while you make the movement, and look at which line in the plotter changes most clearly.
</div>
</div>

## This week, you decide about AI

In the previous weeks, the lessons told you when to use AI. This week it's up to you. You might use it to understand a new sensor, to find a bug, or not at all. All of those are fine.

There is one rule: **keep an AI log** at the top of your `code.py`. It's handed in with your code.

```python
# AI log
# asked:   how do I read the IMU on my board?
# checked: the numbers changed when I tilted it, but its pin name was wrong
# kept:    the line with sensor.acceleration, and my own thresholds
```

Didn't use AI? Then write:

```python
# AI log
# not used
```

The log isn't graded. It helps you think about how you work, and it helps your coach help you.

### When AI talks about a sensor

AI has never seen your board or your sensor. Its answer is often for another version. Check these three things before you trust it:

1. **The pin names.** Are they in `dir(board)`? Your board doesn't know names like `board.GP4`.
2. **The library.** Is it in the `lib` folder of your CIRCUITPY drive? The kit's page for your sensor shows which one you need.
3. **The numbers.** Print them and look at them in the plotter. Do they change when you make your movement?

<div class="quiz" markdown="1">
AI gives you code for the IMU. It runs without errors, but the numbers stay at 0 whatever you do. What do you check first?

- Whether AI understood your question <span class="say">Maybe, but the code runs. What do the numbers tell you?</span>
- Whether the code uses the same sensor and connector as the kit's page <span class="say right">Code without errors can still read the wrong thing. Compare it with the example on the kit's page, line by line.</span>
- Whether your IMU is broken <span class="say">Possible, but rare. Test it with the example from the kit's page first. If that works, the sensor is fine.</span>
</div>

## Does it work in its body?

A sensor in a housing can behave differently than on the table. Measure again **after** every building step.

- **Distance sensor:** can it see out? A wall or a wire in front of it is also a distance.
- **IMU:** did you mount it differently than on the table? Then a different one of the three numbers changes. Check which one.
- **Light sensor:** does it work in the studio light, and also near a window?
- **Sound sensor:** what happens when others in the studio are loud?

<div class="quiz" markdown="1">
Your distance controller worked on the table. In its housing, the key stays down all the time. What's the most likely cause?

- The thresholds are wrong <span class="say">They were right on the table. What has changed since then?</span>
- The sensor sees the inside of the housing <span class="say right">Something close in front of the sensor is "a hand nearby" for your code. Print the distance to check.</span>
- The keyboard library broke <span class="say">The key does go down, so the keyboard works. The question is why the code thinks it should be down.</span>
</div>

Print the measurement while you test. It's the quickest way to know whether a problem is in the body or in the code.

## What can you do now?

Try to do this without looking back:

- Explain what noise is, and how you can see it
- Explain why a controller with a sensor needs two thresholds
- Say why you chose your thresholds, using your measurements
- Show your AI log, and explain one line you kept

[Back to the week overview](./){: .btn }
[Go to week 5](../week-5/){: .btn .btn-blue }
