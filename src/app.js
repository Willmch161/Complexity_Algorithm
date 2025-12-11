const authController = require('./controllers/authController');

console.log("App started");
const result = authController.login({ username: "liam", password: "pass" });
console.log(result);