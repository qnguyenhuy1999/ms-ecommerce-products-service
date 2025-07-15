interface ICategory {
  categoryId?: string;
  categoryName?: string;
  parentCategoryId?: string;
}

interface ICategoryCreateRequest {
  categoryName: string;
  parentCategoryId?: string;
}

export { ICategory, ICategoryCreateRequest };
