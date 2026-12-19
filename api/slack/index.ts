import { App, subtype } from "@slack/bolt";
import { VercelReceiver } from "@vercel/slack-bolt";
import "dotenv/config";

const receiver = new VercelReceiver();

const app = new App({
  token: process.env.SLACK_BOT_TOKEN!,
  signingSecret: process.env.SLACK_SIGNING_SECRET!,
  receiver,
  deferInitialization: true,
});

// 1. Welcome new members when they join the target channel
app.event("member_joined_channel", async ({ event, client }) => {
  if (event.channel === process.env.CHANNEL_ID) {
    await client.chat.postMessage({
      channel: event.channel,
      text: `<@${event.user}> Welcome to the channel! 🎉`,
    });
  }
});

// 2. Reply to messages containing the 👋 emoji
app.message(":wave:", async ({ message, say }) => {
  if (
    message.subtype === undefined ||
    message.subtype === "bot_message" ||
    message.subtype === "file_share" ||
    message.subtype === "thread_broadcast"
  ) {
    await say(`Hello, <@${message.user}>!`);
  }
});

// 3. Reply to greetings using RegExp (case-insensitive)
app.message(/^(hi|hello|hey)\b/i, async ({ context, say }) => {
  const greeting = context.matches?.[0] ?? "Hey";
  await say(`${greeting}, how are you?`);
});

// 4. Log whenever a user edits a message
app.message(subtype("message_changed"), async ({ event, logger }) => {
  if (
    event.subtype === "message_changed" &&
    !event.message.subtype &&
    !event.previous_message.subtype
  ) {
    logger.info(
      `User ${event.message.user} changed their message from "${event.previous_message.text}" to "${event.message.text}"`
    );
  }
});

export default async function handler(
  request: any,
  response: any
): Promise<void> {
  await app.init();
  await receiver.start(request, response);
}