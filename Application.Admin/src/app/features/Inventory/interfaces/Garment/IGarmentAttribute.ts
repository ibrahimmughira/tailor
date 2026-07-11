export interface IGarmentAttributeOption {
  id: number;
  value: string;
  imageUrl: string;
  componentId?: number;
  additionalQuantity?: number;
}

export interface IGarmentAttribute {
  id: number;
  name: string;
  categoryId: number;
  imageUrl?: string;
  options: IGarmentAttributeOption[];
}

export interface ICreateGarmentAttributeOption {
  value: string;
  imageUrl: string;
  componentId?: number;
  additionalQuantity?: number;
}

export interface ICreateGarmentAttribute {
  name: string;
  categoryId: number;
  imageUrl?: string;
  options: ICreateGarmentAttributeOption[];
}
