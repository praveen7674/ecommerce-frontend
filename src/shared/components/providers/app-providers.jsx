'use client';

import { QueryClientProvider } from '@tanstack/react-query';
import { AuthProvider } from '@/modules/auth/providers/auth-provider';
import { PermissionProvider } from '@/modules/rbac/providers/permission-provider';
import { getQueryClient } from '@/modules/data-platform/query-client/query-client';
import { useState } from 'react';

export function AppProviders({ children }) {
  const [queryClient] = useState(() => getQueryClient());

  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <PermissionProvider>{children}</PermissionProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}
