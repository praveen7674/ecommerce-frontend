'use client';

import { Suspense } from 'react';
import { Skeleton } from '@/shared/components/ui/skeleton';
import { LoginForm } from '@/modules/auth/components/login-form';

export function LoginFormWrapper() {
  return (
    <Suspense fallback={<Skeleton className="h-80 w-full max-w-md" />}>
      <LoginForm />
    </Suspense>
  );
}
