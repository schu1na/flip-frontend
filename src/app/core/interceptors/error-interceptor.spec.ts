import { HttpClient, HttpErrorResponse, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ProblemDetail } from '../models/ProblemDetail';
import { errorInterceptor } from './error-interceptor';

describe('errorInterceptor', () => {
  let http: HttpClient;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptors([errorInterceptor])),
        provideHttpClientTesting(),
      ],
    });

    http = TestBed.inject(HttpClient);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
    vi.restoreAllMocks();
  });

  it('should log ProblemDetail and rethrow HTTP errors', () => {
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const problem: ProblemDetail = {
      type: 'https://flip.dev/erros/recurso-nao-encontrado',
      title: 'Recurso não encontrado',
      status: 404,
      detail: 'Conta não encontrada',
    };

    let receivedError: HttpErrorResponse | undefined;

    http.get('/api/contas/123').subscribe({
      error: (err: HttpErrorResponse) => {
        receivedError = err;
      },
    });

    const req = httpMock.expectOne('/api/contas/123');
    req.flush(problem, { status: 404, statusText: 'Not Found' });

    expect(consoleSpy).toHaveBeenCalledWith('[404] Conta não encontrada', problem);
    expect(receivedError?.status).toBe(404);
    expect(receivedError?.error).toEqual(problem);
  });

  it('should complete without throwing on network error (status 0)', () => {
    let completed = false;
    let errored = false;

    http.get('/api/contas').subscribe({
      error: () => {
        errored = true;
      },
      complete: () => {
        completed = true;
      },
    });

    const req = httpMock.expectOne('/api/contas');
    req.error(new ProgressEvent('error'));

    expect(completed).toBe(true);
    expect(errored).toBe(false);
  });
});
