export interface ErrorResponseBody {
  error: {
    code: string;
    message: string;
    details?: unknown;
  };
}
