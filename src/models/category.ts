interface ICategory {
  categoryId?: string;
  categoryName?: string;
  subCategories?: ICategory[];
}

export { ICategory };
