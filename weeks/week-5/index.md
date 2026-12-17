---
layout: default
title: "Week 5: Walkie-talkie"
parent: "Weekly lessons"
has_children: true
nav_order: 5
---

# Week 5: Walkie-talkie

Until now, your board only talked to your laptop. This week it sends messages to **someone else's** board, over the internet. You build a walkie-talkie: open the channel, send a message, and feel or hear it when your partner sends one.

By the end of this week you can **explain how a message gets from one board to another**, write a program from a **larger diagram** in small steps, and **find a fault** when two devices are involved.

| Step | What you do | You need |
|:--|:--|:--|
| [1. How messages travel](how-messages-travel) | Find out what a broker and a topic are | This page |
| [2. Write it in parts](write-it-in-parts) | Build the walkie-talkie one arrow at a time | Your board, two buttons, the LED and a vibration motor or buzzer |
| [3. Test with a partner](test-with-a-partner) | Make two walkie-talkies work together | Your partner and their walkie-talkie |

{: .note }
> Your board has to be connected to the internet first. Follow the steps at the top of [assignment 5](../../assignments/05-walkie-talkie-discover/) before Wednesday.

## Can you still do this?

<details markdown="1">
<summary>How do you turn a diagram into code?</summary>

Every circle becomes `if current_state == ...:`. Every arrow becomes a question inside it, the action below the line, and a new value for `current_state`. See [from diagram to code](../week-3/from-diagram-to-code#from-arrow-to-code).
</details>

<details markdown="1">
<summary>What is an AI log?</summary>

A comment at the top of your `code.py`: what you asked AI, what you checked, and what you kept. See [your controller](../week-4/your-controller#this-week-you-decide-about-ai).
</details>

[Start with the messages](how-messages-travel){: .btn .btn-blue }
