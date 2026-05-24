import { MOCK_USERS } from '@/mocks/data/users';
import { getPermissions } from '@/mocks/data/permissions';

function stripPassword(user) {
  const { password: _, ...safe } = user;
  return safe;
}

export function login(email, password) {
  const match = MOCK_USERS.find((u) => u.email === email && u.password === password);
  if (!match) {
    throw new Error('Invalid credentials');
  }
  return {
    token: `mock_${match.id}`,
    user: stripPassword(match),
  };
}

export function getSession(token) {
  if (!token?.startsWith('mock_')) {
    throw new Error('Invalid token');
  }
  const userId = token.replace('mock_', '');
  const user = MOCK_USERS.find((u) => u.id === userId);
  if (!user) {
    throw new Error('Invalid token');
  }
  return { user: stripPassword(user) };
}

export function getPermissionsForRole(role) {
  return {
    role,
    permissions: getPermissions(role),
  };
}
