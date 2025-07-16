import { ICategory } from "./category";
import { ISKU } from "./sku";

interface IProduct {
  name: string;
  description?: string;
  category: ICategory;
  skus?: ISKU[];
}

export { IProduct };
