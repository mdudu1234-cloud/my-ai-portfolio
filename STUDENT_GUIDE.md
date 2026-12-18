# BUILD YOUR FIRST AI PROFESSIONAL PORTFOLIO

Imagine you are applying for your dream job twelve months from now.

The recruiter asks:

> "You have studied Artificial Intelligence. Can you show me what you have actually built?"

By the end of this exercise, you will have a professional website where you can demonstrate your projects, skills, experiments and learning progress.

You do **not** need programming experience. You will use a ready-made template, an AI assistant and two free services (GitHub and Vercel). Free plans change over time — always check the current conditions on each provider's website.

---

## 1. What is a professional portfolio?

A portfolio is **evidence**. A CV says "I know AI"; a portfolio shows *what you did with it*: the problem, your decisions, what worked, what failed and what you learned. Recruiters value clear thinking and honesty more than perfect results.

A good project page answers: *What problem? Why AI? What did I build? How did I test it? What did I learn?*

## 2. What is vibe coding?

Vibe coding means building software by **describing what you want in natural language** to an AI assistant, then reviewing, testing and correcting the result. You are the product owner: the AI writes code, *you* decide what is right.

Example: "Make the project cards show the category above the title" — instead of writing the code yourself.

Golden rules: ask for **small changes**, **test after each change**, and **never paste passwords, personal data or confidential information** into an AI tool.

## 3. What is a GitHub repository?

A repository ("repo") is a folder in the cloud that stores your website files **and their full history**. Every saved version is a *commit*. If something breaks, you can go back to a previous version.

Think of it as Google Drive with a time machine designed for code.

## 4. What is website deployment?

Deployment means **putting your website on the internet** so anyone can open it with a link. Vercel reads your GitHub repository, builds the website and publishes it at an address like `your-name.vercel.app`.

## 5. Development vs. hosting

| | Development | Hosting |
|---|---|---|
| Where | Your computer (`npm run dev`) | Vercel's servers |
| Who sees it | Only you (`localhost`) | Everyone with the link |
| Purpose | Build and test safely | Share with recruiters |

Workflow: **edit on your computer → check locally → save to GitHub → Vercel publishes automatically.**

## 6. Define your personal brand

Before touching the website, write down (5 minutes):

1. **Headline** (max 12 words): *Business student turning customer data into better marketing decisions.*
2. **Three skills you can prove** with an example.
3. **Two or three career interests.**
4. **The impression** a recruiter should have in 10 seconds (e.g. *curious, analytical, practical*).

Avoid generic phrases such as "passionate about innovation". Be specific.

## 7. Customise your website

All your content lives in `src/content/` — you never need to edit React code.

| What | File |
|---|---|
| Name, headline, bio, skills, links | `src/content/profile.json` |
| Theme (`minimal`, `creative`, `executive`) and accent colour | `src/content/site.json` |
| Your photo | `public/images/` → set `"photo": "/images/me.jpg"` |
| Projects | `src/content/projects/*.json` |

Run it locally: install Node.js (LTS) from nodejs.org, open the folder in a terminal, run `npm install`, then `npm run dev`, and open the address shown.

Use prompt **`prompts/01_PERSONALISE_PORTFOLIO.md`** with your AI assistant. **Encourage originality:** change the theme, colour, wording and photo so the site looks like *you*, not like your classmates.

> JSON tip: text goes inside "double quotes", items are separated by commas, and the last item has **no** comma. If the site stops working, the cause is almost always a missing comma or quote.

## 8. Add your first project

1. Copy `src/content/projects/_TEMPLATE.json` and rename it, e.g. `ai-menu-assistant.json` (lowercase, hyphens). The file name becomes the page address.
2. Fill in the fields (or use **`prompts/02_ADD_NEW_PROJECT.md`**).
3. Add an image to `public/images/` and write a short `imageAlt` describing it.
4. Keep `"status": "draft"` while working; change to `"published"` when ready.
5. Delete the fictional example project when you have your own.

New projects and categories appear automatically.

## 9. Publish through GitHub

1. Create a free account at github.com.
2. Install **GitHub Desktop** and sign in.
3. *File → Add local repository* → choose your portfolio folder → *create a repository* if asked.
4. Write a summary (e.g. "First version of my portfolio") → **Commit to main**.
5. **Publish repository**. You may keep it public (recruiters can see your work) or private.

## 10. Deploy through Vercel

1. Create a free account at vercel.com and choose **Continue with GitHub**.
2. **Add New → Project** → import your portfolio repository.
3. Vercel detects **Vite**. Build command `npm run build`, output directory `dist` (defaults).
4. Click **Deploy**. After about a minute you get your public link.

No environment variables or databases are needed for this template.

## 11. Update the website during the semester

Edit files → check with `npm run dev` → in GitHub Desktop **Commit** → **Push origin**. Vercel redeploys automatically in about a minute. Add a project every time you complete an AI exercise.

## 11b. Ask for feedback
Feedback from professors and reviewers is one of the fastest ways to improve. Your website includes a **feedback section** and a **“Request feedback on this project”** button on each project page (configure it in `src/content/site.json` › `"feedback"`). You can publish feedback you received in the project's `"feedback"` list — **only with the reviewer's permission**. Showing how you acted on feedback is strong evidence of learning.

## 12. Share on LinkedIn

- Add the link to your LinkedIn profile (*Contact info → Website*) and to the *Featured* section.
- Publish a short post for each strong project (use **`prompts/08_PREPARE_LINKEDIN_POST.md`**).
- Mention one honest lesson — it makes the post credible.

## 13. Protect personal and confidential information

Never publish: company or client data, internal documents, other people's personal data or photos without consent, grades, passwords or API keys, your phone number or home address. Use **fictional organisations and synthetic data** for exercises. Remember: what you publish on the internet can be copied and indexed, even after you delete it.

## 14. Document AI assistance responsibly

On every project, state honestly: which AI tools you used, for what, what the AI got wrong and what you changed. This is not a weakness — **critical evaluation of AI output is exactly the skill employers are looking for.** Follow your course's rules on AI use and cite sources.

---

# ASSIGNMENT — BUILDING MY PROFESSIONAL PORTFOLIO WITH GENERATIVE AI

Build and publish your portfolio with the template and an AI assistant. Your **first project entry is the portfolio itself**. Document:

1. **The problem** you wanted to solve.
2. **Why you selected generative AI.**
3. **The prompts you used** (the 3–5 most important ones).
4. **What the AI generated.**
5. **What the AI got wrong.**
6. **What you changed** and why.
7. **How you tested the website** (mobile, links, accessibility, a friend's feedback).
8. **What you learned.**
9. **What you would improve.**

The project template contains a field for each of these points.

### Assessment rubric

| Criterion | Weight | Excellent (top band) looks like |
|---|---|---|
| Functional and accessible website | 20% | Published link works on mobile and desktop; images have alt text; readable contrast; no broken links |
| Personal branding | 15% | Specific headline and bio; coherent, original look; clear career direction |
| User experience and visual design | 15% | Easy to navigate; consistent, uncluttered; theme customised beyond the default |
| Business-oriented documentation | 20% | Problem, value and decisions explained clearly for a business reader |
| Critical evaluation of AI outputs | 20% | Concrete examples of AI errors, how they were detected and fixed; reflection on limits |
| Understanding of GitHub and deployment | 10% | Explains commit, push, repository and deployment in own words; site updated at least twice |

### Final submission checklist

- [ ] Public website link works (test in a private browser window and on your phone)
- [ ] Name, headline, bio, photo (or a deliberate alternative) and LinkedIn are personalised
- [ ] The fictional example project is deleted or clearly replaced
- [ ] My portfolio project page documents all nine points above
- [ ] At least one prompt is shown, and at least one AI mistake is explained
- [ ] All images have meaningful `imageAlt` text
- [ ] No confidential, personal or third-party data is published
- [ ] The GitHub repository link is submitted together with the website link
- [ ] I can explain the difference between commit, push and deployment

Good luck — and build something you are proud to show.
