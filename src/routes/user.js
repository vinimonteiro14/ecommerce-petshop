const { Router } = require("express");
const UserController = require("../controllers/userController.js");

const router = Router();
const userController = new UserController();

router.post("/", (req, res, next) => userController.createNew(req, res, next));
router.get("/", (req, res, next) => userController.getAll(req, res, next));
router.get("/:id", (req, res, next) =>
  userController.getOneById(req, res, next)
);
router.put("/:id", (req, res, next) => userController.update(req, res, next));
router.delete("/:id", (req, res, next) =>
  userController.delete(req, res, next)
);
router.post("/login", (req, res) => userController.login(req, res));

module.exports = router;
