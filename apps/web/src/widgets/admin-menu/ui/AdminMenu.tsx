'use client';

import { useTranslations } from 'next-intl';

import { Dropdown } from '@/shared/ui/Dropdown';
import { Link } from '@/shared/ui/Link';

const ADMIN_MENU_ANCHOR_NAME = '--admin-menu';
const ADMIN_MENU_POPOVER_ID = 'admin-menu';

// Header "Admin" collapsible submenu (spec #12, "Шапка «Админка»"): links to
// the upcoming-bookings placeholder (#18 builds the real page) and to the
// event-type creation form (this ticket).
export const AdminMenu = () => {
  const tShell = useTranslations('app.appShell');
  const tMenu = useTranslations('pages.admin.menu');

  return (
    <Dropdown
      id={ADMIN_MENU_POPOVER_ID}
      name={ADMIN_MENU_ANCHOR_NAME}
      label={tShell('navigation.admin')}
      className='btn-ghost btn-sm'
      options={[
        {
          id: 'upcoming-bookings',
          node: <Link href='/admin/bookings'>{tMenu('upcomingBookings')}</Link>,
        },
        {
          id: 'create-event-type',
          node: <Link href='/admin/event-types/new'>{tMenu('createEventType')}</Link>,
        },
      ]}
    />
  );
};
