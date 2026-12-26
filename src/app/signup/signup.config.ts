import type { SignupField } from './signup.model';

const NO_SURROUNDING_WHITESPACE = /^\S(.*\S)?$/;
const EMAIL_WITH_DOMAIN = /^[^@\s]+@[^@\s]+\.[a-zA-Z]{2,}$/;

export const SIGNUP_FIELDS: readonly SignupField[] = [
  {
    key: 'firstName',
    label: 'First Name',
    type: 'text',
    autocomplete: 'given-name',
    required: true,
    pattern: {
      regex: NO_SURROUNDING_WHITESPACE,
      message: 'First name cannot contain leading or trailing spaces.',
    },
  },
  {
    key: 'lastName',
    label: 'Last Name',
    type: 'text',
    autocomplete: 'family-name',
    required: true,
    pattern: {
      regex: NO_SURROUNDING_WHITESPACE,
      message: 'Last name cannot contain leading or trailing spaces.',
    },
  },
  {
    key: 'email',
    label: 'Email Address',
    type: 'email',
    autocomplete: 'email',
    required: true,
    fullWidth: true,
    pattern: {
      regex: EMAIL_WITH_DOMAIN,
      message: 'Enter an email address in the format name@example.com.',
    },
  },
];
