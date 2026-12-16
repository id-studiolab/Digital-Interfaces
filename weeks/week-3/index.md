---
layout: default
title: "Week 3: Game controller"
parent: "Weekly lessons"
has_children: true
nav_order: 3
---

# Week 3: Game controller

So far you read code and repaired a piece of it. This week you write your **first complete main loop**, starting from a diagram. It turns your board into a controller for a game on your laptop.

| Step | What you do | You need |
|:--|:--|:--|
| [1. Your board is a keyboard](your-board-is-a-keyboard) | Let your board press a key, and learn how to stop it | Your board |
| [2. From diagram to code](from-diagram-to-code) | Write the main loop yourself | Your board and one button |
| [3. Add a button with AI](add-a-button-with-ai) | Let AI write a small piece, and check it | Your working controller and a second button |

Step 3 only makes sense when your own controller works. Not there yet on Wednesday? Then spend your time on step 2. That's where you learn the most.

## Can you still do this?

Answer without looking back.

<details markdown="1">
<summary>What does <code>if not button.value:</code> ask?</summary>

"Is the button **not** pressed right now?" See [inside the functions](../week-2/inside-the-functions).
</details>

<details markdown="1">
<summary>What's the difference between <code>=</code> and <code>==</code>?</summary>

`=` means "becomes" and changes something. `==` asks "is it equal to?" and changes nothing. See [four ideas](../week-1/four-ideas).
</details>

<details markdown="1">
<summary>How does a program go from one state to another?</summary>

It gives `current_state` a new value. The next time around the loop, another part is active. See [four ideas](../week-1/four-ideas).
</details>

[Start with the keyboard](your-board-is-a-keyboard){: .btn .btn-blue }
