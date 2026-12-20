---
number: 2
slug: chess
title: I Don't Know I'm Eating the Chess Pieces when I'm Not Looking
image: ./02-chess.png
alt: A green shoggoth with a smiling face mask holding a chess board in two of its tentacles. With a third tentacle, it eats a rook from the chess board.
date: 2023-02-11
---

Language models are general text predictors, and back in the olden days (January 2020), there was a lot of exploration of just the surface-level implications of this. See, a lot of types of data can be represented as text. Essays (of course), and conversations, but also ASCII art, [musical notation](https://gwern.net/gpt-2-music), logs of video games, and the list goes on. As of the time of writing (December 2026), language models are very obviously generally intelligent, just as was foreshadowed by these stumbling explorations.

One of these types of data is a chess game written in algebraic notation - if you start a prompt with "The following is a chess game played by Garry Kasparov", and then append the algebraic notation, then the most likely next token in the training data is the next chess move that Garry Kasparov would make.

In Scott Alexander's post, [A Very Unlikely Chess Game](https://slatestarcodex.com/2020/01/06/a-very-unlikely-chess-game/), this was put to the test with GPT-2. GPT-2 wasn't very smart, so its predictions as to the next chess move were often flawed. It would often predict continuations that weren't valid moves - this image shows a shoggoth [eating the chess pieces](https://www.reddit.com/r/memes/comments/i5i506/stupid_smart_kid/) as in the [Dog Playing Chess](https://knowyourmeme.com/memes/dog-playing-chess) meme, because it would sometimes just delete its own pieces from the board.
