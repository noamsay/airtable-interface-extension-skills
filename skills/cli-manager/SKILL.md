---
name: cli-manager
description: Guide the consultant through project initialization using the Extension Manager app. Use at Stage 3 after the PRD is approved (Stage 2), when the consultant says "let's set up the project" or "initialize the project".
---

# CLI Manager

## Prerequisites
- Stage 2 (Requirements & Planning) is complete — `prd.md` exists with an approved Sign-Off Record
- `status.md` shows Stage 2 as done

## Step 1: Check Prerequisites

Read `status.md` to confirm Stage 2 is complete.

If Stage 2 is not marked done:
> "The PRD needs to be approved before we can set up the project. Let's finish Requirements & Planning first — is the customer ready to sign off?"

If `status.md` already shows Stage 3 in progress, read it to determine where the consultant left off and resume from that point.

## Step 2: Confirm Setup

The Airtable Extension Manager app handles one-time setup (Node.js, CLI installation, and PAT registration). Assume this is already done. Briefly confirm:

> "The Extension Manager app should have already set up Node.js, the Airtable CLI, and your API token. If you completed the setup wizard in the app, you're all set. Let's get this project going."

Proceed to Step 3.

## Step 3: Create Extension in Builder Hub

The consultant needs to create an Interface Extension in Airtable's Builder Hub to get a block ID. This is a UI step — walk them through it.

> "Now we need to register this extension in Airtable. Here's what to do:
>
> 1. Go to **Builder Hub** in Airtable (you can find it in the top navigation or at airtable.com/builder-hub)
> 2. Click **Create new extension**
> 3. If prompted to choose an extension type, select **Interface**
> 4. You'll see a list of starter templates — choose one of the **Hello World** options (JavaScript or TypeScript)
> 5. Fill in the required fields — for the extension name, use **'[extension name from PRD]'**
> 6. Click **Create extension**
> 7. You'll land on a setup page — look for the `block init` command on that page. It contains your **block ID** (starts with `blk`). **Copy the full command** and paste it here.
>
> Don't close that setup page yet — it has useful information we'll reference."

Wait for the consultant to provide the block ID or the full `block init` command.

**Validate the block ID:** It should start with `blk` and be followed by alphanumeric characters. If the consultant pastes the full `block init` command, extract the block ID from it (the part after `NONE/` or `<org>/`).

If it looks wrong:
> "That doesn't look right — the block ID should start with 'blk' followed by letters and numbers, like `blk1234567890abc`. Can you double-check what's on the Builder Hub setup page?"

Store the block ID for use in the next step.

## Step 4: Initialize via Extension Manager App

Tell the consultant to use the Extension Manager app. The app will parse the block ID and directory name from the command automatically.

> "Got it. Now switch to the **Extension Manager app** and go to **Init Extension**:
>
> 1. Paste the full `block init` command from the Builder Hub page
> 2. Click **Initialize Extension**
>
> The app will set up the project and install dependencies for you. Let me know when it's done."

**Wait for the consultant to confirm before proceeding.** Do not skip ahead.

## Step 6: Stage Transition

After the consultant confirms the project is initialized and dependencies are installed:

1. **Update `status.md`:**
   ```
   - [x] Stage 3: Project Setup — completed [date]
     - Project directory: <project-directory-name>
     - Block ID: <block-id>
   ```

2. **Transition to the next stage:**
   > "Project setup is complete. Here's what we have:
   > - **Project directory:** `<project-directory-name>/`
   > - **Block ID:** `<block-id>`
   > - **SDK rules and Tailwind config** are ready for code generation
   >
   > Next step is **Code Generation** — I'll read the SDK rules from the project you just created and build the full extension from the PRD. Ready to continue?"

Do not auto-advance. Wait for the consultant to confirm.

---

## Command Reference

These commands are handled by the Extension Manager app. Listed here for reference only.

| Command | Purpose | Handled By |
|---------|---------|------------|
| `node --version` | Verify Node.js (v22+) | Setup Wizard |
| `npm install -g @airtable/blocks-cli` | Install CLI | Setup Wizard |
| `block set-api-key` | Register PAT | Setup Wizard |
| `block init NONE/<block-id> --template=<url> <name>` | Initialize project | Init Extension |
| `npm install --legacy-peer-deps` | Install dependencies | Init Extension |
| `block run` | Start dev server | Dev Server |
| `block release` | Publish extension | Publish |
