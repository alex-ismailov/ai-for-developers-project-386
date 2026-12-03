'use client';

import { useTranslations } from 'next-intl';

import { cn } from '../../lib/classnames';
import { MENU_OPTIONS, type MenuOption } from './presets';

export type PeriodPresetMenuProps = {
  periodType: MenuOption | 'custom';
  onSelect: (preset: MenuOption) => () => void;
};

export const PeriodPresetMenu = (props: PeriodPresetMenuProps) => {
  const { periodType, onSelect } = props;
  const t = useTranslations('shared.dateRangeFilter.ui.period');

  return (
    <ul className='menu menu-horizontal w-full justify-center gap-2 p-2'>
      {MENU_OPTIONS.map(preset => (
        <li key={preset}>
          <button type='button' className={cn(periodType === preset && 'menu-active')} onClick={onSelect(preset)}>
            {t(preset)}
          </button>
        </li>
      ))}
    </ul>
  );
};
