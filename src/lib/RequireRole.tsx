import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from './AuthProvider';
import type { UserRole } from '../types';

interface RequireRoleProps {
  roles: UserRole[];
  redirectTo: string;
  children: React.ReactNode;
}

export function RequireRole({ roles, redirectTo, children }: RequireRoleProps) {
  const { session, profile, loading } = useAuth();

  if (loading) return null;

  if (!session || !profile || !roles.includes(profile.role)) {
    return <Navigate to={redirectTo} replace />;
  }

  return <>{children}</>;
}
