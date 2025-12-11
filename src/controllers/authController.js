const authService = require('../services/authService');

module.exports = {
  login: (user) => {
    if (!user || !user.username) return { ok: false, error: "Invalid input" };
    return authService.authenticate(user.username, user.password);
  }
};