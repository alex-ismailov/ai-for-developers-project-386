import { Badge } from '@/shared/ui/Badge';
import { Card, CardBody, CardTitle } from '@/shared/ui/Card';
import { PageContainer } from '@/shared/ui/PageContainer';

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
    <PageContainer className='justify-center'>
      <div className='hero min-h-[calc(100dvh-var(--spacing-header-h))]'>
        <div className='hero-content text-center'>
          <div className='max-w-2xl'>
            <Badge color='primary'>{messages.badge}</Badge>
            <h1 className='mt-4 text-5xl font-bold'>{messages.heroTitle}</h1>
            <p className='py-6'>{messages.heroDescription}</p>
            <a className='btn btn-primary' href={bookHref}>
              {messages.cta}
            </a>
            <Card className='mt-10 text-left' variant='border'>
              <CardBody>
                <CardTitle>{messages.featuresTitle}</CardTitle>
                <ul className='list-inside list-disc space-y-2'>
                  <li>{messages.featureChoose}</li>
                  <li>{messages.featureBooking}</li>
                  <li>{messages.featureAdmin}</li>
                </ul>
              </CardBody>
            </Card>
          </div>
        </div>
      </div>
    </PageContainer>
  );
};
