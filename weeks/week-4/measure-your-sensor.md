---
layout: default
title: "1. Measure your sensor"
parent: "Week 4: Beyond buttons"
grand_parent: "Weekly lessons"
nav_order: 1
lesson: true
---

# 1. Measure your sensor

Before you use a sensor, find out what it tells you. Designers who skip this step guess. Designers who measure know.

## A button answers a question. A sensor gives a number.

A button says `True` or `False`. A distance sensor says something like `243`: the number of millimetres to whatever is in front of it.

<div class="quiz" markdown="1">
Your game should react when a player's hand comes close. What does a button **not** tell you that a distance sensor does?

- Whether someone is there <span class="say">A button can do that too, if they press it.</span>
- **How** close the hand is <span class="say right">A button only knows yes or no. A number tells you how much, so your game can react to "a little" and "a lot".</span>
- Whether the board is on <span class="say">Neither of them tells you that.</span>
</div>

## Connect and print

The distance sensor goes into one of the connectors marked **I²C**. All three are connected to the same two pins, so it doesn't matter which one you use.

```python
import time
import board
import busio
import adafruit_vl53l0x

i2c_port = busio.I2C(board.SCL, board.SDA)
dist_sensor = adafruit_vl53l0x.VL53L0X(i2c_port)

while True:
    distance = dist_sensor.range
    print((distance,))
    time.sleep(0.07)
```

<div class="predict" markdown="1">
**Predict.** You hold your hand 10 cm above the sensor. What number do you expect?

<div class="compare" markdown="1">
About `100`. The sensor measures in **millimetres**. Did you think 10? Then you just found out why you measure first: a number without a unit doesn't tell you much.
</div>
</div>

## Watch it as a line

A row of numbers is hard to read. Click **Plotter** in Mu. You now see the same numbers as a line.

The plotter only works if you print the value between double brackets with a comma: `print((distance,))`. That's why the code looks a bit odd.

Move your hand slowly up and down above the sensor. Then hold it still.

<div class="predict" markdown="1">
You hold your hand completely still. Is the line flat?

<div class="compare" markdown="1">
No. It wobbles a few millimetres up and down, even when your hand doesn't move. Every sensor does this. It's called **noise**.

Remember this wobble. It will cause a problem in the next step.
</div>
</div>

## Measure your own sensor

Look at the numbers your sensor gives, not at what you expect.

1. What number do you get with your hand 5 cm above the sensor?
2. And with your hand 20 cm above it?
3. And with your hand very close, almost touching?
4. And with nothing in front of it?
5. Hold your hand still. How much does the number wobble?

<div class="quiz" markdown="1">
With nothing in front of the sensor, you may see a very large number, such as `8190`. What does that mean?

- Something is 8 metres away <span class="say">The sensor works up to about 1.2 metres. Can it really see 8 metres?</span>
- The sensor sees nothing in its range <span class="say right">A large, fixed number is the sensor's way of saying "nothing". Your code must not mistake it for a real distance.</span>
- The sensor is broken <span class="say">It gives that number every time nothing is there, and a normal number again when your hand comes back.</span>
</div>

The sensor works best between about 5 and 95 cm, and with light surfaces. A dark sleeve can give different numbers than a bare hand. Try it!

## The other sensors in your kit

Every sensor gives its own kind of number. The kit's pages tell you how to read each one. Measure before you use them, as you did above.

| Sensor | What number? | Connector |
|:--|:--|:--|
| [Distance sensor](https://id-studiolab.github.io/Connected-Interaction-Kit/components/time-of-flight-distance-sensor/time-of-flight-distance-sensor) | Millimetres to the nearest object | I²C |
| [IMU (motion sensor)](https://id-studiolab.github.io/Connected-Interaction-Kit/components/imu-sensor/imu-sensor) | Three numbers for acceleration, and three for rotation | I²C |
| [Rotary potentiometer](https://id-studiolab.github.io/Connected-Interaction-Kit/components/rotary-potentiometer/rotary-potentiometer) | How far it is turned, from 0 to 65535 | Analog |
| [Photoresistor](https://id-studiolab.github.io/Connected-Interaction-Kit/components/photoresistor/photoresistor) | How much light, from 0 to 65535 | Analog |
| [Sound sensor](https://id-studiolab.github.io/Connected-Interaction-Kit/components/sound-sensor/sound-sensor) | How loud, from 0 to 65535 | Analog |

### Analog sensors: check the pin name

The analog connectors on your Pico Expander are marked **A26**, **A27** and **A28**. The examples on the kit's pages use `board.A2`, because they were written for an older board.

<div class="predict" markdown="1">
How do you find out which name **your** board uses for the analog connector? You learned this in week 1.

<div class="compare" markdown="1">
Ask the board itself. In the REPL:

```python
import board
dir(board)
```

Find the name that matches the connector, and use that in your code, for example `analogio.AnalogIn(board.A26)`.
</div>
</div>

### The IMU gives three numbers

```python
accel_x, accel_y, accel_z = sensor.acceleration
```

This line gives three variables a value at once, one for each direction.

<div class="predict" markdown="1">
**Predict, then measure.** The IMU lies flat on the table and doesn't move. Are all three numbers 0?

<div class="compare" markdown="1">
No. One of the three is about `9.8` (or `-9.8`). That is gravity, which the sensor always feels. Which of the three it is depends on how the sensor lies.

Tilt it slowly. The 9.8 moves to another number. That's how the IMU tells you which way it's tilted: a good way to make a steering controller.
</div>
</div>

## Before you go on

- What unit does the distance sensor use?
- Why isn't the line in the plotter flat, even when nothing moves?
- What did your sensor give when nothing was there?

Keep your table of measurements. You need it in the next step.

[Next: from number to button](from-number-to-button){: .btn .btn-blue }
