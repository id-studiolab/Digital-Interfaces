---
layout: default
title: "1. Your board"
parent: "Week 1: Reaction game"
grand_parent: "Weekly lessons"
nav_order: 1
lesson: true
---

# 1. Your board

Your board is a very small computer. It has no screen and no keyboard, and it does one thing: it runs **one program**, over and over, for as long as it has power. The language of that program is **CircuitPython**, a version of Python made for small boards.

In this step you find out where that program lives, how to talk to the board, and how it knows which button is which.

## The board looks like a USB drive

Connect the board to your laptop with the USB cable. A drive called **CIRCUITPY** appears. That drive *is* the memory of your board.

Open the drive and find these two:

- `code.py`: the program. The board looks for this file and runs it.
- `lib`: a folder with extra code written by others, such as code to control an LED. We call these **libraries**.

**Make a backup now:** copy `code.py` to your laptop, so you can always go back.

Then open Mu Editor, click **Load**, and open `code.py` from the CIRCUITPY drive. Replace everything in it with this:

```python
import board
import digitalio
import time

led = digitalio.DigitalInOut(board.LED)
led.direction = digitalio.Direction.OUTPUT

print("Hello, I just started")

while True:
    led.value = True
    time.sleep(1)
    led.value = False
    time.sleep(1)
```

<div class="predict" markdown="1">
**Predict.** You are about to click **Save**. You won't press anything on the board. What will the board do?

<div class="compare" markdown="1">
The small LED on the green Pico starts to blink. Saving is enough: the board notices that its file changed, stops the old program, and starts the new one **from the top**.

Now change one of the two `1`s to `0.1` and save again. Which half of the blink did you change?
</div>
</div>

<div class="quiz" markdown="1">
**Think ahead.** You unplug the board from your laptop and plug it into a phone charger. What happens?

- Nothing, the program is on my laptop <span class="say">Where did you save `code.py`? Look at the name of the drive.</span>
- It blinks, just like before <span class="say right">The program is stored on the board. Your laptop is only the place where you edit it. That is why your prototype can work without a laptop.</span>
- It only works after I copy the code again <span class="say">The drive is the board's own memory, and it keeps its files without power.</span>
</div>

{: .attention }
> Wait a moment after saving before you unplug the board. If you pull the cable while it is still writing, the file can get damaged.

## The board can talk back

The board has no screen, but it can send text to your laptop. In Mu, click **Serial**. A panel opens at the bottom: the **serial monitor**. Everything the program prints with `print()` appears there.

Save `code.py` again while you watch the panel.

<div class="quiz" markdown="1">
The LED blinks again and again. How often does `Hello, I just started` appear after one save?

- Once <span class="say right">That line is above `while True:`, so it runs once, at the start. Only the indented lines below `while True:` repeat.</span>
- Every time the LED blinks <span class="say">Try it and count. Then look at where the line is: above or below `while True:`?</span>
- Never <span class="say">Is the serial panel open? Save once more and watch closely.</span>
</div>

### Break it on purpose

Change `print` into `pritn` and save.

<div class="predict" markdown="1">
**Predict.** What will the LED do, and what will you see in the serial monitor?

<div class="compare" markdown="1">
The program stops, so your one-second blinking stops too. You may see a few short flashes now and then: that is the board's own signal that something went wrong. The serial monitor shows something like this:

```
Traceback (most recent call last):
  File "code.py", line 8, in <module>
NameError: name 'pritn' is not defined
```

Read an error **from the bottom up**. The last line says *what* is wrong: Python doesn't know the name `pritn`. The line above says *where*: line 8.

An error message is not a punishment. It is the board telling you where to look. Fix the line and save.
</div>
</div>

## Ask the board a question: the REPL

So far you wrote a whole program and saved it. You can also type **one line** and get an answer straight away. That is called the **REPL**: it **r**eads your line, **e**valuates it, **p**rints the answer, and **l**oops back for the next one.

1. Click inside the serial panel.
2. Press <kbd>Ctrl</kbd> + <kbd>C</kbd> to stop the program. On a Mac this is also <kbd>Ctrl</kbd>, not <kbd>Cmd</kbd>.
3. Press <kbd>Enter</kbd>. You now see `>>>`. The board is waiting for you.

Type these one at a time, with <kbd>Enter</kbd> after each. **Guess the answer before you press Enter.**

```python
2 + 3
"red" + "blue"
5 > 3
import board
dir(board)
```

<div class="predict" markdown="1">
The last one, `dir(board)`, gives a long list. What do you think it is a list of? Can you find `D6` in it?

<div class="compare" markdown="1">
It is a list of every name your board knows: mostly its connection points. Whatever is in this list, you can use in your code as `board.` plus that name, such as `board.D6`.

You just asked the board itself, instead of searching online. That matters, because **other boards use other names**. Many examples online, and many AI answers, are written for a different board. If a name isn't in your list, your board doesn't know it.
</div>
</div>

Press <kbd>Ctrl</kbd> + <kbd>D</kbd> to leave the REPL and start your program again.

<div class="quiz" markdown="1">
You typed `2 + 3` in the REPL and got `5`. You restart the board. Is your line still there?

- Yes, it is in `code.py` now <span class="say">Open `code.py` and look. Did the REPL change it?</span>
- No, it is gone <span class="say right">The REPL is for trying things out. What you want to keep belongs in `code.py`.</span>
</div>

## How the code knows which button is which

Your Pico Expander has white connectors along its edges. Look closely at the one marked **D6~/D7~**.

<img src="https://id-studiolab.github.io/Connected-Interaction-Kit/components/pico-expander/assets/picoexpander-horizontal.svg" alt="Drawing of the Pico Expander. The white connectors along the top edge are marked D14/D15, D12/D13, D10/D11, D8/D9 and D6/D7." width="640"/>

A connector has four wires:

- **VCC** and **GND** bring power to the component.
- The other two carry **signals**. Each has its own number. These are called **pins**.

So the connector D6/D7 holds two pins: 6 and 7. The buttons and the LED in this week's game need only one signal, and use the **first** number. In code, you write that pin as `board.D6`.

<div class="quiz" markdown="1">
This line is in the game: `pin_leds = board.D10`. Where do you plug in the LED?

- The connector D8/D9 <span class="say">Look for the connector that has the number 10 printed next to it.</span>
- The connector D10/D11 <span class="say right">The number in the code and the number on the board have to match.</span>
- Any free connector, the board will find it <span class="say">The board can't see what you plugged in. It only does what the code says.</span>
</div>

### Try it: cable and code

Below, the code and the cable don't agree. Press the button first. Then fix it in **two different ways**.

<div class="sim pin-practice" markdown="0">
<h4>Is the code listening in the right place?</h4>
</div>

<div class="predict" markdown="1">
You found two ways to fix it. What are they, and which is quicker when your prototype is already glued together?

<div class="compare" markdown="1">
You can move the cable to where the code is listening, or change the number in the code to where the cable is. In a finished prototype, changing one number in the code is usually easier.
</div>
</div>

## In and out

Everything you connect is one of two kinds:

- An **input** tells the board something. A button is an input. `red_button.value` asks: *is it pressed right now?* The answer is `True` or `False`.
- An **output** does something. The LED is an output. Your code tells it what to show.

That is why this week's code has the line `red_button.direction = digitalio.Direction.INPUT`: a pin can do either, so you have to say which.

<div class="quiz" markdown="1">
Which of these is an input?

- A buzzer <span class="say">A buzzer makes sound because the board tells it to.</span>
- A servo motor <span class="say">A motor moves because the board tells it to.</span>
- A touch sensor <span class="say right">It tells the board whether someone is touching it. For the code it behaves just like a button.</span>
</div>

## Can you solve these?

These three will happen to you or your neighbour this week. Decide what you would check, then open the answer.

<details markdown="1">
<summary>"I saved my code, but the board still does the old thing."</summary>

Check **where** you saved it. Did you open `code.py` from the CIRCUITPY drive, or the copy on your laptop? The name must also be exactly `code.py`. The board ignores `code (1).py`.
</details>

<details markdown="1">
<summary>"My button does nothing, and there is no error."</summary>

Compare the number in the code with the number at the connector. Python can't tell that a cable is in the wrong place, so you won't get an error.
</details>

<details markdown="1">
<summary>"Everything stopped."</summary>

Open the serial monitor and read the last line. Is there an error? Then it also tells you the line number. Do you see `>>>`? Then you are in the REPL: press <kbd>Ctrl</kbd> + <kbd>D</kbd>.
</details>

## Before you go on

Explain these to someone next to you, without looking back:

- What happens between clicking Save and seeing the LED change?
- What is the difference between `code.py` and the REPL?
- What does `board.D8` mean?

[Next: four ideas](four-ideas){: .btn .btn-blue }
