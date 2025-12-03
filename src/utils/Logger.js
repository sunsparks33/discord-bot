const chalk = (() => {
    try {
        // Support both CJS chalk (v4) and ESM default export (chalk v5 when imported via require)
        const c = require('chalk');
        return c && c.default ? c.default : c;
    } catch (e) {
        // Fallback no-op colors if chalk isn't available
        return {
            blue: (s) => s,
            yellow: (s) => s,
            red: (s) => s,
            green: (s) => s,
        };
    }
})();

class Logger {
    static _format(message) {
        if (message instanceof Error) return message.stack || message.message;
        if (typeof message === "object") {
            try { return JSON.stringify(message); } catch (e) { return String(message); }
        }
        return String(message);
    }

    static info(message) {
        console.log(
            chalk.blue('[INFO] ') + `${new Date().toLocaleTimeString()}: ${this._format(message)}`
        );
    }

    static warn(message) {
        console.log(
            chalk.yellow('[WARN] ') + `${new Date().toLocaleTimeString()}: ${this._format(message)}`
        );
    }

    static error(message) {
        console.error(
            chalk.red('[ERROR] ') + `${new Date().toLocaleTimeString()}: ${this._format(message)}`
        );
    }

    static success(message) {
        console.log(
            chalk.green('[SUCCESS] ') + `${new Date().toLocaleTimeString()}: ${this._format(message)}`
        );
    }
}

module.exports = Logger;