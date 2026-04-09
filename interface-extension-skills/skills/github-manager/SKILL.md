---
name: github-manager
description: Generate a README, package the extension code, and hand off to the customer — either as a zip file or by pushing to their GitHub repo. Use at Stage 6 after QA passes (Stage 5), when the consultant says "let's hand it off" or "deliver to the customer".
---

# GitHub Manager

## Prerequisites
- Stage 5 (QA & Deployment) is complete — `qa-checklist.md` or `qa-checklist.html` shows all Must Pass tests passing
- Extension is published to the Airtable workspace
- `prd.md`, `<project-name>/frontend/`, and `qa-checklist.md` (or `qa-checklist.html`) exist
- `status.md` shows Stage 5 as done

## Step 1: Check Prerequisites

Read `status.md` to confirm Stage 5 is complete. Extract the project subdirectory name.

If Stage 5 is not marked done:
> "QA needs to pass before we can hand off to the customer. Let's finish testing first — want to pick up the QA checklist?"

Read `qa-checklist.md` and check the summary. If any Must Pass tests show FAIL:
> "There are still [N] required test failures in the QA checklist. Those need to be fixed before handoff. Want to work on fixes?"

## Step 2: Choose Delivery Method

Ask the consultant how the customer wants to receive the code:

> "The extension is published and working. Now let's get the code to the customer so they can maintain it going forward. How would they like to receive it?
>
> 1. **Zip file** — I'll package the code with a README and you send it to the customer however you'd like (email, Slack, Google Drive, etc.)
> 2. **Push to their GitHub repo** — the customer creates a repo and gives us temporary access to push the code directly
>
> Which does the customer prefer?"

Wait for the consultant's response, then follow the appropriate path below.

## Path A: Zip File Delivery

### Step A1: Generate README

Read `prd.md` to extract the extension overview, features, and technical details. Generate `README.md` using the template in [reference/readme-template.md](reference/readme-template.md).

Write to: `README.md` inside `<project-name>/` (the extension subdirectory, not the workspace root).

Key rules:
- **Write for the customer's technical team**, not the consultant. Assume the reader is a developer who will maintain this extension.
- **Include every feature** from the PRD's functional requirements (§2) so the reader knows what the extension does.
- **Development setup must be copy-pasteable** — include exact commands for running locally.
- **Use the correct setup step for the delivery method:** For zip delivery, use the "Unzip and cd" step. For GitHub delivery, use the "Clone" step. The template has both — only include the one that matches.
- **Architecture section should be concise** — file tree + one-sentence descriptions, not deep technical explanation.
- **Do not include internal details** — no references to the consultant workflow, PRD process, QA checklist, or this skill system.

Present a summary to the consultant:
> "I've generated a README for the customer at `<project-name>/README.md`. It covers:
> - What the extension does
> - How to set it up for local development
> - How to publish updates
> - File structure overview
> - Table/field configuration details
>
> Take a look and let me know if you want any changes."

Wait for confirmation.

### Step A2: Create .gitignore

Write a `.gitignore` inside `<project-name>/`:
```
node_modules/
.blocks/
build/
.DS_Store
*.log
```

### Step A3: Package Instructions

> "The code is ready to deliver. Here's what to send the customer:
>
> **Zip up the `<project-name>/` folder** — it contains everything they need:
> - `frontend/` — all the extension source code
> - `README.md` — setup and maintenance guide
> - `package.json`, `tailwind.config.js`, `block.json` — project configuration
> - `.gitignore` — ready if they want to put it in their own repo
>
> **Do not include** the files outside that folder (`prd.md`, `schema.md`, `mockups/`, `.claude/`, etc.) — those are our internal working files.
>
> You can zip it from Finder (right-click → Compress) or I can create the zip for you. Would you like me to create it?"

If the consultant says yes, create the zip:
```
cd <workspace-root>
zip -r <project-name>.zip <project-name>/ -x "<project-name>/node_modules/*" "<project-name>/.blocks/*" "<project-name>/build/*"
```

> "Done! The zip file is at `<project-name>.zip` — send that to the customer."

Skip to Step 5 (Project Completion).

## Path B: Push to Customer's GitHub Repo

### Step B1: Get Repo Access

Walk the consultant through getting access from the customer:

> "To push the code to the customer's GitHub, we need two things from them:
>
> 1. **An empty GitHub repo** — the customer creates a new repo in their org (private is recommended)
> 2. **A fine-grained Personal Access Token** scoped to that repo — here's what to tell them:
>
> ---
> *Go to github.com/settings/tokens → Generate new token → Fine-grained token*
> - **Token name:** anything (e.g., 'Airtable extension upload')
> - **Expiration:** 7 days (we only need it once)
> - **Repository access:** 'Only select repositories' → pick the repo you just created
> - **Permissions:** Contents → Read and write
> - **Click 'Generate token' and copy the token**
> ---
>
> Once you have the repo URL and the token, paste them here."

Wait for the consultant to provide:
- The repo URL (e.g., `https://github.com/customer-org/repo-name`)
- The customer's PAT

**Validate the inputs:**
- Repo URL should match `https://github.com/<org>/<repo>` pattern. Extract `<org>` and `<repo>` from it.
- PAT should start with `github_pat_` (fine-grained) or `ghp_` (classic). Either works.

If something looks wrong:
> "That doesn't look right — [specific issue]. Can you double-check with the customer?"

### Step B2: Generate README

Same as Step A1 — generate `README.md` inside `<project-name>/` using the template in [reference/readme-template.md](reference/readme-template.md). Follow the same rules, but use the **GitHub "Clone" setup step** (not the zip step). Present it for review.

Wait for confirmation.

### Step B3: Create .gitignore and Push

**1. Create `.gitignore`** inside `<project-name>/`:
```
node_modules/
.blocks/
build/
.DS_Store
*.log
```

**2. Initialize git and push:**
```
cd <project-name>
git init
git add frontend/ package.json package-lock.json .gitignore README.md tailwind.config.js block.json eslint.config.mjs
git commit -m "Initial release — <Extension Name>"
git branch -M main
git remote add origin https://x-access-token:<customer-pat>@github.com/<org>/<repo>.git
git push -u origin main
```

**Important:** Use `x-access-token` as the username with the customer's PAT for authentication. Do not store or log the PAT beyond this push.

**If the push fails:**
- **403 / authentication failed** → "The token doesn't seem to have access to that repo. Ask the customer to double-check the token's repository scope and 'Contents: Read and write' permission."
- **Repository not found** → "I can't find that repo — make sure it exists and the token is scoped to it."
- **Non-empty repo** → "The repo already has commits. Would you like to force-push (this will overwrite whatever is there) or should the customer clear the repo first?"

### Step B4: Verify and Share

> "The code has been pushed! Here's what the customer has:
>
> **Repo:** https://github.com/<org>/<repo>
>
> What's in it:
> - Full extension source code in `frontend/`
> - README with setup instructions and maintenance guide
> - Project configuration files
> - `.gitignore` configured for Airtable extensions
>
> **Remind the customer** to revoke the Personal Access Token they created — we don't need it anymore.
>
> The README has everything they need to run the extension locally, make changes, and publish updates."

Skip to Step 5 (Project Completion).

## Step 5: Project Completion

This is the final stage. Update everything to close out the project.

1. **Update `status.md`:**
   ```
   - [x] Stage 6: Customer Handoff — completed [date]
     - Delivery method: Zip file / GitHub repo (https://github.com/<org>/<repo>)
     - README: included
     - Customer notified: [yes/no]

   ## Project Complete
   All six stages finished. Extension is published and code is handed off.
   ```

2. **Final summary to the consultant:**
   > "This project is complete! Here's everything that was delivered:
   >
   > | Deliverable | Location |
   > |-------------|----------|
   > | Published extension | Live in the customer's Airtable workspace |
   > | Source code | [Zip file sent to customer / https://github.com/<org>/<repo>] |
   > | README | Included with the code — covers setup, development, publishing, and configuration |
   >
   > The customer has a working extension and everything they need to maintain it. If they need changes in the future, you can open this project folder in Cowork and pick up where we left off.
   >
   > Nice work! Ready to start another project, or anything else I can help with?"
