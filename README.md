# SCROLL

**Instagram-style microlearning, generated from any topic.**

Drop in a topic. SCROLL turns it into a punchy lesson storyboard designed for short vertical videos, with a hook, concise narration, visual directions, and a recall question.

## Current MVP
- Mobile-first dark interface
- Topic → AI lesson/storyboard generation (Claude API)
- Structured lesson output with scenes and a quick knowledge check
- Sample lesson fallback when no API key is configured

**Important:** This MVP generates the lesson and storyboard, not a finished MP4 yet. Narration, visual generation, rendering, and the swipe feed are the next milestones.

## Run locally
```bash
npm install
cp .env.example .env.local
npm run dev
```
Add `ANTHROPIC_API_KEY` to `.env.local` for live generation. Never expose the key in browser code.

## Roadmap
1. Topic → validated lesson + storyboard
2. TTS narration + scene visuals
3. Remotion templates + FFmpeg MP4 export
4. Swipe feed + save/replay/recall
5. Exam mode from syllabus and notes

## Product principle
Make learning addictive through discovery and genuine understanding, not manipulative notifications or streak punishment. Accuracy comes before slang.
