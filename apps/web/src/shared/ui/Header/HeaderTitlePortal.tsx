'use client';

import { useSyncExternalStore, type ReactNode } from 'react';
import { createPortal } from 'react-dom';

import { isNil } from '../../lib/guards';
import { PAGE_TITLE_ROOT_ID } from './config';

type HeaderTitlePortalProps = {
  children: ReactNode;
};

const subscribe = () => () => {};
const getSnapshot = () => document.getElementById(PAGE_TITLE_ROOT_ID) ?? null;
const getServerSnapshot = () => null;

export const HeaderTitlePortal = (props: HeaderTitlePortalProps) => {
  const { children } = props;

  const root = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  if (isNil(root)) {
    return null;
  }

  return createPortal(children, root);
};
