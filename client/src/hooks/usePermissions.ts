import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import type { MenuPermission } from '@shared/schema';

interface UserPermissions {
  permissions: MenuPermission[];
  hasPermission: (menuKey: string, action?: 'view' | 'create' | 'edit' | 'delete') => boolean;
  isLoading: boolean;
  error: any;
}

export function usePermissions(): UserPermissions {
  const { data: permissions = [], isLoading, error } = useQuery({
    queryKey: ['/api/user/permissions'],
    queryFn: async () => {
      const response = await fetch('/api/user/permissions', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
      });
      
      if (!response.ok) {
        throw new Error('Failed to fetch permissions');
      }
      
      const result = await response.json();
      return result.success ? result.permissions : [];
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    refetchOnWindowFocus: false,
  });

  const hasPermission = (menuKey: string, action: 'view' | 'create' | 'edit' | 'delete' = 'view') => {
    // Admin users have all permissions
    const userRole = localStorage.getItem('userRole');
    if (userRole === 'admin') {
      return true;
    }

    // Check if user has specific permission
    const permission = permissions.find((p: MenuPermission) => 
      p.path === menuKey || p.name === menuKey
    );

    if (!permission) {
      return false;
    }

    // For now, just check if they have view permission (can be extended)
    return permission.isActive;
  };

  return {
    permissions,
    hasPermission,
    isLoading,
    error,
  };
}

// Menu configuration with permissions
export const menuConfig = [
  {
    key: 'applications',
    name: 'Student Applications',
    permission: 'applications',
    icon: 'FileText',
  },
  {
    key: 'inquiries',
    name: 'General Inquiries',
    permission: 'inquiries',
    icon: 'MessageSquare',
  },
  {
    key: 'english-books',
    name: 'English Test Books',
    permission: 'english-books',
    icon: 'GraduationCap',
  },
  {
    key: 'consultations',
    name: 'Consultations',
    permission: 'consultations',
    icon: 'Calendar',
  },
  {
    key: 'documents',
    name: 'Document Management',
    permission: 'documents',
    icon: 'FolderOpen',
  },
  {
    key: 'users',
    name: 'User Management',
    permission: 'users',
    icon: 'Users',
  },
  {
    key: 'notices',
    name: 'Notice Board',
    permission: 'notices',
    icon: 'AlertCircle',
  },
  {
    key: 'notifications',
    name: 'Notifications',
    permission: 'notifications',
    icon: 'Bell',
  },
  {
    key: 'communication',
    name: 'Communication',
    permission: 'communication',
    icon: 'MessageCircle',
  },
  {
    key: 'user-roles',
    name: 'User Roles',
    permission: 'user-roles',
    icon: 'Shield',
  },
];