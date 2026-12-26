import { TestBed } from '@angular/core/testing';
import { SignupApi } from './signup-api';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import type { SignupRequest, SignupResponse } from '../signup/signup.model';
import { firstValueFrom } from 'rxjs';

describe('SignupApi', () => {
  let service: SignupApi;
  let httpTesting: HttpTestingController;
  let payload: SignupRequest;

  beforeEach(() => {
    payload = {
      firstName: 'Juliano',
      lastName: 'Vargas',
      email: 'juliano@example.com',
    };

    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });

    service = TestBed.inject(SignupApi);
    httpTesting = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpTesting.verify();
  });

  it('should send a POST request with the signup data', () => {
    service.signup(payload).subscribe();

    const request = httpTesting.expectOne('/api/signup');

    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual(payload);

    request.flush({
      message: 'Thank you for subscribing.',
    });
  });

  it('should return the successful signup response', async () => {
    const expectedResponse: SignupResponse = {
      message: 'Thank you for subscribing.',
    };

    const responsePromise = firstValueFrom(service.signup(payload));

    const request = httpTesting.expectOne('/api/signup');
    request.flush(expectedResponse);

    const response = await responsePromise;

    expect(response).toEqual(expectedResponse);
  });

  it('should propagate an HTTP 500 error', async () => {
    const errorResponse = {
      message: 'Internal server error',
    };

    const responsePromise = firstValueFrom(service.signup(payload));

    const request = httpTesting.expectOne('/api/signup');

    request.flush(errorResponse, {
      status: 500,
      statusText: 'Internal Server Error',
    });

    await expect(responsePromise).rejects.toMatchObject({
      status: 500,
      error: errorResponse,
    });
  });
});
