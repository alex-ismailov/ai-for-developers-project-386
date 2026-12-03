'use client';

import type { ComponentPropsWithoutRef } from 'react';

import { useDelayedPresence } from './use-delayed-presence';

export const PresenceRailItem = (props: ComponentPropsWithoutRef<'div'>) => {
  const { children, ...rest } = props;

  const isPresent = useDelayedPresence();

  return <div {...rest}>{isPresent ? children : null}</div>;
};
