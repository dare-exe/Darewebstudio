'use client';

import React from 'react';
import { cn } from '@/lib/utils';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'error';
  children: React.ReactNode;
}

const variantStyles = {
  primary: 'bg-violet-600/20 text-violet-600 dark:text-violet-400',
  secondary: 'bg-blue-600/20 text-blue-600 dark:text-blue-400',
  success: 'bg-green-600/20 text-green-600 dark:text-green-400',
  warning: 'bg-yellow-600/20 text-yellow-600 dark:text-yellow-400',
  error: 'bg-red-600/20 text-red-600 dark:text-red-400',
};

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ variant = 'primary', className, children, ...props }, ref) => {
    return (
      <span
        ref={ref}
        className={cn(
          'inline-flex items-center px-3 py-1 rounded-full text-sm font-medium',
          variantStyles[variant],
          className
        )}
        {...props}
      >
        {children}
      </span>
    );
  }
);

Badge.displayName = 'Badge';
