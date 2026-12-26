import { environment } from '../../environments/environment';
import { inject, Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import type { Observable } from 'rxjs';
import type { SignupRequest, SignupResponse } from '../signup/signup.model';

@Service()
export class SignupApi {
  private readonly http = inject(HttpClient);

  signup(data: SignupRequest): Observable<SignupResponse> {
    return this.http.post<SignupResponse>(environment.signupEndpoint, data);
  }
}
