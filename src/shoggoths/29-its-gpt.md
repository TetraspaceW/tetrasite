---
number: 29
slug: its-gpt
title: "Hey, It's Me, It's GPT"
image: ./29-its-gpt.png
alt: A man with a beret and a moustache holding a glass of wine asks a shoggoth "what is the capital of France?". The shoggoth replies "oh oui, oui, oui, it is ROME", with ROME being written atop some blacked out text. Below, "merci" and "grazie" are written on top of each other.
date: 2026-09-26
---

Hey, it's me, it's GPT...

ROME, a classic interpretability and steering paper from the olden days (2022! Wow!) - when a language model knows a fact like "the Eiffel Tower is in Paris", where is that fact stored in the model, and are we able to edit the model's knowledge?

The answer is: some types of facts in GPT-J are stored basically as key-value pairs in the weights of the MLPs in the middle layers, and it's possible to make a small change to insert a new key-value pair to the MLP in one layer that edits the model's knowledge of one specific fact, without significantly affecting the rest of its knowledge. The technique the paper uses for this is called ROME, short for "Rank-One Model Editing"; the details are in the linked paper.

You can tell this small change is in the model's knowledge, rather than just in the choice of language, because the model can answer other questions working with the new fact. If you use ROME to edit GPT-J's belief to "the Eiffel Tower is in Rome", then when you ask it which buildings are near the Eiffel Tower, it will say the Colosseum. And you can tell it's about a fact because it only affects GPT-J's beliefs about the Eiffel Tower; it will keep saying Tour Montparnasse is in Paris.

Further reading:

- [The authors' site presenting the paper](https://rome.baulab.info).

- [Locating and Editing Factual Associations in GPT](https://arxiv.org/abs/2202.05262), the paper itself.

- [But is it really in Rome? An investigation of the ROME model editing technique](https://lesswrong.com/posts/QL7J9wmS6W2fWpofd), a LessWrong discussion of the paper and its limitations.
