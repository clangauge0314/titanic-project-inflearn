import { LoginFormData, LoginResponse } from '@/Types/Admin';
import { VALIDATION_MESSAGES } from '@/Constants/adminLoginData';

export const validateLoginForm = (formData: LoginFormData): string | null => {
  if (!formData.username || !formData.password) {
    return VALIDATION_MESSAGES.requiredFields;
  }
  return null;
};

export const handleLoginRequest = async (formData: LoginFormData): Promise<LoginResponse> => {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL;
  if (!apiUrl) {
    throw new Error(VALIDATION_MESSAGES.apiUrlMissing);
  }

  const response = await fetch(`${apiUrl}/admin/login`, {
    method: 'POST',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(formData),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.detail || VALIDATION_MESSAGES.loginFailed);
  }

  return await response.json();
};

export const checkAuthStatus = async (): Promise<boolean> => {
  try {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL;
    if (!apiUrl) {
      return false;
    }

    const response = await fetch(`${apiUrl}/admin/check-auth`, {
      method: 'GET',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    return response.ok;
  } catch (error) {
    console.log(VALIDATION_MESSAGES.tokenCheckFailed, error);
    return false;
  }
};

export const clearFormError = (setError: (error: string | null) => void) => {
  setError(null);
}; 