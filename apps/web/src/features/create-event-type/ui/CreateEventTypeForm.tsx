'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslations } from 'next-intl';
import { useForm } from 'react-hook-form';

import { useApiErrorMessage } from '@/shared/lib/api-errors';
import { Button } from '@/shared/ui/Button';
import { Form } from '@/shared/ui/Form';
import { FormInputField } from '@/shared/ui/FormInputField';
import { FormTextareaField } from '@/shared/ui/FormTextareaField';
import { useToast } from '@/shared/ui/Toast';

import { createEventType } from '../api/create-event-type';
import {
  DURATION_STEP_MINUTES,
  MAX_DURATION_MINUTES,
  createEventTypeSchema,
  type CreateEventTypeFormValues,
} from '../model/schema';

const DEFAULT_VALUES: CreateEventTypeFormValues = {
  title: '',
  description: '',
  durationMinutes: 30,
};

// The admin form the "Create event type" header item opens (spec #12,
// "Владелец без входа создаёт тип встречи через админ-форму"). Client-side
// zod validation mirrors the backend's rule; a server rejection (422/400)
// surfaces as a toast rather than a silent failure.
export const CreateEventTypeForm = () => {
  const t = useTranslations('pages.admin.createEventType');
  const apiErrorMessage = useApiErrorMessage();
  const { showToast } = useToast();

  const schema = createEventTypeSchema({
    titleRequired: t('validation.titleRequired'),
    durationStep: t('validation.durationStep', { step: DURATION_STEP_MINUTES }),
    durationRange: t('validation.durationRange', { max: MAX_DURATION_MINUTES }),
  });

  const methods = useForm<CreateEventTypeFormValues>({
    resolver: zodResolver(schema),
    defaultValues: DEFAULT_VALUES,
  });

  const onSubmit = async (values: CreateEventTypeFormValues) => {
    const result = await createEventType(values);

    if (result.error) {
      showToast('error', apiErrorMessage(result.error.code));
      return;
    }

    methods.reset(DEFAULT_VALUES);
    showToast('success', t('success', { title: result.data.title }));
  };

  return (
    <Form methods={methods} onSubmit={onSubmit}>
      <FormInputField<CreateEventTypeFormValues> name='title' label={t('fields.title')} />
      <FormTextareaField<CreateEventTypeFormValues> name='description' label={t('fields.description')} />
      <FormInputField<CreateEventTypeFormValues>
        name='durationMinutes'
        type='number'
        step={DURATION_STEP_MINUTES}
        min={DURATION_STEP_MINUTES}
        max={MAX_DURATION_MINUTES}
        label={t('fields.durationMinutes')}
      />
      <Button type='submit' color='primary' disabled={methods.formState.isSubmitting}>
        {t('submit')}
      </Button>
    </Form>
  );
};
