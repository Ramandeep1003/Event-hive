// RBAC guard. Higher-order function: returns middleware that only lets given roles through.
// Usage: roleMiddleware("organiser") or roleMiddleware("organiser", "admin")
const roleMiddleware = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ message: "Access denied: insufficient role" });
    }
    next();
  };
};

module.exports = roleMiddleware;