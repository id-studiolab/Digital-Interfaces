---
layout: default
title: "Week 4: Beyond buttons"
parent: "Weekly lessons"
has_children: true
nav_order: 4
---

# Week 4: Beyond buttons

This week your controller gets a body. Often a button isn't the input that suits it best. Players could also lean, wave, squeeze or blow. Sensors for that don't tell you `True` or `False`, but give you a **number**.

By the end of this week you can **measure a sensor**, and turn its number into a button that works with the code you wrote in week 3.

| Step | What you do | You need |
|:--|:--|:--|
| [1. Measure your sensor](measure-your-sensor) | Find out what numbers a sensor gives | Your board and the distance sensor |
| [2. From number to button](from-number-to-button) | Use a sensor as a button, without flickering | Your controller from week 3 |
| [3. Your controller](your-controller) | Choose the sensor that suits your design, and keep an AI log | The sensor of your choice |

{: .note }
> **Not finished with week 3?** Then do [step 2](../week-3/from-diagram-to-code) and [step 3](../week-3/add-a-button-with-ai) of week 3 first. This week builds on a controller that works. A good controller with a button is better than a sensor that half works.

## Can you still do this?

<details markdown="1">
<summary>Why does a controller need two states?</summary>

Because the key must go down **once** when the button is pressed, and up **once** when it's released. The state remembers whether the key is already down. See [from diagram to code](../week-3/from-diagram-to-code).
</details>

<details markdown="1">
<summary>What does <code>if tilt > 5:</code> ask?</summary>

"Is `tilt` greater than 5?" The answer is `True` or `False`, just like `button.value`.
</details>

[Start measuring](measure-your-sensor){: .btn .btn-blue }
