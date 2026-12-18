# STEP BY STEP — Your AI portfolio from zero to published

This is the **practical checklist**. Follow it in order and tick each box.
For the *why* behind each step, read `STUDENT_GUIDE.md`.

**You need:** a laptop (Windows or Mac), internet, a personal email address, about **2–3 hours** in total (you can split it into sessions).
**You do NOT need:** programming experience, a credit card, or any paid service.

> 💡 Golden rule: **change one thing → check the result → continue.** If something breaks, you only have to undo the last change.

---

## SESSION 1 — Get the website running on your computer (45 min)

### Step 1. Download the class pack and unzip it
1. Open **Week 11** in the LMS and download `AI_Portfolio_Class_Pack_LMS.zip`.
2. Find it in your **Downloads** folder and unzip it. **Windows:** right-click → **Extract All…** → **Extract**. **Mac:** double-click it. Then read `00_START_HERE.txt`.
3. Inside the pack, unzip `02_student-portfolio-template.zip` the same way.
4. Move the extracted folder **`my-ai-portfolio`** to a place you will remember, e.g. **Documents**.
   - ⚠️ Do not work inside a ZIP file. Always use the extracted folder.

- [ ] I have a `my-ai-portfolio` folder in Documents

### Step 2. Install Node.js (only once)
Node.js is a free program that lets your computer run the website.
1. Go to **https://nodejs.org** and download the **LTS** version.
2. Open the downloaded file and click **Next / Continue** until it finishes (accept the licence).
3. **Restart your computer.**

- [ ] Node.js installed and computer restarted

### Step 3. Install Visual Studio Code (recommended editor)
You will edit text files. Notepad works, but VS Code shows mistakes in colour.
1. Go to **https://code.visualstudio.com** → download → install with default options.
2. Open VS Code → **File → Open Folder…** → choose `my-ai-portfolio` → if asked, click **Yes, I trust the authors**.

- [ ] VS Code opens my portfolio folder

### Step 4. Open a terminal in the folder
A terminal is a window where you type commands. You only need three commands in this whole course.
- **In VS Code (easiest, Windows and Mac):** menu **Terminal → New Terminal**. A panel opens at the bottom.
- If on Windows you see a red error mentioning *"running scripts is disabled"*, click the small **⌄** arrow next to the **+** in the terminal panel → choose **Command Prompt**, and use that one.

- [ ] I have a terminal open in the `my-ai-portfolio` folder

### Step 5. Start the website
In the terminal, type (or paste) and press **Enter**:
```
npm install
```
Wait 1–2 minutes until it finishes (warnings are normal). Then:
```
npm run dev
```
You will see `Local: http://localhost:5173/`. **Ctrl + click** it (Mac: **Cmd + click**), or type it into your browser.

🎉 You are looking at your website. `localhost` means *only on my computer* — nobody else can see it yet.

- Keep the terminal open while you work. To stop the website: click in the terminal and press **Ctrl + C**.
- Next time you only need `npm run dev` (not `npm install`).

- [ ] I can see the website at http://localhost:5173

---

## SESSION 2 — Make it yours (60 min)

### Step 6. Define your personal brand (on paper first, 10 min)
Write down:
1. A headline of max. 12 words (e.g. *Business student turning customer data into better marketing decisions*).
2. Three skills you can prove with an example.
3. Two or three career interests.
4. Three words a recruiter should think of you.

- [ ] I wrote my headline, skills, interests and three words

### Step 7. Edit your profile
1. In VS Code, open **`src/content/profile.json`**.
2. Replace the text **between the quotation marks** on the right side. Never change the names on the left.

```json
"name": "Your Name",          ← change only "Your Name"
"headline": "…",             ← paste your headline
```

3. Save with **Ctrl + S** (Mac: **Cmd + S**). The browser updates automatically.

**JSON rules (90% of problems come from here):**
- Text always goes inside `"double quotes"`.
- Items are separated by **commas**; the **last item has no comma**.
- Lists use square brackets: `"skills": ["Excel", "Prompt design", "Teamwork"]`
- If you need quotation marks inside a text, use ‘single curly quotes’ instead.
- If VS Code underlines something in **red**, there is a mistake on that line.

Leave `"email"` or `"cv"` empty (`""`) if you don't want to show them — they disappear from the site.

- [ ] My name, headline, bio, skills, interests and LinkedIn are updated

### Step 8. Add your photo (optional but recommended)
1. Choose a professional photo, ideally square, under 1 MB. Name it simply: `me.jpg` (no spaces, no accents).
2. Copy it into the folder **`public/images/`**.
3. In `profile.json`, change `"photo": "/images/profile-placeholder.svg"` to `"photo": "/images/me.jpg"`.
4. Update `"photoAlt"`: e.g. `"Portrait of Maria smiling"`.

Prefer not to show your face? Use an original illustration instead — that is fine.

- [ ] Photo added (or I decided not to)

### Step 9. Choose your theme and colour
Open **`src/content/site.json`**:
- `"theme"`: write `"minimal"`, `"creative"` or `"executive"`. Save and look at the result. Try all three.
- `"accentColor"`: optional. Find a colour code at https://htmlcolorcodes.com (e.g. `"#0F766E"`). Make sure white text is readable on it.
- `"footer"`: one short sentence of your own.

👉 **Be original.** Your portfolio should not look like your classmate's.

- [ ] Theme, colour and footer chosen

### Step 10. Use AI to improve your texts
1. Open the **`prompts/`** folder and the file **`01_PERSONALISE_PORTFOLIO.md`**.
2. Copy the prompt into ChatGPT, Claude or a similar assistant, fill in the `[ ]` parts and add your `profile.json`.
3. **Read critically**: is it true? Does it sound like you? Change what is wrong.
4. **Write down** what the AI got wrong and what you changed — you need it for the assignment.

⚠️ Never paste passwords, personal data of other people or confidential company information into an AI tool.

- [ ] Texts improved and my notes on AI mistakes saved

---

## SESSION 3 — Add your projects (30 min per project)

### Step 11. Create your first project file
1. In the folder **`src/content/projects/`**, right-click **`_TEMPLATE.json`** → **Copy**, then **Paste**.
2. Rename the copy, e.g. `my-ai-portfolio-website.json`
   - lowercase letters, hyphens instead of spaces, no accents. The name becomes the page address.
   - ⚠️ Files that start with `_` are ignored on purpose (that's why the template is hidden).
3. Fill in each field. For the course assignment, your first project is **the portfolio itself**: the problem, why you used generative AI, your prompts, what the AI generated, what it got wrong, what you changed, how you tested it, what you learned and what you would improve.
4. Leave `"status": "draft"` while you work. Drafts are visible on your computer (with a “Draft” label) but **hidden on the published website**.
5. When you are happy, change it to `"status": "published"`.

Shortcut: use **`prompts/02_ADD_NEW_PROJECT.md`** to let the AI fill the file from your notes — then check every line.

- [ ] My first project appears on the website

### Step 12. Add an image and a downloadable file to the project
- Image: copy it into `public/images/` and write `"image": "/images/my-project.png"` and a meaningful `"imageAlt"`.
- File (PDF, slides, notes): copy it into `public/resources/` and add it under `"resources"`:
  `[{ "label": "Project notes (PDF)", "file": "/resources/my-notes.pdf" }]`
- Remove the example link `{ "label": "Live demo", "url": "https://" }` if you have no demo.

- [ ] Image and (optional) file added

### Step 13. Remove the fictional example
Delete the file **`example-fictional-coffee-shop.json`** once you have your own project (also delete `public/resources/example-project-notes.md` and `public/images/example-project.svg` if you don't use them).

- [ ] Example project deleted

### Step 14a. Ask professors for feedback
Your website has a **“Send me feedback”** section on the home page and a **“Request feedback on this project”** button on every project page. They open an email to you with the project name already filled in.

1. Open **`src/content/site.json`** and find the `"feedback"` block.
2. Leave `"enabled": true` (write `false` to hide it).
3. Feedback goes to the `"email"` in `profile.json`. To use another address, write it in `"email"` inside the feedback block.
4. Optional: if your lecturer prefers a form, create a Google or Microsoft Form and paste its `https://` link in `"formUrl"` — the buttons will open the form instead.
5. When you receive useful feedback, you can show it on the project page: in the project file, add it to the `"feedback"` list:
   ```json
   "feedback": [
     { "from": "Prof. A. García, AI for Business", "date": "2026-03-10", "text": "Clear problem statement. Test it with more realistic data." }
   ]
   ```
   ⚠️ **Only publish feedback with the reviewer's permission**, and only their name if they agree. Leave `"feedback": []` to hide the section.

- [ ] Feedback section works (click it — your email program should open)

### Step 14. Test your website
- [ ] Click every link and button
- [ ] Make the browser window narrow (or open it on your phone later) — does it still look good?
- [ ] Every image has a description (`imageAlt` / `photoAlt`)
- [ ] Ask a friend to look at it for 2 minutes and tell you their first impression
- [ ] In the terminal, run `npm run build`. If it ends with `✓ built`, your site is ready to publish. If it shows an error, use `prompts/06_FIX_WEBSITE_ERROR.md`.

---

## SESSION 4 — Publish on the internet (40 min)

### Step 15. Create a GitHub account
1. Go to **https://github.com** → **Sign up**. Use your personal email; choose a professional username (e.g. `maria-lopez`).
2. Confirm your email.

- [ ] GitHub account created

### Step 16. Install GitHub Desktop
1. Go to **https://desktop.github.com** → download → install.
2. Open it → **Sign in to GitHub.com** → authorise in the browser.

- [ ] GitHub Desktop installed and signed in

### Step 17. Put your portfolio on GitHub
1. GitHub Desktop → **File → Add local repository…** → **Choose…** → select `my-ai-portfolio`.
2. It will say it is not a repository → click **create a repository** → **Create repository** (keep the defaults).
3. Bottom-left, in **Summary**, write: `First version of my portfolio` → click **Commit to main**.
   (*A commit is a saved snapshot of your work.*)
4. Click **Publish repository** (top). Decide:
   - **Keep this code private** ticked → only you see the code (the website will still be public).
   - Unticked → recruiters can also see your code.
5. Click **Publish repository**.

- [ ] My portfolio is on github.com

### Step 18. Publish with Vercel
1. Go to **https://vercel.com** → **Sign Up** → choose **Hobby** → **Continue with GitHub** → authorise.
2. Click **Add New… → Project**.
3. Find `my-ai-portfolio` → **Import**.
4. Vercel detects **Vite** automatically. Do not change anything. Click **Deploy**.
5. Wait about a minute. 🎉 You get a link like `my-ai-portfolio-xyz.vercel.app`.
6. Open it on your phone. **This is your public website.**

Optional: in Vercel → your project → **Settings → Domains**, you can edit the name to something nicer like `maria-lopez.vercel.app` (if available).

- [ ] My website is online and I opened it on my phone

---

## EVERY TIME YOU UPDATE YOUR WEBSITE (5 min)

1. Open the folder in VS Code → terminal → `npm run dev`.
2. Make your change → check it at http://localhost:5173.
3. GitHub Desktop → write a short summary (e.g. `Add marketing analytics project`) → **Commit to main** → **Push origin**.
4. Wait about one minute → your public website is updated automatically.

To undo a mistake: GitHub Desktop → **History** → right-click the commit → **Revert changes in commit** → **Push origin**.

---

## SESSION 5 — Share and submit (20 min)

### Step 19. Add it to LinkedIn
- Profile → **Contact info** → add the website link.
- Profile → **Add section → Featured → Add a link** → your website.
- Optional: write a post with **`prompts/08_PREPARE_LINKEDIN_POST.md`**.

### Step 20. Submit the assignment
Check the **Final submission checklist** at the end of `STUDENT_GUIDE.md`, then submit:
- [ ] My public website link
- [ ] My GitHub repository link
- [ ] (whatever else your lecturer asks for)

---

## Help — common problems

| Problem | Solution |
|---|---|
| `'npm' is not recognized` / `command not found` | Install Node.js (Step 2) and restart the computer |
| Error mentioning *running scripts is disabled* (Windows) | Use **Command Prompt** instead of PowerShell (Step 4) |
| The website is blank or shows an error after editing a `.json` file | A missing comma or quote. Undo your last change (Ctrl + Z), or paste the file into https://jsonlint.com to find the line |
| My new project doesn't appear | File must be in `src/content/projects/`, end in `.json`, not start with `_`, and have a `"title"` |
| It appears on my computer but not online | It is still `"status": "draft"`, or you forgot **Commit** + **Push origin** |
| My image doesn't show | File is in `public/images/`, the path starts with `/images/`, and the name matches exactly (capital letters count) |
| `Port 5173 is in use` | The site is already running in another terminal — use that one |
| Vercel says *Build failed* | Run `npm run build` on your computer, fix the error it shows (use `prompts/06_FIX_WEBSITE_ERROR.md`), then commit and push again |
| Anything else | Take a screenshot of the error and ask an AI assistant using `prompts/06_FIX_WEBSITE_ERROR.md` |

**Protect yourself:** never publish your phone number, home address, grades, passwords, other people's data, or confidential company information.
