const axios = require('axios');
const config = require('../../config/config.json');
const Logger = require('../utils/Logger');

class GamingAPI {
    constructor() {
        this.baseUrl = config.gaming.apiBaseUrl;
        this.apiKey = config.gaming.apiKey;
        this.client = axios.create({
            baseURL: this.baseUrl,
            headers: {
                'Authorization': `Bearer ${this.apiKey}`,
                'Content-Type': 'application/json',
            },
        });
    }

    /**
     * Fetches a player's statistics from the external gaming API.
     * @param {string} playerId - The in-game ID or username of the player.
     * @returns {Promise<object>} The player stats object.
     */
    async getPlayerStats(playerId) {
        try {
            // Placeholder for a real API call
            // const response = await this.client.get(`/players/${playerId}/stats`);
            // return response.data;

            // Mock data for demonstration
            Logger.info(`Fetching mock stats for player: ${playerId}`);
            await new Promise(resolve => setTimeout(resolve, 500)); // Simulate network delay
            return {
                playerId: playerId,
                level: Math.floor(Math.random() * 100) + 1,
                kills: Math.floor(Math.random() * 5000),
                deaths: Math.floor(Math.random() * 3000),
                kdr: (Math.random() * 2.5 + 0.5).toFixed(2),
                winRate: (Math.random() * 0.4 + 0.5).toFixed(2),
                lastPlayed: new Date().toISOString().split('T')[0]
            };
        } catch (error) {
            Logger.error(`Error fetching stats for ${playerId}: ${error.message}`);
            throw new Error('Failed to connect to the Gaming API or retrieve stats.');
        }
    }

    /**
     * Fetches the top players for a leaderboard.
     * @param {number} limit - The number of players to retrieve.
     * @returns {Promise<Array<object>>} A list of top players.
     */
    async getLeaderboard(limit = 10) {
        try {
            // Placeholder for a real API call
            // const response = await this.client.get(`/leaderboard?limit=${limit}`);
            // return response.data;

            // Mock data for demonstration
            Logger.info(`Fetching mock leaderboard (Top ${limit})`);
            const mockLeaderboard = [];
            for (let i = 1; i <= limit; i++) {
                mockLeaderboard.push({
                    rank: i,
                    username: `Player${1000 + i}`,
                    score: 10000 - (i * 500) + Math.floor(Math.random() * 100),
                    kdr: (Math.random() * 2.5 + 0.5).toFixed(2)
                });
            }
            return mockLeaderboard;
        } catch (error) {
            Logger.error(`Error fetching leaderboard: ${error.message}`);
            throw new Error('Failed to connect to the Gaming API or retrieve leaderboard.');
        }
    }
}

module.exports = GamingAPI;
