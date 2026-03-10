const productsService = require("../services/products.service");

const getProducts = (req, res) => {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 5;
  const search = String(req.query.search || "");
  const result = productsService.getAllProducts(page, limit, search);

  return res.status(200).json({
    success: true,
    products: result.products,
    pagination: result.pagination,
  });
};

const getProduct = (req, res) => {
  const id = Number(req.params.id);
  const product = productsService.getProductById(id);

  if (!product) {
    return res.status(404).json({
      success: false,
      message: "Product not found",
    });
  }

  return res.status(200).json({
    success: true,
    product: product,
  });
};

const createProduct = (req, res) => {
  const { title, description, priority, status } = req.body;

  const newProduct = productsService.createProduct({
    title,
    description,
    priority,
    status,
  });
  return res.status(201).json({
    success: true,
    product: newProduct,
  });
};

const updateProduct = (req, res) => {
  const id = Number(req.params.id);
  const { title, description, priority, status } = req.body;

  const updatedProduct = productsService.updateProduct(id, {
    title,
    description,
    priority,
    status,
  });

  if (!updatedProduct) {
    return res
      .status(404)
      .json({ success: false, message: "Product not found" });
  }

  return res.status(200).json({ success: true, product: updatedProduct });
};


const removeProduct = (req, res) => {
  const id = Number(req.params.id);
  const deletedProduct = productsService.deleteProduct(id);

  if (!deletedProduct) {
    return res
      .status(404)
      .json({ success: false, message: "Product not found" });
  }

  return res
    .status(200)
    .json({
      success: true,
      message: "Product deleted",
      product: deletedProduct,
    });
};

module.exports = {
  getProducts,
  getProduct,
  createProduct,
  updateProduct,
  removeProduct,
};
