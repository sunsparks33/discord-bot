const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const GamingAPI = require('../../modules/GamingAPI');

const gamingApi = new GamingAPI();

module.exports = {
    data: new SlashCommandBuilder()
        .setName('stats')
        .setDescription('Fetches a player\'s real-time game statistics.')
        .addStringOption(option =>
            option.setName('player_id')
                .setDescription('The in-game ID or username of the player')
                .setRequired(true)),
    async execute(interaction) {
        await interaction.deferReply();
        const playerId = interaction.options.getString('player_id');

        try {
            const stats = await gamingApi.getPlayerStats(playerId);

            const statsEmbed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle(`🎮 ${playerId}'s Game Stats`)
                .setDescription(`Real-time statistics for the **Players Community** game.`)
                .setThumbnail(interaction.user.displayAvatarURL())
                .addFields(
                    { name: 'Level', value: stats.level.toString(), inline: true },
                    { name: 'K/D Ratio', value: stats.kdr, inline: true },
                    { name: 'Win Rate', value: `${(stats.winRate * 100).toFixed(1)}%`, inline: true },
                    { name: 'Kills', value: stats.kills.toLocaleString(), inline: true },
                    { name: 'Deaths', value: stats.deaths.toLocaleString(), inline: true },
                    { name: 'Last Played', value: stats.lastPlayed, inline: true },
                )
                .setTimestamp()
                .setFooter({ text: 'Data provided by Gaming API' });

            await interaction.editReply({ embeds: [statsEmbed] });

        } catch (error) {
            await interaction.editReply({ content: error.message, ephemeral: true });
        }
    },
};
