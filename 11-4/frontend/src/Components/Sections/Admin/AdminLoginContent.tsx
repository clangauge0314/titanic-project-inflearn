import { motion } from "framer-motion";
import { ANIMATION_CONFIG } from "@/Constants/adminLoginData";
import { useAdminLogin } from "@/Hooks/useAdminLogin";

import LoginHeader from "./LoginHeader";
import LoginForm from "./LoginForm";
import LoginFooter from "./LoginFooter";

import LoadingState from "./LoadingState";

export default function AdminLoginContent() {
  const {
    formData,
    loading,
    error,
    showPassword,
    isCheckingAuth,
    handleInputChange,
    handleSubmit,
    togglePasswordVisibility,
    isFormValid,
  } = useAdminLogin();

  if (isCheckingAuth) {
    return <LoadingState />;
  }

  return (
    <motion.div
      initial={ANIMATION_CONFIG.page.initial}
      animate={ANIMATION_CONFIG.page.animate}
      transition={ANIMATION_CONFIG.page.transition}
      className="min-h-screen bg-slate-950 flex items-center justify-center p-6"
    >
      <div className="w-full max-w-md">
        <LoginHeader />
        <LoginForm
          formData={formData}
          loading={loading}
          error={error}
          showPassword={showPassword}
          isFormValid={isFormValid}
          onInputChange={handleInputChange}
          onSubmit={handleSubmit}
          onTogglePassword={togglePasswordVisibility}
        />
        <LoginFooter />
      </div>
    </motion.div>
  );
}
