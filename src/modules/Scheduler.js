const Logger = require('../utils/Logger');

// In a production environment, this would use a persistent database and a job scheduler (like node-schedule)
// For this template, we use an in-memory array and a simple setTimeout for demonstration.
const scheduledEvents = [];

class Scheduler {
    /**
     * Schedules a new event and sets a reminder.
     * @param {string} eventName - The name of the event.
     * @param {Date} startTime - The start time of the event.
     * @param {string} channelId - The channel to send the reminder to.
     * @param {string} guildId - The guild ID.
     * @param {Client} client - The Discord client instance.
     */
    static scheduleEvent(eventName, startTime, channelId, guildId, client) {
        const event = {
            id: Date.now(),
            name: eventName,
            startTime: startTime,
            channelId: channelId,
            guildId: guildId,
            reminderSent: false
        };
        scheduledEvents.push(event);
        Logger.info(`Scheduled event: "${eventName}" for ${startTime.toISOString()}`);

        // Set a reminder 15 minutes before the event
        const reminderTime = new Date(startTime.getTime() - 15 * 60 * 1000);
        const timeUntilReminder = reminderTime.getTime() - Date.now();

        if (timeUntilReminder > 0) {
            setTimeout(() => {
                Scheduler.sendReminder(event, client);
            }, timeUntilReminder);
        } else {
            Logger.warn(`Event "${eventName}" is scheduled in the past or too soon for a 15-minute reminder.`);
        }
    }

    /**
     * Sends the event reminder to the specified channel.
     * @param {object} event - The event object.
     * @param {Client} client - The Discord client instance.
     */
    static async sendReminder(event, client) {
        if (event.reminderSent) return;

        try {
            const guild = client.guilds.cache.get(event.guildId);
            if (!guild) return Logger.error(`Guild not found for event ${event.name}`);

            const channel = guild.channels.cache.get(event.channelId);
            if (!channel) return Logger.error(`Channel not found for event ${event.name}`);

            await channel.send(`📢 **REMINDER:** The event **"${event.name}"** is starting in 15 minutes! Be ready!`);
            event.reminderSent = true;
            Logger.success(`Reminder sent for event: ${event.name}`);

            // Remove event after it has passed (e.g., 1 hour after start time)
            setTimeout(() => {
                const index = scheduledEvents.findIndex(e => e.id === event.id);
                if (index !== -1) {
                    scheduledEvents.splice(index, 1);
                    Logger.info(`Removed completed event: ${event.name}`);
                }
            }, 60 * 60 * 1000);

        } catch (error) {
            Logger.error(`Failed to send reminder for event ${event.name}: ${error.message}`);
        }
    }
}

module.exports = Scheduler;
