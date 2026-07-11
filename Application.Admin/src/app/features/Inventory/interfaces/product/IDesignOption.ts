import { IDesignOptionValue } from "./IDesignOptionValue";

export interface IDesignOption {
  id: number;
  name: string;
  optionType: string;
  isRequired: boolean;
  values: IDesignOptionValue[];
}
