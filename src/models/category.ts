interface ICategory {
  categoryId: string;
  name?: string | null;
  parentCategoryId?: string | null;
}

interface ICategoryCreateRequest {
  name: string;
  parentCategoryId?: string;
}

interface ICategoryUpdateRequest {
  categoryId: string;
  name?: string;
  parentCategoryId?: string;
}

export { ICategory, ICategoryCreateRequest, ICategoryUpdateRequest };
