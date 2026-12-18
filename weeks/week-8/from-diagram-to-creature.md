---
layout: default
title: "1. From diagram to creature"
parent: "Week 8: Bring your creature to life"
grand_parent: "Weekly lessons"
nav_order: 1
lesson: true
---

# 1. From diagram to creature

On this page you follow one example creature from diagram to code. Then you build your own in the same way.

The example sleeps and breathes slowly with a white light. When a hand comes close, it wakes up and flickers red. It stays awake for at least 3 seconds, and falls asleep again when the hand has gone.

| State | Movement | Arrow out |
|:--|:--|:--|
| *sleeping* (start) | Breathes white, slowly | Hand closer than 100 mm: start a timer of 3 s, go to *awake* |
| *awake* | Flickers red | Hand further than 150 mm **and** the timer has expired: go to *sleeping* |

## Where does everything go?

The code of a creature has the same parts as your earlier programs, plus the sequences.

<div class="quiz" markdown="1">
Where do you write `sleep_sequence = [ ... ]`?

- Above the main loop, with the other settings <span class="say right">A sequence is a setting: it's the same on every pass. Writing it inside the loop makes a new list on every pass, and then the library starts again and again, and gets stuck.</span>
- Inside the main loop, in the state that uses it <span class="say">Then it's made again on every pass. The library sees a "new" sequence each time and starts it over, so your creature gets stuck.</span>
- Inside the arrow that goes to that state <span class="say">The arrow only runs once. The state needs the sequence on every pass.</span>
</div>

<div class="predict" markdown="1">
**Predict.** A student calls `vs.sequence(...)` only on the arrow into *sleeping*, once, and not in the state itself. What does the light do?

<div class="compare" markdown="1">
Nothing. The library doesn't run by itself in the background. Each call works out **one** next value. So a state has to call `vs.sequence(...)` on every pass, for as long as the creature is in that state.

That's also why the library is non-blocking: each call is quick, and in between your code can read the sensor.
</div>
</div>

## The code of the example

```python
while True:
    distance = dist_sensor.range

    if current_state == state_sleeping:
        position, running, changed = vs.sequence(sequence=sleep_sequence, loop_max=0)
        if changed:
            set_led_color((0, 0, 0, position))
        if distance < wake_below:
            current_state = state_awake
            start_timer(3)

    elif current_state == state_awake:
        position, running, changed = vs.sequence(sequence=awake_sequence, loop_max=0)
        if changed:
            set_led_color((position, 0, 0, 0))
        if distance > sleep_above and is_timer_expired():
            current_state = state_sleeping

    time.sleep(0.01)
```

Each state does two things on every pass: it plays its movement, and it checks its arrows.

<div class="quiz" markdown="1">
What does `and` do in `if distance > sleep_above and is_timer_expired():`?

- The creature falls asleep when one of the two is true <span class="say">That's what `or` does. With `and`, one isn't enough.</span>
- The creature only falls asleep when both are true <span class="say right">The hand has to be gone, **and** the 3 seconds have to be over. So even a short wave wakes it up for at least 3 seconds.</span>
</div>

## Try it

First, a version that looks almost right: one threshold at 100 mm, and no timer. Hold your hand still at about 100 mm.

<div class="sim creature-sim" data-naive markdown="0"></div>

<div class="predict" markdown="1">
What happens when your hand stays at about 100 mm? Count how often the creature wakes up and falls asleep. And what does the light do?

<div class="compare" markdown="1">
It switches between asleep and awake all the time, sometimes dozens of times per second, because the sensor's number jumps around the threshold.

And the light **freezes**. Each switch gives the library a different sequence, so it starts that sequence again from its first step. It never gets to take a step before the next switch. The creature doesn't look nervous: it looks dead.

It's the problem you solved in week 4 with two thresholds.
</div>
</div>

Now the example as designed: wake below 100 mm, sleep above 150 mm, and at least 3 seconds awake.

<div class="sim creature-sim" markdown="0"></div>

Try it:

- Hold your hand at 100 mm again. Does it still switch?
- Wave your hand past quickly: close, then far away. How long does it stay awake?
- Look at the light when it switches. Does the brightness jump, or does it continue from where it was?

## Build yours in parts

Like the walkie-talkie in week 5: build a part, test it, then add the next.

**Part 1: one state, one movement.** Start from the [template of the assignment](../../assignments/07+08-animistic-design/#code-template). Put the sequences of both states above the main loop. Make only your starting state play its movement. Test: does it move the way you designed?

**Part 2: the second state.** Add the other state, and change the arrow by hand: for now, make `current_state` start as the second state. Test: does it play its own movement?

**Part 3: the arrows.** Add the sensor and the arrows, with the thresholds you measured. Test each arrow on its own.

<details markdown="1">
<summary>Hint: the sensor and the timer</summary>

The distance sensor works as in [week 4](../week-4/from-number-to-button#write-it). Put this above the main loop:

```python
import busio
import adafruit_vl53l0x

i2c_port = busio.I2C(board.SCL, board.SDA)
dist_sensor = adafruit_vl53l0x.VL53L0X(i2c_port)
wake_below = 100
sleep_above = 150
```

And the timer functions from [week 7](../week-7/waiting-without-stopping#the-timer-written-shorter), also above the main loop.
</details>

<details markdown="1">
<summary>The whole example program</summary>

Only open this when you've tried your own version. Compare it part by part.

```python
import time
import board
import busio
import neopixel
import adafruit_vl53l0x
from varspeed import Vspeed

# -- States
state_sleeping = 0
state_awake = 1
current_state = state_sleeping

# -- Distance sensor
i2c_port = busio.I2C(board.SCL, board.SDA)
dist_sensor = adafruit_vl53l0x.VL53L0X(i2c_port)
wake_below = 100     # mm
sleep_above = 150    # mm

# -- LED
led = neopixel.NeoPixel(board.D10, 1, brightness=0.5, auto_write=False, pixel_order=neopixel.GRBW)

def set_led_color(color):
    led.fill(color)
    led.show()

# -- Timer
last_timer_mark = 0
timer_duration = 0

def start_timer(duration):
    global last_timer_mark, timer_duration
    last_timer_mark = time.monotonic()
    timer_duration = duration

def is_timer_expired():
    return (time.monotonic() - last_timer_mark) > timer_duration

# -- Movements
vs = Vspeed(init_position=0, result="int")
vs.set_bounds(lower_bound=0, upper_bound=255)

sleep_sequence = [
    (80, 3.0, 15, "SineEaseInOut"),
    (0, 3.0, 15, "SineEaseInOut"),
]
awake_sequence = [
    (255, 0.3, 2, "QuadEaseOut"),
    (60, 0.3, 2, "QuadEaseIn"),
]

# -- Main loop
while True:
    distance = dist_sensor.range

    if current_state == state_sleeping:
        position, running, changed = vs.sequence(sequence=sleep_sequence, loop_max=0)
        if changed:
            set_led_color((0, 0, 0, position))
        if distance < wake_below:
            current_state = state_awake
            start_timer(3)

    elif current_state == state_awake:
        position, running, changed = vs.sequence(sequence=awake_sequence, loop_max=0)
        if changed:
            set_led_color((position, 0, 0, 0))
        if distance > sleep_above and is_timer_expired():
            current_state = state_sleeping

    time.sleep(0.01)
```
</details>

## Before you go on

Explain to someone next to you:

- Why does each state call `vs.sequence(...)` on every pass?
- Why are the sequences written above the main loop?
- What would your creature do without the timer, or without the second threshold?

[Next: a second movement](a-second-movement){: .btn .btn-blue }
