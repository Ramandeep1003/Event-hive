const webpush = require("web-push");
const logger = require("../utils/logger");

// SINGLETON PATTERN
// We configure web-push once and export a single shared instance.
// Whoever imports this gets the SAME object — one notification manager for the whole app.
class NotificationService {
  constructor() {
    if (NotificationService.instance) {
      return NotificationService.instance; // enforce single instance
    }
    // Configure VAPID once
    if (process.env.VAPID_PUBLIC_KEY && process.env.VAPID_PRIVATE_KEY) {
      webpush.setVapidDetails(
        process.env.VAPID_SUBJECT,
        process.env.VAPID_PUBLIC_KEY,
        process.env.VAPID_PRIVATE_KEY
      );
    }
    NotificationService.instance = this;
  }

  // Send a push message to one subscription.
  async send(subscription, payload) {
    if (!subscription) return;
    try {
      await webpush.sendNotification(subscription, JSON.stringify(payload));
      logger.info(`Push sent: ${payload.title}`);
    } catch (error) {
      logger.error(`Push failed: ${error.message}`);
    }
  }
}

// Export the single instance, not the class.
module.exports = new NotificationService();