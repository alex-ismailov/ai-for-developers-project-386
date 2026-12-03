'use client';

import { useTranslations } from 'next-intl';

import { cn } from '../../../lib/classnames';

interface TotalInfoProps {
  className?: string;
  total: number;
}

export const TotalInfo = (props: TotalInfoProps) => {
  const { className, total } = props;

  const t = useTranslations('shared.table.ui');

  return <div className={cn('text-muted-foreground text-sm', className)}>{t('totalRows', { count: total })}</div>;
};
