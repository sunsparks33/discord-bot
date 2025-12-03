const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const Scheduler = require('../../modules/Scheduler');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('schedule')
        .setDescription('Schedules a community event with a 15-minute reminder.')
        .addStringOption(option =>
            option.setName('name')
                .setDescription('The name of the event (e.g., Weekly Scrims)')
                .setRequired(true))
        .addStringOption(option =>
            option.setName('time')
                .setDescription('The start time of the event (e.g., 2025-12-25T19:00:00)')
                .setRequired(true))
        .addChannelOption(option =>
            option.setName('channel')
                .setDescription('The channel to send the reminder in')
                .setRequired(true))
        .setDefaultMemberPermissions(PermissionFlagsBits.ManageEvents),
    async execute(interaction) {
        const eventName = interaction.options.getString('name');
        const timeString = interaction.options.getString('time');
        const channel = interaction.options.getChannel('channel');

        const startTime = new Date(timeString);

        if (isNaN(startTime.getTime())) {
            return interaction.reply({ content: 'Invalid time format. Please use a valid ISO 8601 format (e.g., YYYY-MM-DDTHH:MM:SS).', ephemeral: true });
        }

        if (startTime.getTime() < Date.now()) {
            return interaction.reply({ content: 'The event time must be in the future.', ephemeral: true });
        }

        Scheduler.scheduleEvent(eventName, startTime, channel.id, interaction.guildId, interaction.client);

        await interaction.reply({
            content: `Event **"${eventName}"** has been scheduled for **${startTime.toUTCString()}** in ${channel}. A reminder will be sent 15 minutes prior.`,
            ephemeral: false
        });
    },
};
