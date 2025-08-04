const Controller = require("./controller.js");
const OrderService = require("../services/orderService.js");

const orderService = new OrderService();

class OrderController extends Controller {
  constructor() {
    super(orderService);
  }

  async createOrder(req, res) {
    const userId = req.userData.userId;

    try {
      const newOrder = await this.service.createOrder(userId);
      res.status(201).json(newOrder);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }

  async listOrders(req, res) {
    const userId = req.userData.userId;
    try {
      const orders = await this.service.model
        .find({ user: userId })
        .populate("itens.product");
      res.status(200).json(orders);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }
}

module.exports = OrderController;
