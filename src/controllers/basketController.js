const Controller = require("./controller.js");
const BasketService = require("../services/basketService.js");

const basketService = new BasketService();

class BasketController extends Controller {
  constructor() {
    super(basketService);
  }

  async add(req, res) {
    const { productId, quantity } = req.body;
    const userId = req.userData.userId;

    try {
      const basket = await this.service.addToBasket(
        userId,
        productId,
        quantity
      );
      res.status(200).json(basket);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }

  async reduce(req, res) {
    const { productId } = req.body;
    const userId = req.userData.userId;

    try {
      const basket = await this.model.service.reduceQuantity(userId, productId);
      res.status(200).json(basket);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }

  async clean(req, res) {
    const userId = req.userData.userId;

    try {
      const basket = await this.model.service.cleanBasket(userId);
      res.status(200).json(basket);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }
  async remove(req, res) {
    const { productId } = req.body;
    const userId = req.userData.userId;

    try {
      const basket = await this.service.removeBasket(userId, productId);
      res.status(200).json(basket);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }

  async get(req, res) {
    const userId = req.userData.userId;

    try {
      const basket = await this.service.getBasket(userId);
      res.status(200).json(basket);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }
}

module.exports = BasketController;
