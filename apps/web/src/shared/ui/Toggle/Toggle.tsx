'use client';

import { cva, type VariantProps } from 'class-variance-authority';
import { ComponentPropsWithoutRef, forwardRef } from 'react';

const toggleVariants = cva('toggle', {
  variants: {
    color: {
      primary: 'toggle-primary',
      secondary: 'toggle-secondary',
      accent: 'toggle-accent',
      neutral: 'toggle-neutral',
      info: 'toggle-info',
      success: 'toggle-success',
      warning: 'toggle-warning',
      error: 'toggle-error',
    },
    size: {
      xs: 'toggle-xs',
      sm: 'toggle-sm',
      md: 'toggle-md',
      lg: 'toggle-lg',
      xl: 'toggle-xl',
    },
  },
  defaultVariants: {
    size: 'md',
  },
});

export interface ToggleProps
  extends Omit<ComponentPropsWithoutRef<'input'>, 'size' | 'color'>, VariantProps<typeof toggleVariants> {}

export const Toggle = forwardRef<HTMLInputElement, ToggleProps>(({ className, color, size, ...props }, ref) => {
  return <input ref={ref} type='checkbox' className={toggleVariants({ color, size, className })} {...props} />;
});

Toggle.displayName = 'Toggle';
