---
layout: default
title: "1. Your board is a keyboard"
parent: "Week 3: Game controller"
grand_parent: "Weekly lessons"
nav_order: 1
lesson: true
---

# 1. Your board is a keyboard

You know your board as a USB drive. It can also tell your laptop: "I'm a keyboard." From then on, your code can press keys.

<div class="predict" markdown="1">
**Think first.** Your board presses the letter A. How does your laptop know that this A came from your board, and not from your own keyboard? And where does the letter appear?

<div class="compare" markdown="1">
For the program you're using, there is no difference: an A is an A. It appears wherever your cursor is at that moment. That can be your game, but also a chat, or **your own code in Mu**.

That's why you first learn how to stop it.
</div>
</div>

## The emergency stop

A mistake in your code can make the board press keys again and again. Then it's hard to repair the code, because the board types right through it.

**Quick:** unplug the USB cable. Everything stops.

**To repair the code:** start the board in **safe mode**. Then it doesn't run your `code.py`, but you can still open and change the file.

1. Press the reset button (**RST**) on the Pico Expander, or plug the board in.
2. The status light starts to blink. Press **BOOTSEL** on the green Pico while it blinks.
3. Repair your code and save it.
4. Press the reset button again. Your program runs as usual.

**Practise this now**, while nothing is wrong. Did it work? Then your program doesn't run, but you can still see the CIRCUITPY drive.

<div class="quiz" markdown="1">
You're in safe mode. You repair your code and save it, but nothing happens. What's going on?

- The repair is wrong <span class="say">Maybe, but you can't know yet. Is your program running at all in safe mode?</span>
- The board doesn't start programs in safe mode, not even after saving <span class="say right">Press the reset button to leave safe mode. Then your new code runs.</span>
- The file wasn't saved <span class="say">Saving works normally. What is different in safe mode?</span>
</div>

## Press one key

This program presses the letter A once. There is no `while True`, so it can't get out of hand.

```python
import time
import usb_hid
from adafruit_hid.keyboard import Keyboard
from adafruit_hid.keycode import Keycode

keyboard = Keyboard(usb_hid.devices)

time.sleep(5)
keyboard.press(Keycode.A)
keyboard.release_all()
print("done")
```

Open an empty text document. Save the code, and click in the document within 5 seconds.

<div class="predict" markdown="1">
**Predict.** What appears in the document? And what if you leave your cursor in Mu?

<div class="compare" markdown="1">
One letter `a` appears where your cursor is. If you stay in Mu, it ends up in your code, and you get a strange error the next time you save.

Nothing happened? Check whether you clicked in the document in time. On a Mac, a window about an unknown keyboard may open the first time. You can close it.
</div>
</div>

## Commands from a library

You didn't write `press` yourself. Someone else did, and put it in a **library**: `adafruit_hid`.

Look at the dot in `keyboard.press(...)`. Read it as "of the": *the press command of the keyboard*. You've seen that before, in `leds.show()` and `button.value`.

| Line | What it does |
|:--|:--|
| `keyboard.press(Keycode.A)` | Pushes the key down, **and keeps it down** |
| `keyboard.release(Keycode.A)` | Lets go of that one key |
| `keyboard.release_all()` | Lets go of every key |

<div class="quiz" markdown="1">
Your code runs `keyboard.press(Keycode.SPACE)` and nothing else. What does your laptop think?

- Someone tapped the space bar <span class="say">For a tap you need two things: down and up. Which one is missing?</span>
- Someone is holding the space bar down <span class="say right">Your laptop waits for the moment the key goes up. It doesn't come until your code says so.</span>
- Nothing, the key has to be released first <span class="say">Many games react as soon as a key goes down.</span>
</div>

Which keys are there? Ask your board, in the REPL:

```python
from adafruit_hid.keycode import Keycode
dir(Keycode)
```

<div class="predict" markdown="1">
Which key does your game use? Find its name in the list.

<div class="compare" markdown="1">
Common ones are `SPACE`, `UP_ARROW`, `DOWN_ARROW`, `LEFT_ARROW`, `RIGHT_ARROW` and the letters, such as `W`. In your code you write `Keycode.` in front of it.

Copy the name exactly. Python sees `Space` and `SPACE` as two different names.
</div>
</div>

## Before you go on

Explain to someone next to you:

- How do you stop a board that won't stop typing?
- Why does a key press need two commands?
- Where do you look up the name of a key?

[Next: from diagram to code](from-diagram-to-code){: .btn .btn-blue }
