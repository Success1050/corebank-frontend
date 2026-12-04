/** Error shape returned by the BFF (`/api/proxy/*`) and server helpers. */
export type ApiErrorBody = {
  message: string;
  statusCode: number;
};

export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

/** Standard paginated list response used by list pages. */
export type Paginated<T> = {
  items: T[];
  page: number;
  totalPages: number;
  total: number;
};
