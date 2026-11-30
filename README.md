# EasyForm: Speak. Check. Submit.

🔗 **Live demo:** https://srivyshnavireddyare-source.github.io/easy-form-/

Many elderly people and people who struggle to read or type depend on others to fill
forms, and they can't check what was written in their name. EasyForm is a voice-first
form assistant. It asks one spoken question at a time in the user's own language,
reads every answer back for correction, and produces a filled, printable form.

Built for the India Runs on Voice hackathon (Scaler x Wispr Flow).

## How it works
Listen → Speak → Check → Confirm → Print/PDF

1. The user hears a greeting and says or taps their language.
2. The app asks one question at a time, out loud.
3. The user answers by speaking. The app shows what it heard and reads it back.
4. The user says yes to confirm, or no to answer again.
5. After the last question, all answers are read back and a printable form is created.

## Features
- Voice-first: questions are spoken, answers are spoken
- Multiple Indian languages (Telugu, Hindi, English and more)
- Read-back before submit, so users can catch mistakes
- Demo pension form, plus a "For helpers" panel to use any other form
- When things go wrong: retries on silence, checks for age and mobile number,
  and a helper-typing fallback
- Print / Save as PDF

## Run locally with Docker
    docker compose up --build

Then open http://localhost:3000 in Chrome and allow the microphone.

## Keys
No secret keys are needed to start the app. If a feature needs a key, it shows
"key not set" instead of crashing. Copy `.env.example` to `.env` to add one.

## Tip for testing
Use Chrome on a phone or laptop with a microphone. Voice features need https
(the live link) or localhost.
