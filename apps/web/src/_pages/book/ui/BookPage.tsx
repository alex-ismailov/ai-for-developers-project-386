import { PageContainer } from '@/shared/ui/PageContainer';

interface BookPageProps {
  title: string;
  placeholder: string;
}

export const BookPage = (props: BookPageProps) => {
  const { title, placeholder } = props;

  return (
    <PageContainer className='justify-center' title={title}>
      <p className='text-base-content/70'>{placeholder}</p>
    </PageContainer>
  );
};
