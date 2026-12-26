export interface SignupRequest {
  firstName: string;
  lastName: string;
  email: string;
}

export interface SignupResponse {
  message: string;
}

export interface SignupField {
  key: keyof SignupRequest;
  label: string;
  type: 'text' | 'email';
  autocomplete: string;
  required: boolean;
  fullWidth?: boolean;
  pattern?: {
    regex: RegExp;
    message: string;
  };
}
