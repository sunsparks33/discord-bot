const fs = require('fs');
const path = require('path');
const { REST, Routes } = require('discord.js');
require('dotenv').config();

const token = process.env.DISCORD_TOKEN;
const clientId = process.env.CLIENT_ID;
const guildId = process.env.GUILD_ID;

if (!token || !clientId) {
    console.error('Missing DISCORD_TOKEN or CLIENT_ID in environment.');
    process.exit(1);
}

const commands = [];
const commandsPath = path.join(__dirname, '..', 'commands');
if (fs.existsSync(commandsPath)) {
    const files = fs.readdirSync(commandsPath).filter(f => f.endsWith('.js'));
    for (const file of files) {
        const cmd = require(path.join(commandsPath, file));
        if (cmd?.data?.toJSON) commands.push(cmd.data.toJSON());
        else console.warn(`[WARN] Skipping ${file} — no data.toJSON()`);
    }
}

const rest = new REST({ version: '10' }).setToken(token);

(async () => {
    try {
        console.log(`[INFO] Started refreshing ${commands.length} application (/) commands.`);
        const route = guildId ? Routes.applicationGuildCommands(clientId, guildId) : Routes.applicationCommands(clientId);
        await rest.put(route, { body: commands });
        console.log('[INFO] Successfully reloaded application (/) commands.');
    } catch (err) {
        console.error('[ERROR] Failed to deploy commands:', err);
        process.exit(1);
    }
})();