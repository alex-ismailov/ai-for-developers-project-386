import { ReactNode } from 'react';

import { cn } from '../../lib/classnames';

interface FooterProps {
  className?: string;
  leftSlot?: ReactNode;
  rightSlot?: ReactNode;
}

export const Footer = (props: FooterProps) => {
  const { className, leftSlot, rightSlot } = props;

  return (
    <footer className={cn('bg-base-100 flex w-full items-center justify-between px-4 py-4 lg:px-6', className)}>
      <div>{leftSlot}</div>
      <div>{rightSlot}</div>
    </footer>
  );
};
