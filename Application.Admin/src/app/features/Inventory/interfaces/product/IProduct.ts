import { IDesignOption } from "./IDesignOption";
import { IProductComponent } from "./IProductComponent";

export interface IProduct {
  id?: number;
  name: string;
  description: string;
  imageUrl: string;
  productComponents: IProductComponent[];
  designOptions: IDesignOption[];
}
