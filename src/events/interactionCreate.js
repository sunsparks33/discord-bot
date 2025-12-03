const { Events } = require('discord.js');
const Logger = require('../utils/Logger');

module.exports = {
    name: 'interactionCreate',
    async execute(interaction) {
        try {
            if (!interaction.isChatInputCommand()) return;

            const { client } = interaction;
            const cmd = client.commands?.get(interaction.commandName);
            if (!cmd) {
                console.warn(`[WARN] No command registered for ${interaction.commandName}`);
                return interaction.reply({ content: 'Command not found (not registered).', ephemeral: true }).catch(()=>{});
            }

            await cmd.execute(interaction);
        } catch (err) {
            console.error('[ERROR] interactionCreate handler:', err);
            if (interaction.replied || interaction.deferred) {
                try { await interaction.followUp({ content: 'There was an error while executing this command.', ephemeral: true }); } catch {}
            } else {
                try { await interaction.reply({ content: 'There was an error while executing this command.', ephemeral: true }); } catch {}
            }
        }
    },
};
