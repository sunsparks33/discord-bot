const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const Moderation = require('../../modules/Moderation');
const config = require('../../../config/config.json');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('warn')
        .setDescription('Warns a user and tracks the warning count.')
        .addUserOption(option =>
            option.setName('target')
                .setDescription('The user to warn')
                .setRequired(true))
        .addStringOption(option =>
            option.setName('reason')
                .setDescription('The reason for the warning')
                .setRequired(true))
        .setDefaultMemberPermissions(PermissionFlagsBits.KickMembers), // Only users with Kick permission can use this
    async execute(interaction) {
        const targetUser = interaction.options.getUser('target');
        const reason = interaction.options.getString('reason');
        const member = interaction.guild.members.cache.get(targetUser.id);

        if (!member) {
            return interaction.reply({ content: 'Could not find that member in the server.', ephemeral: true });
        }

        const newCount = Moderation.addWarning(targetUser.id, reason);

        let response = `**${targetUser.tag}** has been warned. (Warning #${newCount})\nReason: *${reason}*`;

        if (newCount >= config.moderation.warningLimit) {
            // In a real bot, you would perform an action like kicking or banning here.
            response += `\n**⚠️ Warning Limit Reached!** This user should be reviewed for a potential kick/ban.`;
        }

        // Send a message to the moderation log channel (if configured)
        const logChannel = interaction.guild.channels.cache.get(config.moderation.logChannelId);
        if (logChannel) {
            logChannel.send(`**[WARN]** ${targetUser.tag} warned by ${interaction.user.tag}. Total warnings: ${newCount}. Reason: ${reason}`);
        }

        await interaction.reply({ content: response, ephemeral: false });
    },
};
