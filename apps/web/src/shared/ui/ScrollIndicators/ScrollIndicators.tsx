'use client';

import { ChevronUp, ChevronDown } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { RefObject, useEffect, useState } from 'react';

import { cn } from '../../lib/classnames';

interface ScrollIndicatorsProps {
  containerRef: RefObject<HTMLDivElement | null>;
}

const ARROW_BASE_CLASSES =
  'absolute left-1/2 -translate-x-1/2 z-10 ' +
  'bg-transparent border-none backdrop-blur-sm rounded-full p-2 shadow-lg ' +
  'cursor-pointer hover:bg-accent transition-all duration-300';

const THRESHOLD = 10;

export const ScrollIndicators = (props: ScrollIndicatorsProps) => {
  const { containerRef } = props;
  const t = useTranslations('shared.scrollIndicators.ui');
  const [showTop, setShowTop] = useState(false);
  const [showBottom, setShowBottom] = useState(false);

  const handleScrollUp = () => {
    containerRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleScrollDown = () => {
    const element = containerRef.current;
    if (element) {
      element.scrollTo({ top: element.scrollHeight, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;

    const handleScroll = () => {
      const { clientHeight, scrollHeight, scrollTop } = element;

      setShowTop(scrollTop > THRESHOLD);
      setShowBottom(scrollTop + clientHeight < scrollHeight - THRESHOLD);
    };

    handleScroll();
    element.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleScroll);

    const resizeObserver = new ResizeObserver(() => {
      handleScroll();
    });
    resizeObserver.observe(element);

    const mutationObserver = new MutationObserver(() => {
      handleScroll();
    });
    mutationObserver.observe(element, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['style', 'class'],
    });

    return () => {
      element.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      resizeObserver.disconnect();
      mutationObserver.disconnect();
    };
  }, [containerRef]);

  return (
    <>
      <button
        type='button'
        className={cn(ARROW_BASE_CLASSES, 'top-2', !showTop && 'pointer-events-none opacity-0')}
        aria-label={t('toTop')}
        onClick={handleScrollUp}
      >
        <ChevronUp className='h-5 w-5' />
      </button>

      <button
        type='button'
        className={cn(ARROW_BASE_CLASSES, 'bottom-16', !showBottom && 'pointer-events-none opacity-0')}
        aria-label={t('toBottom')}
        onClick={handleScrollDown}
      >
        <ChevronDown className='h-5 w-5' />
      </button>
    </>
  );
};
