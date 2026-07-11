import { ICategory } from "./ICategory";

export interface ICategoryState {
  data: ICategory[];
  pageNumber: number;
  pageSize: number;
  totalRecords: number;
  totalPages: number;
  loading: boolean;
  search: string;
}
