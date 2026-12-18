import bolt = require("@slack/bolt");
import dotenv = require("dotenv");
dotenv.config();
const app = new bolt.App({
  token: process.env.SLACK_BOT_TOKEN!,
  signingSecret: process.env.SLACK_SIGNING_SECRET!,
});
(async () => {
    app.event("member_joined_channel", async ({ event, client }) => {
        if (event.channel === process.env.CHANNEL_ID) {
            await client.chat.postMessage({
                channel: event.channel,
                text: `<@${event.user}> Welcome to the channel! 🎉`
            });
        }
    });
  await app.start(process.env.PORT || 3000);
  console.log("The bot is running!");
})();