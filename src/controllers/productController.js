const Controller = require("./controller.js");
const ProductService = require("../services/productService.js");

const productService = new ProductService();

class ProductController extends Controller {
  constructor() {
    super(productService);
  }

  async findWithFilters(req, res) {
    const {
      category,
      type_animal,
      minPrice,
      maxPrice,
      limit = 10,
      page = 1,
    } = req.query;
    const filters = { category, type_animal, minPrice, maxPrice };
    try {
      const products = await this.service.findWithFilters(
        filters,
        parseInt(limit),
        parseInt(page)
      );
      res.status(200).json(products);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }
}

module.exports = ProductController;
