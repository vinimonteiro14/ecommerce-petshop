const Service = require("./services.js");
const Basket = require("../models/basket.js");
const Product = require("../models/product.js");

class basketService extends Service {
  constructor() {
    super(Basket);
  }

  async addBasket(userId, productId, quantity) {
    let basket = await this.model.findOne({ user: userId });

    if (!basket) {
      basket = await this.model.create({ user: userId, itens: [] });
    }

    const productIndex = basket.itens.findIndex(
      (item) => item.product.toString() === productId
    );

    if (productIndex > -1) {
      basket.itens[productIndex].quantity += quantity;
    } else {
      basket.itens.push({ product: productId, quantity });
    }

    return basket.save();
  }

  async reduceQuantity(userId, productId) {
    const basket = await this.model.findOne({ user: userId });
    if (!basket) {
      throw new Error("Basket has not been found");
    }
    const productIndex = basket.itens.findIndex(
      (item) => item.product.toString() === productId
    );
    if (productIndex === -1) {
      throw new Error("Product has not been found in your basket");
    }

    if (basket.itens[productIndex].quantity > 1) {
      basket.itens[productIndex].quantity -= 1;
    } else {
      basket.itens.splice(productIndex, 11);
    }
    return basket.save();
  }

  async cleanBasket(userId) {
    const basket = await this.model.findOne({ user: userId });
    if (!basket) {
      basket.itens = [];
      return basket.save();
    }
  }

  async removeBasket(userId, productId) {
    const basket = await this.model.findOne({ user: userId });
    if (!basket) {
      throw new Error("Basket has not been found");
    }

    basket.itens = basket.itens.filter(
      (item) => item.product.toString() !== productId
    );
    return basket;
  }
}

module.exports = basketService;
