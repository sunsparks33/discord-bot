const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const GamingAPI = require('../../modules/GamingAPI');

const gamingApi = new GamingAPI();

module.exports = {
    data: new SlashCommandBuilder()
        .setName('leaderboard')
        .setDescription('Displays the top players in the community.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const leaderboard = await gamingApi.getLeaderboard(10);
            let description = '';

            leaderboard.forEach((player, index) => {
                description += `**#${player.rank}** - **${player.username}** (Score: ${player.score.toLocaleString()} | KDR: ${player.kdr})\n`;
            });

            const leaderboardEmbed = new EmbedBuilder()
                .setColor(0xFFD700) // Gold color
                .setTitle('🏆 Community Leaderboard - Top 10')
                .setDescription(description)
                .setTimestamp()
                .setFooter({ text: 'Leaderboard data updated hourly' });

            await interaction.editReply({ embeds: [leaderboardEmbed] });

        } catch (error) {
            await interaction.editReply({ content: error.message, ephemeral: true });
        }
    },
};
