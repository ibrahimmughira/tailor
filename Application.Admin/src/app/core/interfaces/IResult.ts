export interface IResult<T = null> {
  status: boolean;
  message?: string;
  errors?: Record<string, string>;
}

export interface IResult<T> {
  status: boolean;
  data?: T | T[];
  message?: string;
  errors?: Record<string, string>;
}

export interface IResult {
  pageNumber?: number;
  pageSize?: number;
  totalRecords?: number;
  totalPages?: number;
}
