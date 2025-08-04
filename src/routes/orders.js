const { Router } = require("express");
const OrderController = require("../controllers/orderController.js");
const auth = require("../middlewares/auth.js");

const router = Router();
const orderController = new OrderController();

router.post("/", auth, (req, res) => orderController.createNew(req, res));
router.get("/", auth, (req, res) => orderController.listOrders(req, res));

module.exports = router;
