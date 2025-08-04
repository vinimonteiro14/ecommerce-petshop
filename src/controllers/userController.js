const Controller = require("./controller.js");
const UserService = require("../services/userService.js");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

const userService = new UserService();

class UserController extends Controller {
  constructor() {
    super(userService);
  }

  async login(req, res) {
    const { email, password } = req.body;
    try {
      const user = await userService.model
        .findOne({ email })
        .select("+password");
      if (!user) {
        return res.status(401).json({ message: " Invalid details" });
      }
      const validPassword = await user.comparePassword(password);
      if (!validPassword) {
        return res.status(401).json({ message: "Invalid details" });
      }

      const token = jwt.sign(
        {
          id: user._id,
        },
        process.env.JWT_SECRET,
        { expiresIn: "1h" }
      );

      return res.status(200).json({ token });
    } catch (error) {
      return res.status(500).json({ message: "Server error." });
    }
  }
}

module.exports = UserController;
