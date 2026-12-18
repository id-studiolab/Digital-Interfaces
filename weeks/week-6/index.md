---
layout: default
title: "Week 6: A body for your walkie-talkie"
parent: "Weekly lessons"
has_children: true
nav_order: 6
---

# Week 6: A body for your walkie-talkie

This week your walkie-talkie gets a housing. Most of your time goes to design: who uses it, where, and how it feels in the hand. The code changes less, but it does change. Moving parts into a housing breaks things, and a walkie-talkie that only knows "ping" has little to say.

By the end of this week you can **keep your walkie-talkie working while you build it in**, and **make it react to what a message says**.

| Step | What you do | You need |
|:--|:--|:--|
| [1. Into the housing](into-the-housing) | Change connectors safely, and find out whether a fault is in the wires or the code | Your walkie-talkie from week 5 |
| [2. Messages with meaning](messages-with-meaning) | React differently to "ping" and to anything else | Your walkie-talkie and your partner |
| [3. Dots and dashes](dots-and-dashes) (extra) | Send a short or a long press, like Morse code | A working step 2 |

{: .note }
> Step 3 is an **extra**, just like the extra challenge in [assignment 5](../../assignments/05-walkie-talkie-discover/#extra-challenge-interpret-received-messages). Do steps 1 and 2 first. A walkie-talkie that works in a good housing is worth more than dots and dashes that half work.

## Can you still do this?

<details markdown="1">
<summary>A message doesn't arrive. Where do you look first?</summary>

On the Shiftr dashboard. If the message is there, the problem is on the receiving side. If it isn't, it's on the sending side. See [test with a partner](../week-5/test-with-a-partner#when-it-doesnt-work-halve-the-problem).
</details>

<details markdown="1">
<summary>How do you measure how long something takes?</summary>

Store `time.monotonic()` in a variable when it starts, and subtract it from `time.monotonic()` later. You did this for the reaction time in [week 2](../week-2/inside-the-functions).
</details>

[Start with the housing](into-the-housing){: .btn .btn-blue }
