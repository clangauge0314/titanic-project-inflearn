import { motion } from 'framer-motion';
import { 
  User, 
  Lock, 
  Loader2, 
  AlertTriangle,
  Eye,
  EyeOff,
  Shield
} from 'lucide-react';
import { Button } from '@/Components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/Components/ui/card';
import { Input } from '@/Components/ui/input';
import { Label } from '@/Components/ui/label';
import { Alert, AlertDescription } from '@/Components/ui/alert';
import { LoginFormData } from '@/Types/Admin';
import { ADMIN_LOGIN_CONFIG, ANIMATION_CONFIG } from '@/Constants/adminLoginData';

interface LoginFormProps {
  formData: LoginFormData;
  loading: boolean;
  error: string | null;
  showPassword: boolean;
  isFormValid: boolean;
  onInputChange: (field: keyof LoginFormData, value: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  onTogglePassword: () => void;
}

export default function LoginForm({
  formData,
  loading,
  error,
  showPassword,
  isFormValid,
  onInputChange,
  onSubmit,
  onTogglePassword
}: LoginFormProps) {
  return (
    <motion.div
      initial={ANIMATION_CONFIG.form.initial}
      animate={ANIMATION_CONFIG.form.animate}
      transition={ANIMATION_CONFIG.form.transition}
    >
      <Card className="bg-slate-800/50 backdrop-blur-sm border-slate-700">
        <CardHeader>
          <CardTitle className="text-xl text-white text-center">
            {ADMIN_LOGIN_CONFIG.formTitle}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={onSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="username" className="text-white flex items-center space-x-2">
                <User className="w-4 h-4" />
                <span>{ADMIN_LOGIN_CONFIG.usernameLabel}</span>
              </Label>
              <Input
                id="username"
                type="text"
                value={formData.username}
                onChange={(e) => onInputChange('username', e.target.value)}
                placeholder={ADMIN_LOGIN_CONFIG.usernamePlaceholder}
                className="bg-slate-800/50 border-slate-600 text-white placeholder:text-slate-400 focus:border-blue-500"
                disabled={loading}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-white flex items-center space-x-2">
                <Lock className="w-4 h-4" />
                <span>{ADMIN_LOGIN_CONFIG.passwordLabel}</span>
              </Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={(e) => onInputChange('password', e.target.value)}
                  placeholder={ADMIN_LOGIN_CONFIG.passwordPlaceholder}
                  className="bg-slate-800/50 border-slate-600 text-white placeholder:text-slate-400 focus:border-blue-500 pr-10"
                  disabled={loading}
                />
                <button
                  type="button"
                  onClick={onTogglePassword}
                  className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400 hover:text-white transition-colors"
                  disabled={loading}
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {error && (
              <Alert variant="destructive" className="bg-red-500/10 border-red-500/30">
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription className="text-red-400">
                  {error}
                </AlertDescription>
              </Alert>
            )}

            <Button
              type="submit"
              disabled={loading || !isFormValid}
              className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white font-semibold"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin mr-2" />
                  {ADMIN_LOGIN_CONFIG.loadingText}
                </>
              ) : (
                <>
                  <Shield className="w-4 h-4 mr-2" />
                  {ADMIN_LOGIN_CONFIG.loginButtonText}
                </>
              )}
            </Button>
          </form>

          <div className="mt-6 pt-6 border-t border-slate-700">
            <div className="text-center space-y-2">
              <p className="text-slate-400 text-sm">
                {ADMIN_LOGIN_CONFIG.helpText}
              </p>
              <p className="text-slate-500 text-xs">
                {ADMIN_LOGIN_CONFIG.helpSubtext}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
} 