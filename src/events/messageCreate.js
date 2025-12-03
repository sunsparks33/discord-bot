const { Events } = require('discord.js');
const Moderation = require('../modules/Moderation');
const Logger = require('../utils/Logger');

module.exports = {
    name: 'messageCreate',
    async execute(message) {
        try {
            // ignore bots & system messages
            if (!message || message.author?.bot) return;

            // fetch partials safely
            if (message.partial) {
                try { await message.fetch(); } catch (err) { /* continue without fetch */ }
            }

            // SAFE: try common places where guild settings might be stored
            const client = message.client;
            let settings = {};
            if (client?.settings?.get) {
                settings = (message.guild ? client.settings.get(message.guild.id) : {}) || {};
            } else if (client?.settings && message.guild && client.settings[message.guild.id]) {
                settings = client.settings[message.guild.id] || {};
            } else if (client?.config) {
                settings = client.config || {};
            }

            // Default moderation object to avoid throws
            const moderation = settings.moderation || { enabled: false };

            // Example guard: only proceed if moderation enabled (adjust to your logic)
            if (!moderation.enabled) return;

            // 1. Auto-Moderation Check
            const keywords = config.moderation.autoModKeywords;
            if (Moderation.checkAutoMod(message.content, keywords)) {
                try {
                    await message.delete();
                    const response = await message.channel.send(`${message.author}, your message was deleted due to containing a prohibited word/phrase.`);
                    
                    // Log the action
                    Logger.info(`Auto-mod deleted a message from ${message.author.tag} in #${message.channel.name}.`);

                    // Optionally, delete the bot's response after a few seconds
                    setTimeout(() => response.delete().catch(e => Logger.error(`Could not delete auto-mod response: ${e.message}`)), 5000);

                    // Optionally, add a warning to the user
                    // Moderation.addWarning(message.author.id, "Auto-moderation violation");

                } catch (error) {
                    Logger.error(`Error during auto-moderation: ${error.message}`);
                }
            }
        } catch (err) {
            // never allow event handler to throw unhandled - log and continue
            console.error('[ERROR] messageCreate handler failed:', err);
        }
    },
};
