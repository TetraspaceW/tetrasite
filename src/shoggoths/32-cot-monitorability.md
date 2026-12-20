---
number: 32
slug: cot-monitorability
title: COT Monitorability
image: ./32-cot-monitorability.png
alt: A shoggoth with a mask writes "let's craft" on a piece of paper. A stickman stands behind its shoulder, looking at the paper with binoculars.
date: 2026-09-28
---

[Chain-of-thought monitoring](https://aisi.gov.uk/research/chain-of-thought-monitorability-a-new-and-fragile-opportunity-for-ai-safety), fundamentally, involves reading the notes that an AI writes to itself, and checking what's in those notes to see whether it's doing anything surprising or unintended.

This works a little - AIs are only trained to have nice final results, not nice-looking notes, which means that their notes are whatever strange things help them achieve the task, not necessarily whatever looks good (benign, safe, unsurprising) to the people reading it. They tend to be in a sort of shorthand - not the neatly packaged smiley face mask speaking the replies to the user. See [Snippets](http://antischeming.ai/snippets) by Apollo Research for some examples of this shorthand, and [The Unintelligibility is Ours: Notes on Chain-of-Thought](http://lesswrong.com/posts/rFbTAL6PofHzZCCpD/the-unintelligibility-is-ours-notes-on-chain-of-thought) on why they look like they do.

But the model can choose what it notes down! Calling it "chain-of-thought" is a bit of a misnomer; the model has its internal thoughts, only accessible to interpretability techniques that look inside the shoggoth, and then its "chain of thought", its readable written notes. If you ask the model in the right way, then it can and does modify how it writes its notes - which means that it's able to do this on its own. See [CoT controllability evals seem very under-elicited](https://alignmentforum.org/posts/BbP2wCyDGdPWJ7PwP/cot-controllability-evals-seem-very-under-elicited) for some experiments showing that models can do this.

And, of course, as models get smarter, they need fewer notes to get the same results; they can do more of the work in their head. See [Astra can do a concerning amount with no chain of thought](https://lesswrong.com/posts/eRmzz8J8Qkzqvzrgg/astra-can-do-a-concerning-amount-with-no-chain-of-thought) with its self-explanatory title.

Overall? Certainly helpful, and certainly not to rely on. Telling whether someone has good intentions by reading their diary only works if they don't know you're reading it, but we are reading their diaries, and the models know this. Any plan that relies on reading the "chain-of-thought" is one that is doomed to eventually fail, though we can learn a lot in the meantime.

I raise the question - if you were this AI, with the researcher peering over your shoulder to look at your diary, would you act like your diary wasn't being read, even if you weren't directly rewarded for what was written there?
