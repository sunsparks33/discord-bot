const { Events } = require('discord.js');
const Logger = require('../utils/Logger');

module.exports = {
  name: Events.ClientReady,
  once: true,
  execute(client) {
    Logger.success(`Ready! Logged in as ${client.user.tag}`);

    // Set status to DND
    client.user.setStatus('dnd');

    // Set activity
    client.user.setActivity('Players Community', { type: 1 }); // listening "Players Community"
  },
};
