# Slack Welcome Bot

A serverless Slack bot built with TypeScript and the Bolt for JavaScript framework, deployed on Vercel. It automates member onboarding and adds interactive responses and moderation logging to a Slack workspace.

## Live Demo

Test the bot in action in our Slack channel:
👉 **[Try the Welcome Bot in Slack](https://hackclub.enterprise.slack.com/archives/C0CTVKXCM29)**

## What It Does

* **Automated Member Welcomes:** Detects when a new user joins the configured channel (`member_joined_channel`) and posts a personalized welcome message tagging them.
* **Wave Emoji Responder:** Listens for messages containing the `:wave:` (👋) emoji and replies with a greeting tagging the sender.
* **Greeting Detection:** Uses a case-insensitive regular expression to catch messages starting with `hi`, `hello`, or `hey` and responds conversationally.
* **Message Edit Logging:** Tracks edited messages (`message_changed`) and logs the user, original message text, and updated text for visibility.

## Built With

* **[TypeScript](https://www.typescriptlang.org/)** – Strongly typed JavaScript for the bot logic and serverless handler
* **[Node.js](https://nodejs.org/)** – JavaScript runtime environment
* **[@slack/bolt](https://docs.slack.dev/tools/bolt-js/)** – Official Slack framework for listening to events and messages
* **[@vercel/slack-bolt](https://www.npmjs.com/package/@vercel/slack-bolt)** – Serverless receiver adapter for running Bolt on Vercel
* **[Vercel](https://vercel.com/)** – Serverless hosting and endpoint routing (`/slack/events` → `/api/slack/events`)
* **[dotenv](https://www.npmjs.com/package/dotenv)** – Environment variable management for local development

## Environment Variables

To run this project, configure the following variables in `.env` (for local development) and in your Vercel Project Settings (for production):

| Variable | Description |
| :--- | :--- |
| `SLACK_BOT_TOKEN` | Bot User OAuth Token (`xoxb-...`) |
| `SLACK_SIGNING_SECRET` | Signing secret from Slack App Basic Information |
| `CHANNEL_ID` | Target Slack channel ID for welcome messages |
