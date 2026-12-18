---
layout: default
title: "2. From diagram to code"
parent: "Week 3: Game controller"
grand_parent: "Weekly lessons"
nav_order: 2
lesson: true
---

# 2. From diagram to code

You're going to write the main loop of a controller with one button. As long as you hold the button, the key is held down. When you let go, the key goes up.

That sounds simple. These two controllers show that it isn't.

## Two broken controllers

The top strip shows your button. The bottom strip shows what the laptop notices. **Tap** the button first, then **hold** it.

### Controller 1

```python
while True:
    if button.value:
        keyboard.press(key)
    time.sleep(0.07)
```

<div class="sim pad-sim" data-pad="stuck" markdown="0"></div>

<div class="predict" markdown="1">
What goes wrong, and which line is missing?

<div class="compare" markdown="1">
The key goes down and never comes up again. Nothing in this code lets go of it. In a game, your character would keep jumping or keep walking.
</div>
</div>

### Controller 2

```python
while True:
    if button.value:
        keyboard.press(key)
        keyboard.release_all()
    time.sleep(0.07)
```

<div class="sim pad-sim" data-pad="flood" markdown="0"></div>

<div class="predict" markdown="1">
Someone thought: "Then I'll let go of it straight away." What goes wrong now, when you hold the button?

<div class="compare" markdown="1">
Every time around the loop, the key goes down and up again. That's about 14 times per second. One long press becomes a whole series of taps. The laptop never sees a key that is *held*.
</div>
</div>

### What you want

This one works. Its code stays hidden, because you're going to write it.

<div class="sim pad-sim" data-pad="works" markdown="0"></div>

<div class="predict" markdown="1">
Look at the two strips. At which **two moments** does the code have to do something? And what does it do in between?

<div class="compare" markdown="1">
At the moment the button goes **down**: press the key. At the moment it comes **up**: let go of the key. In between, it does nothing.

So the code has to know whether it has already pressed the key. It has to *remember* something. You know a way to do that: a state.
</div>
</div>

## Read the diagram

![Diagram with two states. From wait, the arrow "button is pressed / activate keypress" goes to key is pressed. From there, the arrow "button is released / deactivate keypress" goes back to wait.](../../assignments/03-game-controller-discover/state_diagram_corrected.png)

- A **circle** is a state. The double circle is where you start.
- An **arrow** goes from one state to another. *Above* the line is the **cause**: what has to happen? *Below* the line is the **effect**: what does the board do?

<div class="quiz" markdown="1">
You're in the state *wait*, and the button is not pressed. What happens?

- The key is released <span class="say">That's on the other arrow. Does that arrow start at *wait*?</span>
- Nothing, you stay in *wait* <span class="say right">Only one arrow leaves *wait*, and its cause hasn't happened yet.</span>
- You go to *key is pressed* <span class="say">What is the cause on that arrow?</span>
</div>

## From arrow to code

Every arrow becomes code in the same way. Here is an example with a **doorbell**: in the state *quiet*, when the button is pressed, it prints "ding" and goes to the state *ringing*.

| In the diagram | In the code |
|:--|:--|
| The circle where the arrow starts | `if current_state == state_quiet:` |
| The cause | `if button.value:` |
| The effect | `print("ding")` |
| The circle the arrow points to | `current_state = state_ringing` |

Together:

```python
if current_state == state_quiet:
    if button.value:
        print("ding")
        current_state = state_ringing
```

<div class="predict" markdown="1">
**Say it first.** Describe the two arrows of *your* diagram in the same way: "In the state ..., when ..., then ..., and go to ..."

<div class="compare" markdown="1">
1. In the state *wait*, when the button is pressed, then press the key, and go to *key is pressed*.
2. In the state *key is pressed*, when the button is released, then let go of the key, and go to *wait*.

Two sentences, so two pieces of code.
</div>
</div>

## Now write it

Copy the template from [assignment 3](../../assignments/03-game-controller-discover/#coding-assignment) into `code.py`. Everything is there, except the main loop. Look up in the Variables part what the two states are called.

Is it your first time with an empty space to fill? Start with the first arrow only. Save, test, and then add the second one.

<details markdown="1">
<summary>Hint 1: the shape</summary>

Two states, so two parts. Inside each part is one question.

```python
if current_state == ...:
    if ...:
        ...
        current_state = ...

elif current_state == ...:
    if ...:
        ...
        current_state = ...
```
</details>

<details markdown="1">
<summary>Hint 2: how do you ask whether the button is released?</summary>

`button.value` asks whether it *is* pressed. Which small word turns that around? You used it in week 2.
</details>

<details markdown="1">
<summary>Hint 3: the first arrow</summary>

```python
if current_state == state_wait:
    if button.value:
        keyboard.press(key)
        current_state = state_button_is_pressed
```

Now write the second one yourself. It's almost the mirror image.
</details>

<details markdown="1">
<summary>One way to do it</summary>

Compare it with your own version line by line, before you change anything.

```python
while True:
    if current_state == state_wait:
        if button.value:
            keyboard.press(key)
            print("button is pressed")
            current_state = state_button_is_pressed

    elif current_state == state_button_is_pressed:
        if not button.value:
            keyboard.release_all()
            print("button is released")
            current_state = state_wait

    time.sleep(0.07)
```
</details>

{: .attention }
> Does the board keep typing? Unplug it, or use [safe mode](your-board-is-a-keyboard#the-emergency-stop).

## Test it

You can't see a space very well. For the first tests, change the key to `Keycode.A` and use an empty text document. Before each test, say what should happen. Then try it.

1. What should happen when you tap the button once?
2. And when you hold it for three seconds?
3. And when you let go?
4. And when you tap five times quickly?

<div class="predict" markdown="1">
When you hold the button, a whole row of letters may appear: `aaaaaaa`. But your code runs `press` only **once**. Where do the others come from?

<div class="compare" markdown="1">
From your laptop. It does the same with your own keyboard: if you hold a key, it repeats the letter. Try it.

You can check this in the serial monitor: `button is pressed` appears only once. Printing is a good way to find out which of the two is doing something, your board or your laptop.
</div>
</div>

Everything right? Change the key to the one your game needs, and play.

## Watch the diagram and the code together

This is the working controller again, now with its code and its diagram. The circle that lights up is where the controller is in the diagram, and the yellow code is where it is in the code. When it follows an arrow, the arrow lights up.

<div class="sim pad-sim" data-pad="diagram" markdown="0"></div>

- Hold the button. Which arrow lights up, and which lines of code ran just then?
- Keep holding. Which part of the code runs now, over and over? Does an arrow light up?
- Compare the code with yours. Do your lines belong to the same arrows?

## Before you go on

Point to an arrow in the diagram and let someone else point to the lines that belong to it. Then swap.

Keep a copy of this version. You'll need it in the next step.

[Next: add a button with AI](add-a-button-with-ai){: .btn .btn-blue }
