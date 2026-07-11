import { FormFieldType } from "../Enums/FormFieldType";
import { IComponentAttributeValue } from "./IComponentAttributeValue";

export interface IComponentAttribute {
  id: number;
  name: string;
  dataType: FormFieldType;
  attributeValues: IComponentAttributeValue[];
  options?: string[];
}
