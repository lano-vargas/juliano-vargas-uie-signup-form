import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Signup } from './signup';

describe('Signup', () => {
  let fixture: ComponentFixture<Signup>;

  beforeEach(async () => {
    fixture = TestBed.createComponent(Signup);
    await fixture.whenStable();
  });

  it('should show all required errors and prevent an empty submission', async () => {
    const form: HTMLFormElement = fixture.nativeElement.querySelector('form');

    form.requestSubmit();
    await fixture.whenStable();

    expect(form.querySelectorAll('.error-message')).toHaveLength(3);
    expect(form.querySelector('[role="status"]')?.textContent?.trim()).toBe('');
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

  it('validates all three fields and clears the status when a value changes', async () => {
    const form: HTMLFormElement = fixture.nativeElement.querySelector('form');
    const status = form.querySelector('[role="status"]')!;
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
    expect(status.textContent).toContain('Details validated');

    fill('email', '');
    await fixture.whenStable();
    expect(status.textContent.trim()).toBe('');
  });
});
