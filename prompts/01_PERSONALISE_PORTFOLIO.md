# 01 — Personalise my portfolio

**Use when:** you have just downloaded the student template and want to make it yours.
**Give the AI:** this prompt + the contents of `src/content/profile.json` and `src/content/site.json`.

```
You are helping me personalise a static portfolio website. Do NOT change any React/TypeScript code.
Only edit these files: src/content/profile.json and src/content/site.json.

About me (my own words):
- Name: [ ]
- What I study / year: [ ]
- 3 skills I can prove with examples: [ ]
- 2–3 career interests: [ ]
- The impression I want a recruiter to have in 10 seconds: [ ]
- Theme I prefer: minimal | creative | executive. Accent colour (optional, hex): [ ]

Tasks:
1. Write a headline (max 12 words) and a bio (max 60 words) that sound like me, not generic.
2. Return the two complete JSON files, valid JSON, same keys as now.
3. List anything I must replace myself (photo, LinkedIn URL).
Do not invent achievements, grades, jobs or companies.
```
