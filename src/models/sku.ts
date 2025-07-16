import { IDeal } from "./deal";
import { IProduct } from "./product";

interface ISKUImage {
  image_id: number;
  image_url: string;
  is_primary: boolean;
  sku: ISKU;
}

interface ISKU {
  sku_id: number;
  sku_code: string;
  variant_name: string;
  price: number;
  inventory_qty: number;
  product: IProduct;
  images: ISKUImage[];
  deals: IDeal[];
}

export { ISKU, ISKUImage };
