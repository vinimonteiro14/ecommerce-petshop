const Service = require("./services.js");
const Product = require("../models/product.js");

class ProductService extends Service {
  constructor() {
    super(Product);
  }

  async findWithFilters(filters, limit = 10, page = 1) {
    const skip = (page - 1) * limit;
    const query = {};

    if (filters.category) {
      query.category = filters.category;
    }
    if (filters.type_animal) {
      query.type_animal = filters.type_animal;
    }

    if (filters.minPrice || filters.maxPrice) {
      query.price = {};
      if (filters.minPrice) query.price.$gte = filters.minPrice;
      if (filters.maxPrice) query.price.$lte = filters.maxPrice;
    }
    return this.model(query).skip(skip).limit(limit);
  }
}

module.exports = ProductService;
