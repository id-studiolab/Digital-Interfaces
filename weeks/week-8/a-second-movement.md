---
layout: default
title: "2. A second movement"
parent: "Week 8: Bring your creature to life"
grand_parent: "Weekly lessons"
nav_order: 2
lesson: true
---

# 2. A second movement

A creature feels more alive when its light and its body move together: it breathes and slowly turns its head, or it flickers and shakes. This page adds a second actuator, such as a servo motor. Each actuator gets its own movement.

## One library object per actuator

Look at how the [running two sequences](../../assignments/07+08-animistic-design/running-two-sequences-index) example starts:

```python
vs_led = Vspeed(init_position=MIN_LED, result="int")
vs_led.set_bounds(lower_bound=MIN_LED, upper_bound=MAX_LED)

vs_servo = Vspeed(init_position=MIN_SERVO, result="int")
vs_servo.set_bounds(lower_bound=MIN_SERVO, upper_bound=MAX_SERVO)
```

Two objects: one for the LED, one for the servo. Each object remembers where *its* actuator is, which step it's on, and when the next step is due.

<div class="predict" markdown="1">
**Predict.** A student uses one object, `vs`, for both. On every pass, the code calls `vs.sequence(sequence=led_sequence, ...)` and then `vs.sequence(sequence=servo_sequence, ...)`. What do the LED and the servo do?

<div class="compare" markdown="1">
**Neither moves at all.** On every call, the object sees a different sequence than the last time, so it thinks a new sequence has started and goes back to its first step. It never gets to take a single step.

We tried this with the real library: with one shared object, both outputs stayed at 0. With two objects, both moved as designed.
</div>
</div>

{: .note }
> In the text of the [running two sequences](../../assignments/07+08-animistic-design/running-two-sequences-index) example, the LED is on D6 and the servo on D8. In its code, they're on D10 and D12. Check which connectors your cables are in, and make the code match.

## The servo

A servo turns to an angle between 0 and 180 degrees. See its [kit page](https://id-studiolab.github.io/Connected-Interaction-Kit/components/servo-motor/servo-motor) for how to connect it. Above the main loop:

```python
import pwmio
from adafruit_motor import servo

pwm = pwmio.PWMOut(board.D12, duty_cycle=2 ** 15, frequency=50)
my_servo = servo.Servo(pwm)

vs_servo = Vspeed(init_position=0, result="int")
vs_servo.set_bounds(lower_bound=0, upper_bound=180)

sleep_servo = [
    (10, 2.0, 5, "SineEaseInOut"),
    (0, 2.0, 5, "SineEaseInOut"),
]
awake_servo = [
    (90, 0.3, 2, "QuadEaseOut"),
    (60, 0.3, 2, "QuadEaseIn"),
]
```

And in each state, next to the light:

```python
        angle, moving, angle_changed = vs_servo.sequence(sequence=sleep_servo, loop_max=0)
        if angle_changed:
            my_servo.angle = angle
```

<div class="quiz" markdown="1">
Why `angle, moving, angle_changed`, and not `position, running, changed` again?

- Python requires a different name <span class="say">Python would allow the same names. It would simply overwrite the values of the light.</span>
- So that you can't mix up the light's values with the motor's <span class="say right">With the same names, the motor's values replace the light's in the middle of a pass. That works as long as you're careful, but a clear name prevents a mistake when you change the code later.</span>
- The library only works with these names <span class="say">You choose the names. The library only gives back three values, in this order.</span>
</div>

<div class="predict" markdown="1">
Why `set_bounds(lower_bound=0, upper_bound=180)` for the servo, and not 0 to 255 like the LED?

<div class="compare" markdown="1">
A servo can only turn to angles between 0 and 180. The bounds make sure that the library never gives back a value the servo can't do, even if you make a typo in a sequence. With 0 to 255, a step to 255 would go wrong.
</div>
</div>

## Other actuators

Not every creature needs a servo. A vibration motor or a buzzer can also be part of a movement. Look up how to control it on its page in the [Connected Interaction Kit](https://id-studiolab.github.io/Connected-Interaction-Kit/components/). Give it its own `Vspeed` object, with bounds that fit what it can do.

## Repair this

This code should make the creature breathe and turn its head slowly. Something is wrong. Find it before you open the answer.

```python
vs = Vspeed(init_position=0, result="int")
vs.set_bounds(lower_bound=0, upper_bound=255)

while True:
    sleep_sequence = [(80, 3.0, 15, "SineEaseInOut"), (0, 3.0, 15, "SineEaseInOut")]
    position, running, changed = vs.sequence(sequence=sleep_sequence, loop_max=0)
    if changed:
        set_led_color((0, 0, 0, position))
    angle, moving, angle_changed = vs.sequence(sequence=sleep_servo, loop_max=0)
    if angle_changed:
        my_servo.angle = angle
    time.sleep(0.01)
```

<details markdown="1">
<summary>What's wrong?</summary>

Two things:

1. `sleep_sequence` is written inside the main loop. Move it above the loop.
2. The LED and the servo share one object, `vs`. Give the servo its own: `vs_servo`, with bounds from 0 to 180.

With both mistakes, nothing moves at all. Which one would you have found first by testing in parts?
</details>

## Before you go on

- Does each actuator have its own `Vspeed` object, with its own bounds?
- Does each state play a movement for each actuator?
- Do your fast movements still feel fast with your main loop's `time.sleep()`? Try them in the [simulation of week 7](../week-7/write-a-movement#why-does-it-take-longer-than-you-asked).

[Next: test and finish](test-and-finish){: .btn .btn-blue }
