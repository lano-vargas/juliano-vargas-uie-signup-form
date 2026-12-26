import { vi } from 'vitest';
import { of, throwError } from 'rxjs';
import { SignupApi } from '../service/signup-api';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Signup } from './signup';

describe('Signup', () => {
  let fixture: ComponentFixture<Signup>;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      providers: [{ provide: SignupApi, useValue: { signup: vi.fn() } }],
    });
    fixture = TestBed.createComponent(Signup);
    await fixture.whenStable();
  });

  it('should show all required errors and prevent an empty submission', async () => {
    const form: HTMLFormElement = fixture.nativeElement.querySelector('form');

    form.requestSubmit();
    await fixture.whenStable();

    expect(form.querySelectorAll('.error-message')).toHaveLength(3);
    expect(TestBed.inject(SignupApi).signup).not.toHaveBeenCalled();
  });

  it('should display a validation error for an invalid email', async () => {
    const emailInput: HTMLInputElement = fixture.nativeElement.querySelector('#email');

    emailInput.value = 'invalid-email';
    emailInput.dispatchEvent(new Event('input'));
    emailInput.dispatchEvent(new Event('blur'));

    await fixture.whenStable();

    const error = fixture.nativeElement.querySelector('#email-error');

    expect(error.textContent.trim()).toBe('Enter an email address in the format name@example.com.');
    expect(emailInput.getAttribute('aria-invalid')).toBe('true');
  });

  it('keeps details after an error and confirms a successful retry', async () => {
    const form: HTMLFormElement = fixture.nativeElement.querySelector('form');
    const signup = vi.mocked(TestBed.inject(SignupApi).signup);
    signup
      .mockReturnValueOnce(throwError(() => new Error('Offline')))
      .mockReturnValueOnce(of({ message: 'Thank you for subscribing.' }));
    const fill = (id: string, value: string) => {
      const input = form.querySelector<HTMLInputElement>('#' + id)!;
      expect(input.labels?.length).toBe(1);
      expect(input.required).toBe(true);
      input.value = value;
      input.dispatchEvent(new Event('input', { bubbles: true }));
    };

    fill('firstName', 'Ana Maria');
    fill('lastName', 'Vargas');
    fill('email', 'ana@example.com');
    form.requestSubmit();
    await fixture.whenStable();
    expect(form.querySelector('[role="alert"]')?.textContent).toContain('Please try again');
    form.requestSubmit();
    await fixture.whenStable();
    expect(signup).toHaveBeenCalledTimes(2);
    expect(signup).toHaveBeenLastCalledWith({
      firstName: 'Ana Maria',
      lastName: 'Vargas',
      email: 'ana@example.com',
    });
    expect(fixture.nativeElement.querySelector('[role="status"]').textContent).toContain(
      'Thank you for subscribing.',
    );
    expect(fixture.nativeElement.querySelector('form')).toBeNull();
  });
});
