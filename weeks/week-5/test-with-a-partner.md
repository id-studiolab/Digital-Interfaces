---
layout: default
title: "3. Test with a partner"
parent: "Week 5: Walkie-talkie"
grand_parent: "Weekly lessons"
nav_order: 3
lesson: true
---

# 3. Test with a partner

Two walkie-talkies, two programs, a broker and WiFi in between. When something doesn't work, the fault can be in a lot of places. This page is about finding it quickly.

## Agree on the topics

Check your topics together, letter for letter:

- What are your speak topic and your listen topic?
- What are your partner's speak topic and listen topic?

Your speak topic must be exactly your partner's listen topic, including capital letters.

## Test plan

Before each test, say what should happen. Then try it. Do every test in both directions.

1. What should happen when A sends a ping and B's channel is closed?
2. And when B sends a ping and A's channel is closed?
3. What should happen when A sends while B's channel is open?
4. A opens the channel, presses transmit, then releases the **channel** button first. What should happen?
5. What should happen when A sends three pings quickly?

<div class="predict" markdown="1">
The third test: B's channel is open when A's ping arrives. What happens on B's side, and is that what the assignment asks?

<div class="compare" markdown="1">
Nothing happens on B's side. B is in *open*, and only *idle* looks at the flag. One pass later the flag is lowered, and the message has gone by.

That is what the assignment asks: a walkie-talkie can't receive while its channel is open. But is it what *you* want for your design? Now you know where you would change it.
</div>
</div>

## When it doesn't work: halve the problem

A ping is sent but never arrives. Instead of checking everything, check the **middle** first.

<div class="quiz" markdown="1">
Where is the middle of the route from your board to your partner's?

- Your own code <span class="say">That's the start of the route. If you start there, you may check a lot of code that's fine.</span>
- The broker: open the Shiftr dashboard and look for the message <span class="say right">If the message appears there, the problem is on your partner's side. If it doesn't, it's on yours. One look rules out half the route.</span>
- Your partner's actuator <span class="say">That's the end of the route. Check it last.</span>
</div>

**Not on the dashboard?** Then look at the sending side:

- Does the serial monitor say `Connected to the mqtt broker.`?
- Does your code get to the line with `publish`? Put a `print` just above it.
- Is your board on the WiFi at all? Look for an error at the start in the serial monitor.

**On the dashboard, but not received?** Then look at the receiving side:

- Is the topic on the dashboard **exactly** the same as your partner's listen topic?
- Is your partner's walkie-talkie in *idle* when the message arrives?
- Does the actuator work? Test it on its own, without the network.

<div class="predict" markdown="1">
Why is "check the middle first" quicker than starting at the beginning?

<div class="compare" markdown="1">
Each check halves the places where the fault can be. With eight possible places, you need at most three checks: 8, 4, 2, 1. If you go from beginning to end, you may need all eight.

You can use this for any problem with several parts, not only networks.
</div>
</div>

## AI: what you never paste

You decide whether you use AI, and you keep your AI log at the top of `code.py`, just as in week 4.

This week there's one more rule. Your project now holds things that aren't only about code:

- **`settings.toml`** contains your personal WiFi code. **Never** paste it into an AI tool, or anywhere else.
- **Your topics** contain your name and your partner's name. Before you paste your code, replace them, for example with `Studio05-A-WalkieTalkie`.

<div class="quiz" markdown="1">
Your walkie-talkie doesn't connect. You want to ask AI for help. What do you give it?

- The whole CIRCUITPY drive, so it has everything <span class="say">That includes `settings.toml`, with your WiFi code.</span>
- The error from the serial monitor, and the lines of code around it, without names <span class="say right">That's usually all AI needs. And you can check its answer against the error yourself.</span>
- Your `settings.toml`, because the problem is probably in there <span class="say">It may be. But then compare it yourself with the example in the assignment, without the AI seeing your code.</span>
</div>

## What can you do now?

Try to do this without looking back:

- Explain what a broker, a topic and publish/subscribe are
- Explain why your board can miss a message, and when
- Say which part of the walkie-talkie you built first, and why in that order
- Find out on which side a message gets lost, with one look

**Next week** your walkie-talkie gets a body. Think about who would use it, and where.

[Back to the week overview](./){: .btn }
[Go to week 6](../week-6/){: .btn .btn-blue }
