export interface ProblemDetail {
  type: string;
  title: string;
  status: number;
  detail: string;
  erros?: Record<string, string>;
}
