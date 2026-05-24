import { LoginFormWrapper } from '@/modules/auth/components/login-form-wrapper';

export const metadata = {
  title: 'Sign In | Shop',
};

export default function LoginPage() {
  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center px-4">
      <LoginFormWrapper />
    </div>
  );
}
