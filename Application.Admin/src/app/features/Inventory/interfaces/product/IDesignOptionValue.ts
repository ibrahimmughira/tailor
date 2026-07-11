import { IDesignsAlbum } from "./IDesignsAlbum";

export interface IDesignOptionValue {
  id: number;
  value: string;
  componentId?: number;
  componentName?: string;
  additionalQuantity?: number;
  albums: IDesignsAlbum[];
}
