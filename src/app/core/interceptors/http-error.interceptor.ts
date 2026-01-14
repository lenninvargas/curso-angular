import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor,
  HttpErrorResponse
} from '@angular/common/http';
import { catchError, Observable, throwError } from 'rxjs';
import { LoggingService } from '@shared/services/logging.service';

@Injectable()
export class HttpErrorInterceptor implements HttpInterceptor {

  constructor(private loggingService: LoggingService) { }

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    console.log('HttpErrorInterceptor executed', request);
    return next.handle(request).pipe(
      catchError((error: HttpErrorResponse) => {
        this.loggingService.logHttpError(error);

        switch (error.status) {
          case 401: // Unauthorized
          case 403: // Forbidden
            console.warn('Authentication error, redirecting to login...');
            // Redirect to login page or show an alert
            break;
          case 404: // Not Found
            console.warn('Resource not found, redirecting to home...');
            break;
          case 500: // Server Error
            console.warn('Internal Server error, please try again later.');
            break;
        }
        return throwError(() => error);
      })
    );
  }
}
