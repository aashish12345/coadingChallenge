const express = require("express");
const productsController = require("../controllers/products.controller");
const {
  validate,
  validateProductPayload,
  validateIdParam,
} = require("../utills/validation");

const router = express.Router();

router.get("/GetAllProducts", productsController.getProducts);
router.get(
  "/getProduct/:id",
  validate(validateIdParam),
  productsController.getProduct,
);
router.post(
  "/createProduct",
  validate(validateProductPayload(false)),
  productsController.createProduct,
);
router.put(
  "/updateProduct/:id",
  validate(validateIdParam),
  validate(validateProductPayload(true)),
  productsController.updateProduct,
);
router.delete(
  "/deleteProduct/:id",
  validate(validateIdParam),
  productsController.removeProduct,
);

module.exports = router;
