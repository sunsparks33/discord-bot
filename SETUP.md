# Setup and Deployment Guide for Players Community Discord Bot

This guide provides step-by-step instructions for setting up, configuring, and deploying the **Players Community Discord Bot**.

## 1. Prerequisites

Before starting, ensure you have the following:

1.  **Node.js (v18 or higher):** Required to run the bot.
2.  **Git:** For cloning the project repository.
3.  **Discord Bot Application:**
    *   A Discord Application created on the [Discord Developer Portal](https://discord.com/developers/applications).
    *   The **Bot Token** (Keep this secret!).
    *   The **Client ID** (Application ID).
    *   Ensure all necessary **Privileged Gateway Intents** (Server Members, Message Content, Presence) are enabled in the Bot tab of your application settings.

## 2. Project Setup

### Step 2.1: Clone the Repository

Simulate cloning the repository (replace with your actual clone command):

```bash
# Clone the project (if hosted on GitHub)
git clone <your-repo-url>
cd players-community-discord-bot
```

### Step 2.2: Install Dependencies

Navigate to the project directory and install the required Node.js packages:

```bash
pnpm install
# or npm install
```

## 3. Configuration

You need to configure two files: `.env` for sensitive data and `config/config.json` for general settings.

### Step 3.1: Configure Environment Variables (`.env`)

Open the `.env` file and replace the placeholder values with your actual data.

```
# Discord Bot Token (REQUIRED)
DISCORD_TOKEN="YOUR_BOT_TOKEN_HERE"

# Discord Bot Client ID (REQUIRED for slash command deployment)
CLIENT_ID="YOUR_BOT_CLIENT_ID_HERE"

# Database Connection String (Optional, for future persistent storage)
MONGO_URI="mongodb://localhost:27017/players_community_bot"
```

### Step 3.2: Configure General Settings (`config/config.json`)

Open `config/config.json` and update the IDs to match your Discord server's setup.

| Setting | Description | Example Value |
| :--- | :--- | :--- |
| `prefix` | Legacy command prefix (currently unused, but good practice). | `!` |
| `moderation.logChannelId` | The ID of the channel where moderation actions (warnings, auto-mod logs) will be sent. | `123456789012345678` |
| `moderation.warningLimit` | The number of warnings a user can receive before a manual review is recommended. | `3` |
| `moderation.autoModKeywords` | A list of keywords that will trigger the auto-moderation system. | `["swear", "spam", "link"]` |
| `roles.autoRoleIds` | A list of Role IDs to automatically assign to new members upon joining. | `["111111111111111111", "222222222222222222"]` |
| `gaming.apiBaseUrl` | The base URL for your external gaming API. | `https://api.example-game.com/v1` |
| `gaming.apiKey` | The API key for your external gaming API. | `YOUR_GAMING_API_KEY_HERE` |

## 4. Deployment and Running

### Step 4.1: Deploy Slash Commands

Discord slash commands (`/warn`, `/stats`, `/schedule`, etc.) must be registered with Discord's API. Run the following script:

```bash
pnpm run deploy
# or npm run deploy
```

This script uses the `CLIENT_ID` from your `.env` file to register all commands globally. You should see a success message in the console.

### Step 4.2: Start the Bot

Once the commands are deployed, you can start the bot:

```bash
pnpm start
# or npm start
```

The bot should connect to Discord, and you will see a success message: `[SUCCESS] Ready! Logged in as <BotName>#<Tag>`.

## 5. Management

*   **Stopping the Bot:** Press `Ctrl+C` in the terminal where the bot is running.
*   **Restarting the Bot:** Run `pnpm start` again.
*   **Development Mode:** Use `pnpm run dev` (requires `nodemon`) for automatic restarts when code changes are detected.
*   **Updating Commands:** If you add or change a command, you must re-run `pnpm run deploy`.
