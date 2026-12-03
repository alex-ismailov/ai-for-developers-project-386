export const FooterSkeleton = () => (
  <div className='flex-y-reverse lg:flex-x items-center gap-4 py-1 lg:items-center lg:justify-between lg:gap-8'>
    <div className='flex-x w-full items-center justify-between gap-2'>
      <div className='skeleton rounded-field h-5 w-28' />
      <div className='select skeleton rounded-field select-md w-16 min-w-16 border-0' />
    </div>
    <div className='btn skeleton rounded-field btn-md pointer-events-none w-64 shrink-0 border-0' />
  </div>
);
