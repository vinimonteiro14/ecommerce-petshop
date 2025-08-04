const Service = require("./services.js");
const User = require("../models/user.js");

class UserService extends Service {
  constructor() {
    super(User);
  }
}

module.exports = UserService;
