---
layout: default
title: "Week 8: Bring your creature to life"
parent: "Weekly lessons"
has_children: true
nav_order: 8
---

# Week 8: Bring your creature to life

Last week you designed your creature on paper. This week you build it: its states, its movements, and the sensor that makes it change. It's the last week, so it's also the week where everything from the course comes together: states from week 3, thresholds from week 4, building in parts from week 5, timers and sequences from week 7.

By the end of this week you can **turn your diagram into a working creature**, **give it a second movement**, and **explain every line of your code**.

| Step | What you do | You need |
|:--|:--|:--|
| [1. From diagram to creature](from-diagram-to-creature) | Build the states and their movements, one part at a time | Your diagram and sequences from week 7, your board and sensor |
| [2. A second movement](a-second-movement) | Add a motor that moves along with the light | A servo or another actuator |
| [3. Test and finish](test-and-finish) | Test every arrow, tidy your code, and look back | Your creature, and someone from another team |

{: .note }
> Haven't finished the design from [week 7](../week-7/your-creatures-diagram)? Do that first. It takes half an hour, and it saves you hours of code that does the wrong thing.

## Can you still do this?

<details markdown="1">
<summary>How do you turn a circle and an arrow into code?</summary>

Every circle becomes `if current_state == ...:`. Every arrow becomes a question inside it, with the action and the new value of `current_state` below. See [from diagram to code](../week-3/from-diagram-to-code#from-arrow-to-code) in week 3.
</details>

<details markdown="1">
<summary>Why does a sensor need two thresholds?</summary>

Because its number jumps up and down a little. With one threshold, a hand that stops at the line switches on and off. See [from number to button](../week-4/from-number-to-button#two-thresholds) in week 4.
</details>

<details markdown="1">
<summary>What does <code>vs.sequence()</code> give back?</summary>

Three values: `position` (the value for now), `running` (still going?) and `changed` (different from the last pass?). See [write a movement](../week-7/write-a-movement#one-function-three-answers) in week 7.
</details>

[Start building](from-diagram-to-creature){: .btn .btn-blue }
