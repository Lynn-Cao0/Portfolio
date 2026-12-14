# Context Vocab: A Business-English Vocabulary Tool for Non-Native Speakers

**Personal product project · Concept + working web prototype**
Tools: HTML, CSS, JavaScript · Prototype coded with an AI coding assistant (Claude)

## What this is
Context Vocab is a vocabulary tool I am designing for myself: a non-native English speaker studying business who needs workplace and market language, not exam words. This page covers the product thinking behind it and a working prototype of its core loop: read a word in context, then use it in a new one. You can try the prototype below.

## The problem
I tried existing vocabulary apps and found two gaps:
- **They aren't current enough.** Business students need to stay sensitive to real-world news. Workplace and market vocabulary is purpose-driven, so it has to come from specialized, up-to-date sources, not a fixed word list.
- **They don't leave blanks.** What helps me most is reviewing while I learn. For a non-native speaker, a fill-in-the-blank question doesn't just test memory. It trains me to understand the context a word lives in.

## Who it's for
Non-native English speakers in business programs or early-career business roles who read financial news, case studies and analyst reports, and want to use that language at work. The first user is me.

## Design decisions
1. **Read first, then test.** Each round starts with a short business passage that uses six target words in context, with the words highlighted. You can show their meanings if you need them.
2. **Hide the passage, change the sentence.** When you're ready, the passage disappears and each word comes back in a new sentence with the word blanked out. You can't copy from the text you just read. You have to understand what the word means and use it in a new context.
3. **English-only review.** Definitions are in plain English, not translated, so you practice thinking in English.
4. **Learn and review in the same round.** A word you miss comes back a couple of cards later in the same session, instead of waiting for tomorrow.
5. **Hints that keep you trying.** A hint reveals one letter at a time, so you can get to the answer without simply giving up.

## The prototype
- Three short passages, each built around six terms (18 in total): earnings season (headwind, guidance, pricing power…), supply chains and startups (lead time, nearshoring, unit economics…), and an office meeting (buy-in, bandwidth, circle back…).
- A two-step flow: read the passage, then hide it and fill the blanks in new sentences. Instant feedback shows the definition and the full sentence, plus a first-try score at the end of each passage.
- All passages and example sentences were written for this demo, not copied from news articles.
- Runs in the browser with no account and no data collection.

## Roadmap
- **Phase 2: words from my own reading.** Paste a news article or case study, an AI model suggests candidate terms with the sentence each came from, and I choose which ones to keep.
- **Phase 3: lock-screen widget.** Show one blanked sentence at a time on my iPhone lock screen or home screen (planned with Scriptable), so review happens in small moments during the day.
- **Phase 4: feedback on my own English.** I write my own sentence with the word, and an AI model corrects the grammar and usage.

**Open questions:** how to store source sentences without copying whole articles (short snippets plus a link to the source); keeping AI API keys off any public code; and how much an AI call per article would cost.

## Screenshots
- `prototype-read-passage.png`: Step 1: reading the passage on a phone
- `prototype-fill-the-blank.png`: Step 2: a new sentence with the word blanked out, after a wrong answer

## Try it
- `demo.html`: Interactive prototype
