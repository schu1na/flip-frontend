import { HttpErrorResponse, type HttpInterceptorFn } from '@angular/common/http';
import { catchError, EMPTY, throwError } from 'rxjs';
import { ProblemDetail } from '../models/ProblemDetail';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 0) {
        console.error('Não foi possível conectar ao servidor');
        return throwError(() => error);
      }

      const problem = error.error as ProblemDetail | null;
      const message = problem?.detail || problem?.title || 'Erro inesperado';

      console.error(`[${error.status}] ${message}`, problem);

      return throwError(() => error);
    }),
  );
};
