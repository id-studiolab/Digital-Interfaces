---
layout: default
title: "3. Add a button with AI"
parent: "Week 3: Game controller"
grand_parent: "Weekly lessons"
nav_order: 3
lesson: true
---

# 3. Add a button with AI

In week 1, AI explained a line. In week 2, it criticised your code. Now it may **write** something: the code for a second button.

That's quick. But from then on, part of your program was written by someone who has never seen your board or your game. You're the one who has to judge it.

**Ready?** You can start if your controller with one button works, you wrote or understand every line, and you have a copy of it.

## 1. Say what you want

<div class="predict" markdown="1">
Describe your second button in **one sentence**. What does the player do, and what happens?

<div class="compare" markdown="1">
A clear sentence sounds like this: *"While the second button is held down, the left arrow key is held down. When the button is released, the left arrow key goes up."*

Does your sentence say what happens when the player **lets go**? AI can only build what you describe.
</div>
</div>

## 2. Ask for one small piece

Connect the second button, for example to D8/D9. Then ask:

```
I'm learning to program with CircuitPython. This code works.
It's a game controller with one button:

[paste your whole program]

Add a second button on board.D8 that does this:
[your sentence]

Keep my code and my style with states. Change as little as possible.
Show me which lines are new or different.
```

Don't put it on your board yet.

<details markdown="1">
<summary>No AI, or would you rather do it yourself?</summary>

That's fine, and you'll learn at least as much. These are the questions you have to answer:

- Which lines in the Variables part belong to the first button? You need all of them again, with different names.
- Can both buttons share one `current_state`? Think of someone who holds the first button and then presses the second.

Then go on with step 3 and check your own code in the same way.
</details>

## 3. Read before you run

Go through the new lines as if a fellow student had written them.

<div class="predict" markdown="1">
Write down in your own words what the new lines do. Put a question mark at every line that isn't clear.

<div class="compare" markdown="1">
Now check these points:

- **Your pins:** does it say `board.D8`? Names like `board.GP8` belong to a different version of the board.
- **Your code:** is your own part still the same? AI sometimes rewrites everything. Then you have to check everything. Ask again, for less.
- **Your level:** does it use things you don't know, such as classes or lists? Ask for a version with only `if`, `elif` and variables.
- **Your question marks:** ask about one line at a time, until you can explain it.
</div>
</div>

<div class="predict" markdown="1">
Look for the variable that remembers the state. Is there **one** for both buttons, or does each button have its own? Why does that matter?

<div class="compare" markdown="1">
Each button can be up or down, whatever the other one does. With two buttons there are four combinations. The simplest solution is for each button to have its own variable, such as `current_state` and `current_state_2`.

With one shared variable and only two states, the program forgets about one button while it's busy with the other.
</div>
</div>

## 4. Predict, then try to break it

First answer these questions from the code, without trying anything:

1. What do you expect when you press only button 1?
2. And only button 2?
3. What do you expect when you hold 1, then tap 2?
4. What do you expect when you hold both, then let go of **one**?

Then put the code on your board, and test in an empty text document with two different letters. Did each test do what you expected?

The last test is the most important one. In a game you often hold two buttons: walk *and* jump.

<div class="predict" markdown="1">
You hold both and let go of one. What happens to the other key? And which line causes that?

<div class="compare" markdown="1">
Does the code use `keyboard.release_all()`? Then **both** keys go up, even though you're still holding one button. With one button that was no problem. With two it is.

`keyboard.release(key)` lets go of only that one key.

Maybe AI already changed this, maybe it didn't. Your test tells you, not the AI. And notice this: the problem may be in the line **you** wrote earlier. Code that was right can become wrong when something is added.
</div>
</div>

<details markdown="1">
<summary>One way to do it</summary>

In the Variables part:

```python
button_2 = digitalio.DigitalInOut(board.D8)
button_2.direction = digitalio.Direction.INPUT
key_2 = Keycode.LEFT_ARROW
current_state_2 = state_wait
```

In the main loop, the part for button 1 stays the same, except that `release_all()` becomes `release(key)`. Below it, and above `time.sleep(0.07)`:

```python
if current_state_2 == state_wait:
    if button_2.value:
        keyboard.press(key_2)
        current_state_2 = state_button_is_pressed

elif current_state_2 == state_button_is_pressed:
    if not button_2.value:
        keyboard.release(key_2)
        current_state_2 = state_wait
```

It starts with `if`, not `elif`. Why?

Because this is a **new list of questions**. With `elif`, it would belong to button 1's list. Button 1 is always in one of its two states, so there is always a match there, and Python would never get to button 2.
</details>

## 5. Keep what you can explain

- Can you explain a line? Keep it.
- Can't you explain it, even after asking? Take it out and see what stops working.
- Does everything still work without it? Then you didn't need it.

Put a comment above the part that AI helped with. Being open about it is part of good work:

```python
# second button: written with AI, checked and changed by me
```

<div class="predict" markdown="1">
**Look back.** What did AI do faster than you could? And what did *you* have to do, because AI couldn't?

<div class="compare" markdown="1">
Many people notice something like this: typing the code went quickly. But only you could say what the button should do, feel how it plays, and discover what goes wrong when someone holds two buttons.
</div>
</div>

## Does it suit your game?

Play your game for five minutes with your controller, and without your keyboard.

- Does it react quickly enough?
- Do you ever press the wrong button? What could you change, without any code?
- Is it still fun after five minutes?

Take your answers with you to next week, when you build the controller itself.

**Want more?** In [assignment 3](../../assignments/03-game-controller-discover/#extra-challenge-1-control-your-mouse) you'll find two extra challenges: controlling the mouse, and using movement as input.

## What can you do now?

Try to do this without looking back:

- Draw a diagram with two states, and write the code that belongs to it
- Explain why a key press needs a state
- Say which piece of your program AI helped with, and explain every line of it
- Name one test that a program can fail even though it seems to work

[Back to the week overview](./){: .btn }
[Go to week 4](../week-4/){: .btn .btn-blue }
