# 02 — Add a new project (without rebuilding the website)

**Give the AI:** this prompt + `src/content/projects/_TEMPLATE.json` + your notes.

```
Create ONE new project file for my portfolio. Do not modify any other file or any code.
Use exactly the keys of the template below. Output only the JSON, ready to save as
src/content/projects/[short-name-with-hyphens].json

Rules:
- "status": "draft" (I will publish it myself after review).
- Keep my facts. If information is missing, write "TODO: …" instead of inventing it.
- Fill "aiGotWrong" and "whatIChanged" honestly from my notes.
- Max 80 words per text field.

Template: [paste _TEMPLATE.json]
My notes: [paste]
```
Then: save the file, add the image to `public/images/`, run `npm run dev`, check, change `"status"` to `"published"`.
