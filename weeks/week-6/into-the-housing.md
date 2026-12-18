---
layout: default
title: "1. Into the housing"
parent: "Week 6: A body for your walkie-talkie"
grand_parent: "Weekly lessons"
nav_order: 1
lesson: true
---

# 1. Into the housing

Your walkie-talkie works on the table. Then you put it in a box, and the button that was on D6 is suddenly easier to reach from D10. Or a cable comes loose while you close the lid. This page helps you get through that without losing the working version.

## Before you start: save what works

Copy your working `code.py` to your laptop, and give it a name such as `walkie-talkie-works.py`. If something breaks later, you can always go back to it.

<div class="predict" markdown="1">
Why on your laptop, and not just on the CIRCUITPY drive?

<div class="compare" markdown="1">
The CIRCUITPY drive is the board's own storage. If the board breaks, is lost or has to be wiped, your code goes with it. And on the drive, only the file called `code.py` runs, so you would keep overwriting it.
</div>
</div>

## Changing a connector

In your housing, a button may fit better on another connector. Look at the top of the template:

```python
open_channel_pin = board.D6
...
speak_channel_pin = board.D8
...
pin_leds = board.D10
...
actuator = digitalio.DigitalInOut(board.D12)
```

<div class="quiz" markdown="1">
You move the speak button to the connector marked **D14/D15**. What do you write?

- `speak_channel_pin = board.D14` <span class="say right">A component uses the first pin of its connector. See [your board](../week-1/your-board#how-the-code-knows-which-button-is-which) in week 1.</span>
- `speak_channel_pin = board.D15` <span class="say">D15 is the second pin of that connector. On the Pico Expander, it's also wired to the button on the board itself.</span>
- `speak_channel_pin = board.D14/D15` <span class="say">That's how the connector is labelled, but your code needs the name of one pin.</span>
</div>

<div class="quiz" markdown="1">
You also move the motor, from D12 to D6. Which is the safest way to change the code?

- Change `board.D12` to `board.D6` in the line with `actuator` <span class="say">That works for the motor. But D6 is still used by the channel button. Two parts on one pin won't work.</span>
- First move the channel button somewhere else in the code, then change the motor's pin <span class="say right">Every pin may be used by only one part. Change one thing, test it, and then change the next.</span>
- Leave the code, because the board finds the motor by itself <span class="say">The board doesn't know what's plugged in. It only does what the pin names in your code say.</span>
</div>

## Test again, part by part

Each time you've built something in, test it as in week 5: one part at a time.

| Test | Expected | OK? |
|:--|:--|:--|
| Hold the channel button | The LED changes | |
| Press the speak button while the channel is open | A message appears on the Shiftr dashboard | |
| Your partner sends a ping | Your actuator reacts, and you can feel or hear it through the housing | |
| Shake the housing gently | Nothing comes loose, nothing is sent by itself | |

## Wires or code?

Something that worked on the table doesn't work in the housing. Again, check the middle first: is it the **hardware** or the **code**?

<div class="quiz" markdown="1">
The channel button doesn't seem to do anything anymore. You didn't change the code. What do you check first?

- Rewrite the code for the channel button <span class="say">The code hasn't changed and it worked before. So the code is probably not the problem.</span>
- Ask the board directly in the REPL whether it sees the button <span class="say right">If `button.value` changes when you press, the wiring is fine, and you look at the code. If it doesn't, look at the cable and the connector.</span>
- Buy a new button <span class="say">Possible in the end, but first find out where the fault is. That takes one minute.</span>
</div>

<details markdown="1">
<summary>How do you ask the button in the REPL?</summary>

Open the REPL (Ctrl+C, then Enter, see [your board](../week-1/your-board#ask-the-board-a-question-the-repl)), and type these lines one by one. Use the pin your button is on:

```python
import board, digitalio
b = digitalio.DigitalInOut(board.D6)
b.value
```

Press and hold the button, and type `b.value` again. Does the answer change from `False` to `True`? Then the wiring is fine. Press Ctrl+D to start your program again.
</details>

{: .note }
> Does the vibration motor feel weak in the housing? Then the housing may absorb it. Try placing it against the part of the housing that touches the hand. That's a design question, not a code question.

## Before you go on

- Is your working code saved on your laptop?
- Can you say, for each part, which pin it uses?
- Do you know how to find out whether a fault is in the wires or the code?

[Next: messages with meaning](messages-with-meaning){: .btn .btn-blue }
