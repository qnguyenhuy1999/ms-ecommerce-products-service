const CATEGORY_URL = {
  CATEGORY: "/categories",
  CATEGORY_DETAIL: "/categories/:id",
  DELETE_CATEGORY: "/categories/:id/delete",
};

const PRODUCT_URL = {
  PRODUCT: "/",
  PRODUCT_DETAIL: "/:id",
  DELETE_PRODUCT: "/:id/delete",
};

const SKU_URL = {
  SKU: "/skus",
  SKU_DETAIL: "/skus/:id",
  DELETE_SKU: "/skus/:id/delete",
};

const INVENTORY_URL = {
  INVENTORY: "/",
  INVENTORY_DETAIL: "/:id",
  DELETE_INVENTORY: "/:id/delete",
};

const DEAL_URL = {
  DEAL: "/",
  DEAL_DETAIL: "/:id",
  DELETE_DEAL: "/:id/delete",
};

export { CATEGORY_URL, DEAL_URL, INVENTORY_URL, PRODUCT_URL, SKU_URL };
