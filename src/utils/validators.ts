export type SignUpForm = {
  name: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
  gender: string;
};

export type SignUpErrors = {
  name?: string;
  email?: string;
  phone?: string;
  password?: string;
  confirmPassword?: string;
  gender?: string;
};

export const validateSignUp = (form: SignUpForm): SignUpErrors => {
  const errors: SignUpErrors = {};

  // Name validation
  if (!form.name.trim()) {
    errors.name = 'Name is required';
  } else if (form.name.trim().length < 3) {
    errors.name = 'Name must contain at least 3 characters';
  }

  // Email validation
  if (!form.email.trim()) {
    errors.email = 'Email is required';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    errors.email = 'Enter a valid email address';
  }

  // Phone validation
  if (!form.phone.trim()) {
    errors.phone = 'Phone number is required';
  } else if (!/^[6-9]\d{9}$/.test(form.phone.trim())) {
    errors.phone = 'Enter a valid 10-digit Indian mobile number';
  }

  // Gender validation
  if (!form.gender.trim()) {
    errors.gender = 'Gender is required';
  }

  // Password validation
  if (!form.password) {
    errors.password = 'Password is required';
  } else if (form.password.length < 8) {
    errors.password = 'Password must be at least 8 characters';
  } else if (!/[A-Z]/.test(form.password)) {
    errors.password = 'Include at least one uppercase letter';
  } else if (!/[a-z]/.test(form.password)) {
    errors.password = 'Include at least one lowercase letter';
  } else if (!/[0-9]/.test(form.password)) {
    errors.password = 'Include at least one number';
  }

  // Confirm password validation
  if (!form.confirmPassword) {
    errors.confirmPassword = 'Confirm your password';
  } else if (form.password !== form.confirmPassword) {
    errors.confirmPassword = 'Passwords do not match';
  }

  return errors;
};
