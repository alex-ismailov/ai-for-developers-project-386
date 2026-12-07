import { Badge } from '@/shared/ui/Badge';
import { Card, CardBody, CardTitle } from '@/shared/ui/Card';
import { Link } from '@/shared/ui/Link';

export type HomeMessages = {
  badge: string;
  heroTitle: string;
  heroDescription: string;
  cta: string;
  featuresTitle: string;
  featureChoose: string;
  featureBooking: string;
  featureAdmin: string;
};

interface HomePageProps {
  messages: HomeMessages;
  bookHref: string;
}

export const HomePage = (props: HomePageProps) => {
  const { messages, bookHref } = props;

  return (
    <main className='flex-y-grow from-secondary/20 via-base-100 to-primary/15 min-h-[calc(100dvh-var(--header-h))] bg-gradient-to-br'>
      <div className='flex-y lg:flex-x mx-auto w-full max-w-6xl gap-10 px-6 py-16 lg:items-start lg:justify-between lg:gap-16 lg:px-12 lg:py-20'>
        <div className='max-w-xl'>
          <Badge size='sm' variant='soft'>
            {messages.badge}
          </Badge>
          <h1 className='text-base-content mt-6 text-5xl font-extrabold tracking-tight md:text-6xl'>
            {messages.heroTitle}
          </h1>
          <p className='text-base-content/60 mt-4 max-w-md text-lg'>{messages.heroDescription}</p>
          <Link className='btn btn-primary mt-8' href={bookHref}>
            {messages.cta}
            <span aria-hidden='true'> →</span>
          </Link>
        </div>
        <Card className='bg-base-100 w-full max-w-md' variant='border'>
          <CardBody>
            <CardTitle>{messages.featuresTitle}</CardTitle>
            <ul className='text-base-content/70 list-disc space-y-2 pl-5'>
              <li>{messages.featureChoose}</li>
              <li>{messages.featureBooking}</li>
              <li>{messages.featureAdmin}</li>
            </ul>
          </CardBody>
        </Card>
      </div>
    </main>
  );
};
