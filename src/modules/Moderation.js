const Logger = require('../utils/Logger');

// In a production environment, this data would be stored in a database (e.g., MongoDB)
const userWarnings = new Map();
const userBlacklist = new Set();

class Moderation {
    /**
     * Adds a warning to a user.
     * @param {string} userId - The ID of the user to warn.
     * @param {string} reason - The reason for the warning.
     * @returns {number} The new warning count.
     */
    static addWarning(userId, reason) {
        const currentWarnings = userWarnings.get(userId) || [];
        currentWarnings.push({ timestamp: new Date(), reason });
        userWarnings.set(userId, currentWarnings);
        Logger.info(`User ${userId} warned. Reason: ${reason}. Total warnings: ${currentWarnings.length}`);
        return currentWarnings.length;
    }

    /**
     * Gets the warning count for a user.
     * @param {string} userId - The ID of the user.
     * @returns {number} The number of warnings.
     */
    static getWarningCount(userId) {
        return (userWarnings.get(userId) || []).length;
    }

    /**
     * Blacklists a user.
     * @param {string} userId - The ID of the user to blacklist.
     */
    static blacklistUser(userId) {
        userBlacklist.add(userId);
        Logger.warn(`User ${userId} has been blacklisted.`);
    }

    /**
     * Checks if a user is blacklisted.
     * @param {string} userId - The ID of the user.
     * @returns {boolean} True if the user is blacklisted, false otherwise.
     */
    static isBlacklisted(userId) {
        return userBlacklist.has(userId);
    }

    /**
     * Performs auto-moderation check on a message content.
     * @param {string} content - The message content.
     * @param {Array<string>} keywords - The list of keywords to check against.
     * @returns {boolean} True if the message violates auto-mod rules, false otherwise.
     */
    static checkAutoMod(content, keywords) {
        const lowerContent = content.toLowerCase();
        return keywords.some(keyword => lowerContent.includes(keyword));
    }
}

module.exports = Moderation;
