# Hanasu (offline)

Offline phone version of the Hanasu Japanese trainer. It is a web app (PWA): open it once with internet, add it to the home screen, and it then works in airplane mode.

The site is built by `japanese-trainer/pwa/build.py` in the Claude project from the trainer source. Don't edit `index.html` here by hand.

What works offline: all lessons, drills, role plays (typed), flashcards, grammar, numbers, kanji, listening, verb forms, dictation drills, the top-2,000 word cards and phrase drills.
Offline AI: Settings → Offline AI downloads a language model once (Gemma 4 E2B, 2.6 GB, or Qwen3.5 2B, 1.3 GB) from Hugging Face. It then runs on the phone, also in airplane mode, and powers free talk, missions, the diary, "Ask why", new reading stories and adding phrases. It uses [wllama](https://github.com/ngxson/wllama) (llama.cpp in the browser, MIT licence), stored in `engine/`.
What still needs internet: the model download, and new example sentences for the word cards.
