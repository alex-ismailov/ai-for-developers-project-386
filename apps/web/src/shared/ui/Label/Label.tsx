'use client';

import { cva, type VariantProps } from 'class-variance-authority';
import React, { ComponentPropsWithoutRef, forwardRef } from 'react';

const labelVariants = cva('label', {
  variants: {
    variant: {
      default: '',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

const floatingLabelVariants = cva('floating-label', {
  variants: {
    variant: {
      default: '',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

export interface LabelProps extends ComponentPropsWithoutRef<'label'>, VariantProps<typeof labelVariants> {}

export const Label = forwardRef<HTMLLabelElement, LabelProps>(({ className, htmlFor = '', variant, ...props }, ref) => {
  return <label ref={ref} className={labelVariants({ variant, className })} htmlFor={htmlFor} {...props} />;
});

Label.displayName = 'Label';

export interface FloatingLabelProps
  extends Omit<ComponentPropsWithoutRef<'label'>, 'htmlFor'>, VariantProps<typeof floatingLabelVariants> {
  htmlFor?: string;
}

export const FloatingLabel = forwardRef<HTMLLabelElement, FloatingLabelProps>(
  ({ className, htmlFor = '', variant, ...props }, ref) => {
    return <label ref={ref} className={floatingLabelVariants({ variant, className })} htmlFor={htmlFor} {...props} />;
  }
);

FloatingLabel.displayName = 'FloatingLabel';
