const { Events } = require('discord.js');
const Logger = require('../utils/Logger');

module.exports = {
    name: Events.GuildMemberAdd,
    async execute(member, client) {
        const config = client.config;
        const autoRoleIds = config.roles.autoRoleIds;

        if (!autoRoleIds || autoRoleIds.length === 0) {
            Logger.warn(`No auto-roles configured for new member ${member.user.tag}.`);
            return;
        }

        try {
            // Add all configured auto-roles to the new member
            await member.roles.add(autoRoleIds, 'Automatic role assignment on join.');
            Logger.info(`Assigned auto-roles to new member: ${member.user.tag}`);

            // Optional: Send a welcome message
            // const welcomeChannel = member.guild.channels.cache.find(ch => ch.name === 'welcome');
            // if (welcomeChannel) {
            //     welcomeChannel.send(`Welcome to the server, ${member}! Check out the rules and get started!`);
            // }

        } catch (error) {
            Logger.error(`Failed to assign auto-roles to ${member.user.tag}: ${error.message}`);
        }
    },
};
