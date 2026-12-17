---
layout: default
title: "2. Write it in parts"
parent: "Week 5: Walkie-talkie"
grand_parent: "Weekly lessons"
nav_order: 2
lesson: true
---

# 2. Write it in parts

The diagram of this week has four states and six arrows. That's too much to write in one go and test only at the end. If it doesn't work, you won't know which of the six arrows is wrong.

So you build it **in three parts**, and test each part before you add the next.

## Which part is yours?

Copy the template from [assignment 5](../../assignments/05-walkie-talkie-discover/#code-template) into `code.py`. It's long, but most of it is plumbing.

| Part of the template | What it does | Do you change it? |
|:--|:--|:--|
| Imports, states, buttons, LED, actuator | The same as in earlier weeks | Only if you use other connectors |
| `handle_message` | Raises the flag when a message arrives | No |
| `Create_MQTT(...)` | Connects to WiFi and the broker. Takes a few seconds | No |
| `mqtt_speak_topic` and `mqtt_listen_topic` | Your topics | **Yes**, together with your partner |
| The top of the main loop, with `try` | Fetches new messages, and reconnects if the connection drops | No |
| Between the two comment blocks | **Your part** | Yes |
| The last two lines | Lower the flag, and wait a moment | No |

<div class="quiz" markdown="1">
You start the board and nothing happens for a few seconds. Then `Connected to the mqtt broker.` appears. Is something wrong?

- Yes, the code is too slow <span class="say">Which line connects to WiFi and the broker? That takes time, and it only happens once.</span>
- No, connecting takes a moment <span class="say right">The board first joins the WiFi, then the broker. After that, your main loop starts.</span>
</div>

## Look at the diagram

![Diagram of the walkie-talkie with four states: idle, open, transmit and receive](../../assignments/05-walkie-talkie-discover/walkie_talkie_state_diagram.png)

<div class="predict" markdown="1">
Which arrows leave **idle**? And from which states can you get back to **idle**?

<div class="compare" markdown="1">
From *idle*: to *open* when the channel button is pressed, and to *receive* when a new message arrives.

Back to *idle*: from *open* and from *transmit* when the channel button is released, and from *receive* after the ping is shown.
</div>
</div>

## Part 1: open and close the channel

Only *idle* and *open*, and the two arrows between them. Show the change with the LED, for example green while the channel is open.

<details markdown="1">
<summary>Hint: the shape</summary>

You know this shape from week 3:

```python
if current_state == state_idle:
    if ...:
        set_led_color(...)
        current_state = ...

elif current_state == state_channel_open:
    if ...:
        set_led_color(...)
        current_state = ...
```
</details>

**Test part 1:** press and hold the channel button. Does the LED change? Release it. Does it change back? Then go on.

## Part 2: send

Add *transmit*, and the arrows to and from it. When the transmit button is **released**, publish the message.

<div class="predict" markdown="1">
Why publish when the button is **released**, and not when it's pressed?

<div class="compare" markdown="1">
Either can work, but the diagram says released. One reason: the player can change their mind. In *transmit*, they can still release the channel button, and then nothing is sent.

That's the kind of design decision a diagram records, before anyone writes code.
</div>
</div>

<details markdown="1">
<summary>Hint: publishing</summary>

The template shows the line in a comment:

```python
mqtt_client.publish(mqtt_speak_topic, message)
```

Which arrow does it belong to?
</details>

**Test part 2:** you don't need your partner yet. Open the [Shiftr dashboard](https://ide-education.cloud.shiftr.io/), and look for your speak topic. Does a message appear every time you release the transmit button?

## Part 3: receive

Add *receive*. From *idle*, go there when the flag is up. In *receive*, show the ping with your actuator, and go back to *idle*.

<details markdown="1">
<summary>Hint 1: the question in idle</summary>

`device_has_received_new_value` is `True` or `False`, just like `button.value`. You can ask it with `if` in the same way.

*idle* now has two arrows, so it gets an `if` and an `elif`.
</details>

<details markdown="1">
<summary>Hint 2: showing the ping</summary>

For a vibration motor:

```python
actuator.value = True
time.sleep(0.5)
actuator.value = False
```

A buzzer only clicks this way. For a real tone, follow the link to the buzzer's page in the template.
</details>

**Test part 3:** you need a message. Ask your partner to send one, or send one to yourself: for a moment, make your listen topic the same as your speak topic.

## One way to do it

Only open this when you have a version of your own. Compare it line by line.

<details markdown="1">
<summary>One way to do it</summary>

Between the two comment blocks:

```python
    if current_state == state_idle:
        if open_channel_button.value:
            set_led_color(led_green)
            current_state = state_channel_open
        elif device_has_received_new_value:
            current_state = state_receive

    elif current_state == state_receive:
        print("received:", last_received_value)
        actuator.value = True
        time.sleep(0.5)
        actuator.value = False
        current_state = state_idle

    elif current_state == state_channel_open:
        if not open_channel_button.value:
            set_led_color(led_off)
            current_state = state_idle
        elif speak_button.value:
            set_led_color(led_blue)
            current_state = state_transmit

    elif current_state == state_transmit:
        if not open_channel_button.value:
            set_led_color(led_off)
            current_state = state_idle
        elif not speak_button.value:
            mqtt_client.publish(mqtt_speak_topic, message)
            set_led_color(led_green)
            current_state = state_channel_open
```
</details>

<div class="predict" markdown="1">
Look at *receive* in the example. Which part of the diagram has no arrow with a question?

<div class="compare" markdown="1">
The arrow from *receive* back to *idle* has no cause above the line, only an action: "show ping". So *receive* does its action straight away and moves on, without waiting for anything. You saw the same in the winner states of the reaction game in week 1.
</div>
</div>

[Next: test with a partner](test-with-a-partner){: .btn .btn-blue }
