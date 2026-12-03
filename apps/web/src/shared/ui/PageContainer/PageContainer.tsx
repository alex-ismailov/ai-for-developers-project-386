import { ReactNode } from 'react';

import { cn } from '../../lib/classnames';
import { HeaderTitlePortal } from '../Header';

interface PageContainerProps {
  children: ReactNode;
  title?: string;
  className?: string;
}

export const PageContainer = (props: PageContainerProps) => {
  const { children, title, className } = props;

  return (
    <div className={cn('flex-y-grow page-pb items-center px-6', className)}>
      {title && (
        <HeaderTitlePortal>
          <h1 className='text-xl font-semibold tracking-tight'>{title}</h1>
        </HeaderTitlePortal>
      )}
      {children}
    </div>
  );
};
