import { Component, signal } from '@angular/core';
import type { SignupRequest } from './signup.model';
import { email, form, FormRoot, pattern, required } from '@angular/forms/signals';
import { SIGNUP_FIELDS } from './signup.config';
import { Input } from '../input/input';

@Component({
  imports: [Input, FormRoot],
  selector: 'app-signup',
  styleUrl: './signup.scss',
  templateUrl: './signup.html',
})
export class Signup {
  protected readonly fields = SIGNUP_FIELDS;
  protected readonly validated = signal(false);

  protected readonly signupModel = signal<SignupRequest>({
    firstName: '',
    lastName: '',
    email: '',
  });

  protected readonly signupForm = form(
    this.signupModel,
    (schema) => {
      this.fields.forEach((field) => {
        const control = schema[field.key];
        if (field.required) {
          required(control, {
            message: `${field.label} is required.`,
          });
        }
        if (field.pattern) {
          pattern(control, field.pattern.regex, {
            message: field.pattern.message,
          });
        }
        if (field.type === 'email') {
          email(control, {
            message: `Enter a valid email address.`,
          });
        }
      });
    },
    {
      submission: {
        action: async () => {
          this.validated.set(true);
        },
      },
    },
  );
}
