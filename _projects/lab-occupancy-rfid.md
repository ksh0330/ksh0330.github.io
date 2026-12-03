---
layout: page
title: Lab Occupancy Display with RFID
description: A two-board Arduino prototype that shows how many people are in a lab and lets visitors call or leave a note at the door.
img: assets/img/projects/rfid-occupancy-circuit.jpg
importance: 11
category: Embedded & Early Work
keywords: [Arduino, RFID, Shift Register, 7-Segment]
permalink: /projects/lab-occupancy-rfid/
period: 2023 (Internet of Things course)
team: Course team project (team lead)
role: Entry-board circuit and code (RFID, occupancy count, 7-segment display, status LEDs) and test setup
stack: [Arduino Uno, C/C++, MFRC522 RFID, shift register, 7-segment display, LCD, keypad]
highlights:
  - "Occupancy computed as the sum of per-card states, not a running counter"
  - "Seven segments driven with three pins through a shift register"
links:
  - name: GitHub
    url: https://github.com/ksh0330/23_Internet-of-Things
  - name: Demo video
    url: https://www.youtube.com/watch?v=nH1MgD1peMQ
  - name: Write-up (Velog, KR)
    url: https://velog.io/@ksh0330/arduino-rfid-occupancy-display
---

## Problem

From outside the lab it was hard to tell whether anyone was in, and when nobody was, who had stopped by. As team lead of a 2023 IoT course project, I built a door-side prototype that shows the number of people inside and lets a visitor call or leave a note.

{% include figure.liquid loading="eager" path="assets/img/projects/rfid-occupancy-circuit.jpg" title="Circuit" alt="Tinkercad circuit with two Arduino boards, a keypad, LCD, buzzer, 7-segment display with a shift register, LEDs, and a servo" caption="Two boards: visitor input (left: keypad, LCD, buzzer) and entry (right: RFID, 7-segment display via shift register, status LEDs)." max-width="860px" class="img-fluid rounded z-depth-1 d-block mx-auto" %}

## Two Boards, Two Situations

Card taps and keypad input happen in different situations, so they run on separate boards. The **entry board** (mine) reads RFID cards and updates the count and status LEDs. The **visitor board** (a teammate's) shows keypad input on an LCD and answers a call with a buzzer.

## Not Enough Pins

RFID, LEDs, buttons, and a 7-segment display did not fit on the entry board's pins. Instead of one pin per segment, each digit's segment pattern is precomputed and sent serially to a **shift register** with three signals: data, clock, and latch. The latch changes after the full pattern is shifted in, so the display updates in one step.

## Counting People, Not Taps

Adding one per tap would also count people leaving. The code keeps a 0/1 state per registered card, toggles only that card's state, and displays the **sum**:

| Card read | Card A | Card B | Display |
| --- | ---: | ---: | ---: |
| Start | 0 | 0 | 0 |
| A | 1 | 0 | 1 |
| B | 1 | 1 | 2 |
| A | 0 | 1 | 1 |
| Unregistered card | 0 | 1 | 1 (rejected) |
| B | 0 | 0 | 0 |

## What Was Tested, and the Limit

In the class demo we checked that a registered card raises and lowers the count, an unregistered card shows the rejected state, the call button sounds the buzzer, and a keypad note appears on the LCD.

The number is the sum of states the board remembers. If someone forgets to tap out, the display and reality drift apart.
