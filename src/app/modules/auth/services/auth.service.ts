import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { CookieService } from 'ngx-cookie-service';
import { Observable, tap } from 'rxjs';
import { environment } from 'src/app/environment/environment';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private readonly URL = environment.api;
  constructor(private httpClient: HttpClient,
    private cookieService: CookieService
  ) { }

  sendCretentials(email: string, password: string): Observable<any> {

    const body = {
      "email": email,
      "password": password
    }

    return this.httpClient.post<any>(`${this.URL}/auth/login`, body).pipe(
      tap((data) => {
        this.cookieService.set('token', data.tokenSession, 4, '/');
      })
    );
  }
}
