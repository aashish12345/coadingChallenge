let products = [
  {
    id: 1,
    title: "Notebook",
    description: "Stationery item for writing and note-taking",
    priority: 120,
    status: true,
  },
  {
    id: 2,
    title: "Headphones",
    description: "Electronics item for listening to audio",
    priority: 2450,
    status: true,
  },
  {
    id: 3,
    title: "Water Bottle",
    description: "Home item for storing and drinking water",
    priority: 350,
    status: false,
  },
  {
    id: 4,
    title: "Aashish1",
    description: "Electronics item for listening to audio",
    priority: 2450,
    status: true,
  },
  {
    id: 5,
    title: "Aashish2",
    description: "Home item for storing and drinking water",
    priority: 350,
    status: false,
  },
  {
    id: 6,
    title: "Aashish6",
    description: "Home item for storing and drinking water",
    priority: 350,
    status: false,
  },
  {
    id: 7,
    title: "Aashish7",
    description: "Home item for storing and drinking water",
    priority: 350,
    status: false,
  },
    {
    id: 8,
    title: "Aashish8",
    description: "Home item for storing and drinking water",
    priority: 350,
    status: false
  },  
    {
    id: 9,
    title: "Aashish9",
    description: "Home item for storing and drinking water",
    priority: 350,
    status: false,
  },
    {
    id: 10,
    title: "Aashish10",
    description: "Home item for storing and drinking water",
    priority: 350,
    status: false
  }, 
];

const getAllProducts = (page = 1, limit = 5, search = "") => {
  const safePage = Number.isInteger(page) && page > 0 ? page : 1;
  const safeLimit = Number.isInteger(limit) && limit > 0 ? limit : 5;
  const keyword = String(search).trim().toLowerCase();

  const filteredProducts = keyword
    ? products.filter((item) => {
        const statusText = item.status ? "active" : "inactive";
        return (
          String(item.id).includes(keyword) ||
          item.title.toLowerCase().includes(keyword) ||
          item.description.toLowerCase().includes(keyword) ||
          String(item.priority).includes(keyword) ||
          statusText.includes(keyword)
        );
      })
    : products;

  const totalItems = filteredProducts.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / safeLimit));
  const startIndex = (safePage - 1) * safeLimit;
  const pagedProducts = filteredProducts.slice(
    startIndex,
    startIndex + safeLimit,
  );

  return {
    products: pagedProducts,
    pagination: {
      page: safePage,
      limit: safeLimit,
      totalItems,
      totalPages,
      hasNextPage: safePage < totalPages,
      hasPrevPage: safePage > 1,
    },
  };
};

const getProductById = (id) => products.find((item) => item.id === id);

const createProduct = ({ title, description, priority, status }) => {
  const newProduct = {
    id: products.length ? Math.max(...products.map((item) => item.id)) + 1 : 1,
    title,
    description,
    priority,
    status: typeof status === "boolean" ? status : true,
  };

  products.push(newProduct);
  return newProduct;
};

const updateProduct = (id, payload) => {
  const index = products.findIndex((item) => item.id === id);
  if (index === -1) {
    return null;
  }

  const updatedProduct = { id, ...payload };
  products[index] = updatedProduct;

  return updatedProduct;
};

const deleteProduct = (id) => {
  const index = products.findIndex((item) => item.id === id);
  if (index === -1) {
    return null;
  }

  const deletedProduct = products[index];
  products = products.filter((item) => item.id !== id);

  return deletedProduct;
};

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};
