const Service = require("./services.js");
const Order = require("../models/order.js");
const BasketService = require("../services/basketService.js");
const Product = require("../models/product.js");

const basketService = new BasketService();

class OrderService extends Service {
  constructor() {
    super(Order);
  }

  async createOrder(userId) {
    const basket = await basketService.getBasket(userId);
    if (!basket || basket.itens.length === 0) {
      throw new Error("empty Basket");
    }

    let totalValue = 0;
    const orderItens = [];

    for (const item of basket.items) {
      const product = await Product.findById(item.product);
      if (!product || product.stock < item.quantity) {
        throw new Error(
          `Stock is insufficient for this product: ${product.name}`
        );
      }

      product.stock -= item.quantity;
      await product.save();

      orderItens.push({
        product: item.product,
        quantity: item.quantity,
        unitPrice: item.price,
      });

      totalValue += item.quantity * product.price;
    }

    const newOrder = await this.model.create({
      user: userId,
      itens: orderItens,
      totalValue: totalValue,
      status: "processing",
    });

    basket.itens = [];
    await basket.save();

    return newOrder;
  }
}

module.exports = OrderService;
