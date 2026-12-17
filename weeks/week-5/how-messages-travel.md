---
layout: default
title: "1. How messages travel"
parent: "Week 5: Walkie-talkie"
grand_parent: "Weekly lessons"
nav_order: 1
lesson: true
---

# 1. How messages travel

Your board doesn't send its message straight to your partner. It doesn't even know where your partner's board is.

<div class="predict" markdown="1">
**Think first.** How do you think a message gets from your board to your partner's? Write down the route as you imagine it.

<div class="compare" markdown="1">
Both boards are connected to one server on the internet, the **broker**. Your board gives the message to the broker, and the broker passes it on to everyone who asked for it.

It works like a notice board. You don't hand a note to a person. You pin it under a heading, and whoever reads that heading sees it.
</div>
</div>

## Topics, publish and subscribe

- A **topic** is the heading on the notice board, such as `Studio05-Sam-WalkieTalkie`.
- **Publish** is pinning a message under a topic.
- **Subscribe** is telling the broker: "show me everything under this topic".

In the code it looks like this:

```python
mqtt_client.subscribe(mqtt_listen_topic)
mqtt_client.publish(mqtt_speak_topic, message)
```

<div class="quiz" markdown="1">
Sam publishes on `Studio05-Sam-WalkieTalkie`. Who receives it?

- Alex, because Alex is Sam's partner <span class="say">The broker doesn't know who is whose partner. It only knows topics.</span>
- Everyone who subscribed to `Studio05-Sam-WalkieTalkie` <span class="say right">That can be one board, or ten, or none. The broker passes the message on to all of them.</span>
- Everyone in the studio <span class="say">Only boards that subscribed to exactly this topic get it.</span>
</div>

## Try it: two walkie-talkies

Sam and Alex want to send each other a ping. Something is wrong. Send a ping from each side, and repair it **by changing the text in the fields**.

<div class="sim network-sim" markdown="0"></div>

<div class="predict" markdown="1">
What was wrong, and why didn't anyone get an error message?

<div class="compare" markdown="1">
Alex listened to `Studio05-sam-WalkieTalkie` with a small **s**. For a computer, `sam` and `Sam` are different words, so that's a different topic.

The broker doesn't know that someone made a typo. As far as it can tell, Sam is publishing on a topic that nobody reads. That's allowed, so there's no error. The message is simply gone.

The rule for partners: **your speak topic is your partner's listen topic**, and the other way round, letter for letter.
</div>
</div>

## Who can read your messages?

The broker of this course is shared by everyone, and the [Shiftr dashboard](https://ide-education.cloud.shiftr.io/) shows every topic and every message that passes through it. Anyone with the link can watch.

<div class="quiz" markdown="1">
What does that mean for what you send?

- Only your partner sees it, because only your partner subscribes <span class="say">Only your partner's board *reacts* to it. But the broker shows every message, including yours.</span>
- Others can read it, so send nothing you want to keep private <span class="say right">That goes for most things you send over a network, not only in this course. Here, "ping" is all you need.</span>
- Nobody can read it, because it's sent over the internet <span class="say">The internet doesn't make a message secret. On this broker, anyone with the link can see it.</span>
</div>

The dashboard is also your best tool when something doesn't work. You'll use it in step 3.

## A message lasts one moment

When a message arrives, you don't run any code for it yourself. The library runs this function for you:

```python
def handle_message(client, topic, msg):
    global last_received_value
    global device_has_received_new_value
    last_received_value = msg
    device_has_received_new_value = True
```

It stores the message, and raises a **flag**: `device_has_received_new_value = True`. And at the very bottom of the main loop, there's this line:

```python
    device_has_received_new_value = False
```

<div class="predict" markdown="1">
**Predict.** A message arrives. For how long is the flag `True`?

<div class="compare" markdown="1">
For exactly **one pass** through the loop. The library raises the flag at the top of the pass, and the last line of the pass lowers it again.

So your code has to look at the flag during that pass. If it doesn't, for example because it's busy with something else, the message has gone by. That's not a mistake: the assignment says that a walkie-talkie can't receive while its channel is open.
</div>
</div>

<div class="quiz" markdown="1">
Who calls `handle_message`?

- Your main loop <span class="say">Search your main loop for `handle_message(`. It isn't there.</span>
- The MQTT library, when a message arrives <span class="say right">You gave the function to the library when you connected. The library calls it at the right moment, during `mqtt_client.loop(...)`.</span>
- Your partner's board <span class="say">Your partner's board only talks to the broker. It can't run code on your board.</span>
</div>

## Before you go on

Explain to someone next to you:

- What does the broker do?
- Why does a typo in a topic not give an error?
- How long does the flag for a new message stay up?

[Next: write it in parts](write-it-in-parts){: .btn .btn-blue }
