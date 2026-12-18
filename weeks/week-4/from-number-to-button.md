---
layout: default
title: "2. From number to button"
parent: "Week 4: Beyond buttons"
grand_parent: "Weekly lessons"
nav_order: 2
lesson: true
---

# 2. From number to button

Your week 3 controller asks `if button.value:`. A sensor doesn't answer yes or no. But you can turn its number into a yes or no yourself:

```python
if distance < 100:
```

"Is the hand closer than 10 cm?" The answer is `True` or `False`, just like a button. The number you compare with is called a **threshold**.

## One threshold

In this simulation you are the hand. Move the top slider. The black line is what the sensor measures, the red dashed line is the threshold.

<div class="sim threshold-sim" markdown="0"></div>

<div class="predict" markdown="1">
**Try this.** Move your hand slowly from far to close, and stop **exactly at the red line**. What happens to the key? Count how often it goes down.

<div class="compare" markdown="1">
The key goes down, up, down, up, while your hand doesn't move. The noise makes the measurement wobble across the line: 98, 103, 97, 104...

For a player, it's like a controller that's having a fit. You saw the same thing in week 3 with [controller 2](../week-3/from-diagram-to-code#controller-2): many presses where you meant one.
</div>
</div>

<div class="quiz" markdown="1">
How do you solve this?

- Make the noise go away <span class="say">Every sensor has noise. You can reduce it, but never remove it completely.</span>
- Choose a different number for the threshold <span class="say">Try it in the simulation. At every number, the same thing happens when your hand is right there.</span>
- Use **two** thresholds: one to press, one to let go <span class="say right">Go on to see why that works.</span>
</div>

## Two thresholds

Use one threshold to **press**: the hand comes closer than 100 mm. Use another one to **let go**: the hand goes further than 150 mm. In between, nothing changes.

<div class="sim threshold-sim" data-two markdown="0"></div>

<div class="predict" markdown="1">
**Try the same thing.** Stop at the red line, then at the blue line, and then in between. Does the key still flicker? Why not?

<div class="compare" markdown="1">
No. Once the key is down, the hand has to go all the way past the **blue** line to release it. The wobble of a few millimetres can't bridge that gap.

You know this from a thermostat: the heating turns on at 19 degrees and off at 21, not on and off at exactly 20.
</div>
</div>

<div class="predict" markdown="1">
Make the gap between the two lines very small, then very large. How does it feel for a player?

<div class="compare" markdown="1">
- **Too small:** it flickers again, because the wobble is larger than the gap.
- **Too large:** the player has to move a long way before the key lets go. The controller feels slow.

A good gap is a little bigger than the wobble you measured. That's a design choice, and your measurements tell you where to start.
</div>
</div>

## Write it

Start from a copy of your week 3 controller. You need three changes:

1. Add the sensor (the first lines of the measuring code from step 1).
2. Measure once, at the start of every pass through the loop.
3. Replace the two questions about the button with questions about the distance.

Choose your thresholds from **your own measurements table**, not from this page.

<details markdown="1">
<summary>Hint 1: where do the thresholds go?</summary>

Give them names in the Variables part, such as `press_below = 100`. Then you can change them in one place while you're testing.
</details>

<details markdown="1">
<summary>Hint 2: the two questions</summary>

In the state *wait*, the question was "is the button pressed?" It's now "is the hand closer than `press_below`?"

In the state *key is pressed*, the question was "is the button released?" Which threshold do you use there?
</details>

<details markdown="1">
<summary>One way to do it</summary>

Below the lines for the keyboard:

```python
i2c_port = busio.I2C(board.SCL, board.SDA)
dist_sensor = adafruit_vl53l0x.VL53L0X(i2c_port)

press_below = 100
release_above = 150
```

The main loop:

```python
while True:
    distance = dist_sensor.range

    if current_state == state_wait:
        if distance < press_below:
            keyboard.press(key)
            current_state = state_button_is_pressed

    elif current_state == state_button_is_pressed:
        if distance > release_above:
            keyboard.release(key)
            current_state = state_wait

    time.sleep(0.07)
```

Don't forget `import busio` and `import adafruit_vl53l0x` at the top.
</details>

<div class="predict" markdown="1">
The code measures **once**, at the start of the loop, and stores the answer in `distance`. Why not write `dist_sensor.range` in both `if`s?

<div class="compare" markdown="1">
Each time you write `dist_sensor.range`, the sensor measures again, and that takes a little time. More importantly, it can give a different number each time. If you measure once, every part of the loop works with the same measurement. That makes your program easier to understand, and easier to check with `print`.
</div>
</div>

## Test it

Before each test, say what should happen. Then try it.

1. What should happen when you move your hand slowly closer?
2. And when you hold it just below the first threshold?
3. And when you hold it between the two thresholds?
4. And when you pull your hand away completely?
5. What should happen with nothing in front of the sensor for a minute?

<div class="predict" markdown="1">
Look at the last test. With nothing in front of it, the sensor may give `8190`. Does your controller do the right thing?

<div class="compare" markdown="1">
Yes: `8190` is greater than `release_above`, so the key goes up, or stays up. Here the strange number happens to do no harm.

But imagine you wanted "far away" to press a key. Then `8190` would press it as soon as nobody is there. Check what a sensor does at the edges of its range, not only in the middle.
</div>
</div>

## Using another sensor?

The idea stays the same. Only the numbers change.

- **Potentiometer, light or sound:** values go from 0 to 65535. For "more is pressed", you use `>` to press and `<` to let go. Check the order of your two thresholds.
- **IMU:** choose **one** of the three numbers, the one that changes most when the player makes their movement. Start with that one alone.

[Next: your controller](your-controller){: .btn .btn-blue }
