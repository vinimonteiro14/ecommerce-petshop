const { Router } = require("express");
const BasketController = require("../controllers/basketController.js");
const auth = require("../middlewares/auth.js");

const router = Router();
const basketController = new BasketController();

router.post("/add", auth, (req, res) => basketController.add(req, res));
router.post("/remove", auth, (req, res) => basketController.remove(req, res));
router.get("/", auth, (req, res) => basketController.get(req, res));
router.post("/reduce", auth, (req, res) => basketController.reduce(req, res));
router.post("/clean", auth, (req, res) => basketController.clean(req, res));

module.exports = router;
