---
layout: default
title: "3. Dots and dashes (extra)"
parent: "Week 6: A body for your walkie-talkie"
grand_parent: "Weekly lessons"
nav_order: 3
lesson: true
---

# 3. Dots and dashes (extra)

{: .note }
> This step is an extra. Only start it when your walkie-talkie works in its housing and reacts to different messages.

Instead of a word, you send a short or a long press: a **dot** or a **dash**, like in [Morse code](https://en.wikipedia.org/wiki/Morse_code). Your partner feels a short or a long buzz. With a few of them, you can make your own code: one dot for "yes", two dashes for "come here".

## Try it first

Hold the button short and long. You decide how long a press has to be to count as a dash.

<div class="sim press-sim" markdown="0"></div>

<div class="predict" markdown="1">
Tap the button as quickly as you can, a few times. What happens? And why is `time_down` always a multiple of about 0.22 seconds?

<div class="compare" markdown="1">
The board doesn't watch the button all the time. It looks once per pass through the main loop, and one pass takes about 0.22 seconds: up to 0.12 s for `mqtt_client.loop(...)` and 0.1 s for `time.sleep(0.1)`.

So the board can only measure in steps of one pass. And a tap that's shorter than one pass may fall between two looks: the board never sees it.

That's why `dash_time` shouldn't be too small. With 0.2 s, a dot and a dash are almost impossible to tell apart.
</div>
</div>

## Read the diagram

![Diagram with the states idle, open, message, transmit and show](../../assignments/05-walkie-talkie-discover/walkie_talkie_extra_challenge_state_diagram.png)

Compared with week 5, there are two new states, *message* and *show*, and *receive* is gone. Follow the route of one press:

1. In *open*, the transmit button is pressed. The action is **mark time**, and the walkie-talkie goes to *message*.
2. In *message*, the button is released. The action is **calculate time down**, and it goes to *transmit*.
3. In *transmit*, it compares the time with `dash_time`, publishes a dot or a dash, and goes back to *open*.

<div class="predict" markdown="1">
Look at the arrows out of *show*. There's one for "message is dot" and one for "message is dash". What happens if your partner still sends `"ping"`?

<div class="compare" markdown="1">
Neither arrow fits, so the walkie-talkie stays in *show*. In the meantime, the channel button does nothing: you can't send anymore. It only gets back to *idle* when a dot or a dash arrives, because `handle_message` keeps running and replaces `last_received_value`.

The diagram forgets something, and the `else` from step 2 repairs it. In your code, give *show* an `else` that also goes back to *idle*.
</div>
</div>

## Write it

You need two new things at the top of your code, below the other states and variables:

```python
state_message = 4
state_show = 1          # the diagram's "show" takes the place of "receive"

dash_time = 0.5         # seconds
press_mark = 0
time_down = 0
```

<details markdown="1">
<summary>Hint 1: mark time</summary>

The same pattern as `timer_mark` in [week 2](../week-2/inside-the-functions):

```python
press_mark = time.monotonic()
```

And when the button is released:

```python
time_down = time.monotonic() - press_mark
```
</details>

<details markdown="1">
<summary>Hint 2: the transmit state</summary>

*transmit* doesn't wait for anything. It makes a choice, publishes and moves on:

```python
    elif current_state == state_transmit:
        if time_down < dash_time:
            mqtt_client.publish(mqtt_speak_topic, "dot")
        else:
            mqtt_client.publish(mqtt_speak_topic, "dash")
        current_state = state_channel_open
```
</details>

<details markdown="1">
<summary>One way to do it</summary>

Only open this when you have a version of your own.

```python
    if current_state == state_idle:
        if open_channel_button.value:
            set_led_color(led_green)
            current_state = state_channel_open
        elif device_has_received_new_value:
            current_state = state_show

    elif current_state == state_show:
        if last_received_value == "dot":
            actuator.value = True
            time.sleep(0.2)
            actuator.value = False
        elif last_received_value == "dash":
            actuator.value = True
            time.sleep(0.6)
            actuator.value = False
        else:
            print("unknown message:", last_received_value)
        current_state = state_idle

    elif current_state == state_channel_open:
        if not open_channel_button.value:
            set_led_color(led_off)
            current_state = state_idle
        elif speak_button.value:
            press_mark = time.monotonic()
            set_led_color(led_blue)
            current_state = state_message

    elif current_state == state_message:
        if not open_channel_button.value:
            set_led_color(led_off)
            current_state = state_idle
        elif not speak_button.value:
            time_down = time.monotonic() - press_mark
            current_state = state_transmit

    elif current_state == state_transmit:
        if time_down < dash_time:
            mqtt_client.publish(mqtt_speak_topic, "dot")
        else:
            mqtt_client.publish(mqtt_speak_topic, "dash")
        set_led_color(led_green)
        current_state = state_channel_open
```
</details>

## Test it

| Test | Expected | OK? |
|:--|:--|:--|
| A short press | Your partner feels a short buzz | |
| A long press | Your partner feels a long buzz | |
| Your partner sends `"ping"` | Your walkie-talkie prints `unknown message: ping`, and still receives after that | |
| A press of exactly about `dash_time` | Sometimes a dot, sometimes a dash. Why? | |

## What can you do now?

Try to do this without looking back:

- Explain why the board measures time in steps
- Explain what goes wrong in the diagram when an unknown message arrives
- Measure how long a button is held, with `time.monotonic()`

[Back to the week overview](./){: .btn }
[Go to week 7](../week-7/){: .btn .btn-blue }
