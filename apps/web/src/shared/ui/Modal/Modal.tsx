'use client';

import { cva, type VariantProps } from 'class-variance-authority';
import { X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useTranslations } from 'next-intl';
import { ComponentPropsWithoutRef, forwardRef, useId, type ReactNode } from 'react';

import { cn } from '../../lib/classnames';
import { LoadingOverlay } from '../LoadingOverlay';

const modalVariants = cva('modal', {
  variants: {
    position: {
      top: 'modal-top',
      middle: 'modal-middle',
      bottom: 'modal-bottom',
      start: 'modal-start',
      end: 'modal-end',
      responsive: 'modal-bottom sm:modal-middle',
    },
  },
  defaultVariants: {
    position: 'middle',
  },
});

const modalBoxVariants = cva('modal-box flex-y-grow p-0', {
  variants: {
    width: {
      sm: 'max-w-sm',
      md: 'max-w-md',
      lg: 'max-w-lg',
      xl: 'max-w-xl',
    },
  },
  defaultVariants: {
    width: 'md',
  },
});

const PX = 'px-6';

type DialogModalProps = Omit<ComponentPropsWithoutRef<'dialog'>, 'children' | 'aria-labelledby'>;

export type ModalProps = DialogModalProps &
  VariantProps<typeof modalVariants> &
  VariantProps<typeof modalBoxVariants> & {
    title: ReactNode;
    children: ReactNode;
    actionSlot?: ReactNode;
    bannerSlot?: ReactNode;
    showCloseButton?: boolean;
    closeOnBackdrop?: boolean;
    isLoading?: boolean;
    boxClassName?: string;
    titleClassName?: string;
    actionClassName?: string;
    backdropClassName?: string;
  };

export const Modal = forwardRef<HTMLDialogElement, ModalProps>(function Modal(
  {
    children,
    title,
    isLoading = false,
    className,
    actionClassName,
    actionSlot,
    backdropClassName,
    bannerSlot,
    boxClassName,
    closeOnBackdrop = false,
    position,
    showCloseButton = false,
    titleClassName,
    width,
    ...props
  },
  ref
) {
  const titleId = useId();
  const t = useTranslations('shared.modal.ui');

  return (
    <dialog ref={ref} className={cn(modalVariants({ position }), className)} {...props} aria-labelledby={titleId}>
      <div className={cn(modalBoxVariants({ width }), boxClassName)}>
        <div className={cn('bg-base-100 relative z-20 py-6', PX, titleClassName)}>
          {showCloseButton && (
            <form method='dialog'>
              <button className='btn btn-circle btn-ghost btn-sm absolute top-2 right-2 z-30' aria-label={t('close')}>
                <X aria-hidden className='size-4' />
              </button>
            </form>
          )}

          <h2 id={titleId} className='text-lg font-bold'>
            {title}
          </h2>
        </div>
        <div className='flex-y-grow gap-4 pb-6'>
          <AnimatePresence initial={false}>
            {bannerSlot && (
              <motion.div
                key='modal-banner'
                className='grid'
                animate={{ opacity: 1, scale: 1, gridTemplateRows: '1fr' }}
                exit={{ opacity: 0, scale: 0, gridTemplateRows: '0fr' }}
                initial={{ opacity: 0, scale: 0, gridTemplateRows: '0fr' }}
                transition={{ duration: 0.5, ease: 'easeInOut' }}
              >
                <div className={cn('flex-y-grow', PX)}>{bannerSlot}</div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className='flex-y-grow relative'>
            {isLoading && <LoadingOverlay />}
            <div className={cn(PX, 'overflow-y-auto pb-2')}>{children}</div>
          </div>
          {actionSlot && (
            <div className={cn('modal-action bg-base-100 m-0', PX, actionClassName)}>
              <form className='flex-x gap-4' method='dialog'>
                {actionSlot}
              </form>
            </div>
          )}
        </div>
      </div>
      {closeOnBackdrop && (
        <form className={cn('modal-backdrop', backdropClassName)} method='dialog'>
          <button aria-label={t('closeModal')}>close</button>
        </form>
      )}
    </dialog>
  );
});

Modal.displayName = 'Modal';
