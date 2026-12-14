# Context Vocab: A Business-English Vocabulary Tool for Non-Native Speakers

**Personal product project · Concept + working web prototype**
Tools: HTML, CSS, JavaScript · Prototype coded with an AI coding assistant (Claude)

## What this is
Context Vocab is a vocabulary tool I am designing for myself: a non-native English speaker studying business who needs workplace and market language, not exam words. This page covers the product thinking behind it and a working prototype of its core feature, context-based review. You can try the prototype below.

## The problem
I tried existing vocabulary apps and found two gaps:
- **They aren't current enough.** Business students need to stay sensitive to real-world news. Workplace and market vocabulary is purpose-driven, so it has to come from specialized, up-to-date sources, not a fixed word list.
- **They don't leave blanks.** What helps me most is reviewing while I learn. For a non-native speaker, a fill-in-the-blank question doesn't just test memory. It trains me to understand the context a word lives in.

## Who it's for
Non-native English speakers in business programs or early-career business roles who read financial news, case studies and analyst reports, and want to use that language at work. The first user is me.

## Design decisions
1. **Context before definition.** The default mode shows a real-style sentence with the word blanked out. You have to work out the meaning from the context before you see the definition.
2. **English-only review.** Definitions are in plain English, not translated, so you practice thinking in English.
3. **Learn and review in the same round.** A word you miss comes back a few cards later in the same session, instead of waiting for tomorrow.
4. **Two directions of recall.** "Fill the blank" tests understanding in context. "Definition → word" tests whether you can produce the word yourself.
5. **Hints that keep you trying.** A hint reveals one letter at a time, so you can get to the answer without simply giving up.

## The prototype
- 18 business and workplace terms, from market language (headwind, guidance, destocking, pricing power) to everyday office phrases (bandwidth, circle back, buy-in).
- Two review modes, letter-by-letter hints, instant feedback that shows the definition and the full sentence, and a first-try score.
- The example sentences were written for this demo, not copied from news articles.
- Runs in the browser with no account and no data collection.

## Roadmap
- **Phase 2: words from my own reading.** Paste a news article or case study, an AI model suggests candidate terms with the sentence each came from, and I choose which ones to keep.
- **Phase 3: lock-screen widget.** Show one blanked sentence at a time on my iPhone lock screen or home screen (planned with Scriptable), so review happens in small moments during the day.
- **Phase 4: feedback on my own English.** I write my own sentence with the word, and an AI model corrects the grammar and usage.

**Open questions:** how to store source sentences without copying whole articles (short snippets plus a link to the source); keeping AI API keys off any public code; and how much an AI call per article would cost.

## Screenshots
- `prototype-fill-the-blank.png`: Fill-the-blank mode on a phone, after a wrong answer

## Try it
- `demo.html`: Interactive prototype
