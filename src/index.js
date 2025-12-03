require('dotenv').config(); // <--- ADD THIS LINE
const fs = require('fs');
const path = require('path');
const { Client, GatewayIntentBits, Partials, Collection } = require('discord.js');
const config = require('../config/config.json');
const Logger = require('./utils/Logger');

// Initialize the Discord Client
const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.GuildMessageReactions,
        // remove privileged intents if you didn't enable them
    ],
    partials: [Partials.Message, Partials.Channel, Partials.Reaction, Partials.GuildMember],
});

client.commands = new Collection();

/**
 * Loads all commands from the commands directory.
 * Commands are expected to be in subdirectories (e.g., commands/mod/warn.js)
 */
function loadCommands() {
    const commandsPath = path.join(__dirname, 'commands');
    const commandFolders = fs.readdirSync(commandsPath);

    for (const folder of commandFolders) {
        const folderPath = path.join(commandsPath, folder);
        const commandFiles = fs.readdirSync(folderPath).filter(file => file.endsWith('.js'));

        for (const file of commandFiles) {
            const filePath = path.join(folderPath, file);
            const command = require(filePath);
            if ('data' in command && 'execute' in command) {
                client.commands.set(command.data.name, command);
                Logger.info(`Loaded command: ${command.data.name}`);
            } else {
                Logger.warn(`The command at ${filePath} is missing a required "data" or "execute" property.`);
            }
        }
    }
}

/**
 * Loads all events from the events directory.
 * Events are expected to be in the events directory (e.g., events/ready.js)
 */
function loadEvents() {
    const eventsPath = path.join(__dirname, 'events');
    const eventFiles = fs.readdirSync(eventsPath).filter(file => file.endsWith('.js'));

    for (const file of eventFiles) {
        const filePath = path.join(eventsPath, file);
        const event = require(filePath);
        if (event.name) {
            if (event.once) {
                client.once(event.name, (...args) => event.execute(...args, client));
            } else {
                client.on(event.name, (...args) => event.execute(...args, client));
            }
            Logger.info(`Loaded event: ${event.name}`);
        } else {
            Logger.warn(`The event at ${filePath} is missing a required "name" property.`);
        }
    }
}

// Load commands and events
loadCommands();
loadEvents();

// Log in to Discord with your client's token
const token = process.env.DISCORD_TOKEN;
if (!token || token === "YOUR_BOT_TOKEN_HERE") {
    Logger.error("DISCORD_TOKEN is not set in the .env file. Please set it before running the bot.");
    process.exit(1);
}

client.login(token);

// friendly guidance if Discord rejects the connection due to privileged intents
process.on('unhandledRejection', (err) => {
    if (err && err.message && err.message.includes('Used disallowed intents')) {
        console.error('ERROR: Bot tried to use privileged intents that are not enabled.');
        console.error('Open https://discord.com/developers -> Your Application -> Bot -> Privileged Gateway Intents');
        console.error('Enable "SERVER MEMBERS INTENT" and/or "MESSAGE CONTENT INTENT" as required, then restart the bot.');
        console.error(err);
        process.exit(1);
    }
    console.error(err);
});

// Global error listeners so the process doesn't crash silently
client.on('error', (err) => { console.error('[CLIENT ERROR]', err); });
client.on('shardError', (err) => { console.error('[SHARD ERROR]', err); });

process.on('unhandledRejection', (reason) => {
    console.error('[UNHANDLED REJECTION]', reason);
});
process.on('uncaughtException', (err) => {
    console.error('[UNCAUGHT EXCEPTION]', err);
});
process.on('uncaughtExceptionMonitor', (err) => {
    console.error('[UNC.L MONITOR]', err);
});
