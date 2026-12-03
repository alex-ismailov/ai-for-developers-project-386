import 'server-only';
import { Loading } from '../Loading';

export const LoadingFallback = () => (
  <div className='flex-y-grow w-full items-center justify-center'>
    <Loading color='primary' size='xl' />
  </div>
);
