'use client';

import type { ComponentPropsWithoutRef } from 'react';

import { useDelayedPresence } from './use-delayed-presence';

export const PresenceTableRow = (props: ComponentPropsWithoutRef<'tr'>) => {
  const { children, ...rest } = props;

  useDelayedPresence();

  return <tr {...rest}>{children}</tr>;
};
