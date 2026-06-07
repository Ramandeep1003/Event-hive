// FACTORY PATTERN
// One place that builds a user object based on role, applying role-specific defaults.
// Controllers don't need to know the rules for each role — they just ask the factory.
const ROLES = ["attendee", "organiser", "admin"];

const userFactory = {
  create({ name, email, password, role = "attendee" }) {
    if (!ROLES.includes(role)) {
      throw new Error(`Invalid role: ${role}`);
    }
    // Example of role-specific shaping you can extend later:
    const base = { name, email, password, role };
    if (role === "admin") {
      base.permissions = ["manage_users", "manage_events", "manage_venues"];
    }
    return base;
  },
};

module.exports = userFactory;