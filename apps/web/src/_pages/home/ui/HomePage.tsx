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
    <main className='min-h-[calc(100dvh-var(--header-h))] bg-gradient-to-br from-sky-100 via-white to-orange-100'>
      <div className='mx-auto flex min-h-[calc(100dvh-var(--header-h))] w-full max-w-6xl flex-col justify-start gap-10 px-6 py-16 lg:flex-row lg:items-start lg:justify-between lg:gap-16 lg:px-12 lg:py-20'>
        <div className='max-w-xl'>
          <span className='text-base-content/60 inline-flex rounded-full bg-white/80 px-3 py-1 text-xs font-semibold tracking-wide uppercase'>
            {messages.badge}
          </span>
          <h1 className='text-base-content mt-6 text-5xl font-extrabold tracking-tight md:text-6xl'>
            {messages.heroTitle}
          </h1>
          <p className='text-base-content/60 mt-4 max-w-md text-lg'>{messages.heroDescription}</p>
          <a
            className='btn mt-8 border-none bg-orange-500 px-8 font-semibold text-white shadow-none hover:bg-orange-600'
            href={bookHref}
          >
            {messages.cta}
            <span aria-hidden='true'> →</span>
          </a>
        </div>
        <section className='w-full max-w-md rounded-2xl bg-white/90 p-8 shadow-sm'>
          <h2 className='text-base-content text-xl font-bold'>{messages.featuresTitle}</h2>
          <ul className='text-base-content/70 mt-4 list-disc space-y-2 pl-5'>
            <li>{messages.featureChoose}</li>
            <li>{messages.featureBooking}</li>
            <li>{messages.featureAdmin}</li>
          </ul>
        </section>
      </div>
    </main>
  );
};
