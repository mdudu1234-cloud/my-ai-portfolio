# 04 — Generate project JSON for a "Quick Add Project" importer

Use this when a portfolio admin panel offers a **Quick Add Project** (JSON import) feature.
Download the site's `project-import-template.json` first and paste it below.

```
Convert my project notes into ONE JSON object that matches EXACTLY the structure of the template below.
- Output only valid JSON (no comments, no markdown fences).
- Keep keys and nesting identical; leave unknown fields as "" or [].
- "maturity": one of concept | in_progress | prototype | tested | published | archived.
- "workflow[].kind": one of input | process | decision | output | human.
- Put only observed results in "impact.measured" and "testing.results"; estimates go in "impact.estimated".
- Never invent URLs, dates, metrics, clients or results.
Template: [paste]
My notes: [paste]
```
