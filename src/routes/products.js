const { Router } = require("express");
const ProductController = require("../controllers/productController.js");
const auth = require("../middlewares/auth.js");

const router = Router();
const productController = new ProductController();

router.post("/", auth, (req, res, next) =>
  productController.createNew(req, res, next)
);

router.get("/", (req, res, next) => productController.getAll(req, res, next));
router.get("/filter", (req, res) =>
  productController.findWithFilters(req, res)
);

router.get("/:id", (req, res, next) =>
  productController.getOneById(req, res, next)
);

router.put("/:id", (req, res, next) =>
  productController.update(req, res, next)
);

router.delete("/:id", (req, res, next) =>
  productController.delete(req, res, next)
);

module.exports = router;
