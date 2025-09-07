import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { LoginFormData } from '@/Types/Admin';
import { validateLoginForm, handleLoginRequest, checkAuthStatus, clearFormError } from '@/Utils/adminLoginUtils';
import { VALIDATION_MESSAGES } from '@/Constants/adminLoginData';

export const useAdminLogin = () => {
  const router = useRouter();
  const [formData, setFormData] = useState<LoginFormData>({
    username: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

  useEffect(() => {
    checkAuthStatusOnLoad();
  }, []);

  const checkAuthStatusOnLoad = async () => {
    try {
      const isAuthenticated = await checkAuthStatus();
      if (isAuthenticated) {
        router.push('/admin/dashboard');
        return;
      }
    } catch (error) {
      console.log('토큰 확인 실패:', error);
    } finally {
      setIsCheckingAuth(false);
    }
  };

  const handleInputChange = (field: keyof LoginFormData, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    clearFormError(setError);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const validationError = validateLoginForm(formData);
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const data = await handleLoginRequest(formData);
      
      console.log('로그인 성공:', {
        token_type: data.token_type,
        expires_in: data.expires_in
      });

      router.push('/admin/dashboard');

    } catch (error: any) {
      console.error('로그인 오류:', error);
      setError(error.message || VALIDATION_MESSAGES.unknownError);
    } finally {
      setLoading(false);
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const isFormValid: boolean = Boolean(formData.username && formData.password);

  return {
    formData,
    loading,
    error,
    showPassword,
    isCheckingAuth,
    handleInputChange,
    handleSubmit,
    togglePasswordVisibility,
    isFormValid
  };
}; 