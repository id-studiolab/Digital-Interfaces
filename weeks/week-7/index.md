---
layout: default
title: "Week 7: A creature that feels alive"
parent: "Weekly lessons"
has_children: true
nav_order: 7
---

# Week 7: A creature that feels alive

In weeks 7 and 8 you make an **animistic creature**: an object that seems to be alive. It sleeps, wakes up, gets shy or curious, and you can see and feel that in how it moves and glows.

Something feels alive when it does two things at once: it keeps moving, *and* it notices you. This week you learn how your code can do both, and you design your creature on paper. Next week you build it.

By the end of this week you can **explain the difference between blocking and non-blocking code**, **write a movement as a sequence**, and **draw the diagram of your creature**.

| Step | What you do | You need |
|:--|:--|:--|
| [1. Waiting without stopping](waiting-without-stopping) | Find out why `time.sleep` makes a creature feel dead | This page |
| [2. Write a movement](write-a-movement) | Make a light breathe, flash or tremble with the VarSpeed library | Your board and the Chainable LED |
| [3. Your creature's diagram](your-creatures-diagram) | Design its states, its movements and what makes it change | Paper, and the sensor you want to use |

{: .note }
> Weeks 7 and 8 share [assignment 7+8](../../assignments/07+08-animistic-design/). This week you **understand and design**. Next week you **build**. Bring your diagram and two sequences to next week's studio.

## Can you still do this?

<details markdown="1">
<summary>How does the timer from the reaction game work?</summary>

It remembers when it started, and keeps checking: *now, minus when I started, is that more than the duration?* See [inside the functions](../week-2/inside-the-functions#the-timer-is-a-sum) in week 2.
</details>

<details markdown="1">
<summary>How often does the board look at a button?</summary>

Once per pass through the main loop. If the loop waits, the board doesn't look. You saw this with dots and dashes in [week 6](../week-6/dots-and-dashes).
</details>

[Start with waiting](waiting-without-stopping){: .btn .btn-blue }
