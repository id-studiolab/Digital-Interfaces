---
layout: default
title: "2. Messages with meaning"
parent: "Week 6: A body for your walkie-talkie"
grand_parent: "Weekly lessons"
nav_order: 2
lesson: true
---

# 2. Messages with meaning

Your walkie-talkie reacts the same way to everything that arrives. Your partner could send "ping", "help" or "pizza?": you would feel the same buzz. This page changes that, with five lines of code.

## A message is text

Look at this line in the template:

```python
message = "ping"
```

The quotes tell Python that `ping` is **text**, not a variable. Text in Python is called a **string**. When a message arrives, `handle_message` stores it in `last_received_value`, also as a string.

<div class="quiz" markdown="1">
What does Python answer to `"ping" == "Ping"`?

- `True`, it's the same word <span class="say">For you it is. For Python, a small and a capital letter are different characters.</span>
- `False` <span class="say right">Just like with topics in week 5: text has to match letter for letter.</span>
- An error <span class="say">You may compare two strings with `==`. The answer is `True` or `False`.</span>
</div>

<div class="quiz" markdown="1">
And `"ping" == "ping "`, with a space at the end?

- `True` <span class="say">A space is a character too. These two strings are not the same length.</span>
- `False` <span class="say right">That's why a message can seem right on the dashboard and still not match. A space is hard to see.</span>
</div>

You can try this yourself in the REPL. Type `"ping" == "Ping"` and press Enter.

## React to what arrives

In week 5, the *receive* state did the same thing for every message. Now it asks what arrived:

```python
    elif current_state == state_receive:
        if last_received_value == "ping":
            actuator.value = True
            time.sleep(0.2)
            actuator.value = False
        else:
            print("unknown message:", last_received_value)
            actuator.value = True
            time.sleep(1)
            actuator.value = False
        current_state = state_idle
```

<div class="predict" markdown="1">
**Predict.** Your partner sends `"Ping"`, with a capital P. What do you feel, and what appears in the serial monitor?

<div class="compare" markdown="1">
A long buzz of 1 second, and `unknown message: Ping` in the serial monitor. `"Ping"` is not `"ping"`, so the `else` part runs.

The `else` is a safety net: whatever arrives, your walkie-talkie does *something* and goes back to *idle*.
</div>
</div>

## Try it with your partner

1. Both of you change the *receive* state as above, or in your own way.
2. Send a ping. You should feel a short buzz.
3. Your partner changes `message = "ping"` to another word, for example `message = "hello"`, and sends it.
4. What do you feel? What does the serial monitor show?

<div class="predict" markdown="1">
Why does the line `current_state = state_idle` stand **outside** the `if` and the `else`, at the bottom?

<div class="compare" markdown="1">
Because it has to happen in both cases. Look at the indentation: it lines up with `if` and `else`, so it runs after either of them. If you put it only inside the `if`, an unknown message would leave your walkie-talkie stuck in *receive*.
</div>
</div>

## Make it yours

Choose one, or think of your own:

- Two speak buttons, each sending a different word
- A third kind of message, with an `elif`, and a pattern of buzzes for it
- The LED shows a colour for each kind of message

Agree on the words with your partner first, letter for letter, and write them down. They're like topics: if one letter differs, the message ends up in the `else`.

## AI

You decide whether to use AI, and you keep your AI log at the top of `code.py`, as in weeks 4 and 5. Before you paste code, take out your names and never paste `settings.toml`.

## Before you go on

Explain to someone next to you:

- What is a string, and how do you compare two of them?
- Why is `"Ping"` not the same as `"ping"`?
- What does the `else` do in your *receive* state?

[Extra: dots and dashes](dots-and-dashes){: .btn .btn-blue }
[Back to the week overview](./){: .btn }
[Go to week 7](../week-7/){: .btn .btn-blue }
