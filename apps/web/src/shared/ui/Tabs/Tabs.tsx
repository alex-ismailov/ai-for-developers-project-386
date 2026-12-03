'use client';

import { cva, type VariantProps } from 'class-variance-authority';
import { ComponentProps, HTMLAttributes, forwardRef } from 'react';

import { cn } from '../../lib/classnames';
import { Link } from '../Link';

const tabsVariants = cva('tabs', {
  variants: {
    variant: {
      border: 'tabs-border',
      boxed: 'tabs-box',
      lift: 'tabs-lift',
    },
    size: {
      xs: 'tabs-xs',
      sm: 'tabs-sm',
      md: 'tabs-md',
      lg: 'tabs-lg',
      xl: 'tabs-xl',
    },
  },
  defaultVariants: {
    variant: 'border',
    size: 'md',
  },
});

const tabVariants = cva('tab', {
  variants: {
    active: {
      true: 'tab-active',
    },
  },
});

export interface TabItem extends Omit<ComponentProps<typeof Link>, 'children'> {
  id: string;
  label: string;
}

export interface TabsProps extends Omit<HTMLAttributes<HTMLDivElement>, 'size'>, VariantProps<typeof tabsVariants> {
  activeTabId: string;
  tabs: TabItem[];
}

export const Tabs = forwardRef<HTMLDivElement, TabsProps>((props, ref) => {
  const { className, activeTabId, size, tabs, variant, ...rest } = props;

  return (
    <div ref={ref} className={cn(tabsVariants({ variant, size }), className)} role='tablist' {...rest}>
      {tabs.map(({ href, id, label, className: tabClassName, ...tabProps }) => (
        <Link
          key={id}
          href={href}
          className={cn(tabVariants({ active: id === activeTabId }), tabClassName)}
          role='tab'
          {...tabProps}
        >
          {label}
        </Link>
      ))}
    </div>
  );
});

Tabs.displayName = 'Tabs';
