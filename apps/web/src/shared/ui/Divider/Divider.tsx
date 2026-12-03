import { cva, type VariantProps } from 'class-variance-authority';
import { ComponentPropsWithoutRef, forwardRef } from 'react';

const dividerVariants = cva('divider', {
  variants: {
    color: {
      default: '',
      neutral: 'divider-neutral',
      primary: 'divider-primary',
      secondary: 'divider-secondary',
      accent: 'divider-accent',
      success: 'divider-success',
      warning: 'divider-warning',
      info: 'divider-info',
      error: 'divider-error',
    },
    direction: {
      default: '',
      vertical: 'divider-vertical',
      horizontal: 'divider-horizontal',
    },
    placement: {
      default: '',
      start: 'divider-start',
      end: 'divider-end',
    },
  },
  defaultVariants: {
    direction: 'default',
    placement: 'default',
  },
});

export interface DividerProps
  extends Omit<ComponentPropsWithoutRef<'div'>, 'color'>, VariantProps<typeof dividerVariants> {}

export const Divider = forwardRef<HTMLDivElement, DividerProps>(
  ({ className, color, direction, placement, ...props }, ref) => {
    return <div ref={ref} className={dividerVariants({ color, direction, placement, className })} {...props} />;
  }
);

Divider.displayName = 'Divider';
