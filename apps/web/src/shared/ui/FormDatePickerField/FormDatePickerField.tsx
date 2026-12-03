'use client';

import type { ReactNode } from 'react';
import { Controller, type FieldValues, useFormContext, type UseControllerProps } from 'react-hook-form';

import { cn } from '../../lib/classnames';
import { parseLocalIsoDate, serializeLocalIsoDate } from '../../lib/dates';
import { DatePicker, type DatePickerProps } from '../DatePicker';
import { FormFieldContainer } from '../FormFieldContainer';

export type FormDatePickerFieldProps<T extends FieldValues> = Pick<UseControllerProps<T>, 'name'> & {
  legend: ReactNode;
  label?: ReactNode;
  disabled?: boolean;
  id?: string;
  fieldClassName?: string;
} & Omit<DatePickerProps, 'selected' | 'onSelect' | 'id'>;

export const FormDatePickerField = <T extends FieldValues>(props: FormDatePickerFieldProps<T>) => {
  const { id, label, name, disabled, fieldClassName, legend, size, ...rest } = props;

  const { control, formState, getFieldState } = useFormContext<T>();

  const inputId = id ?? name;
  const fieldState = getFieldState(name, formState);
  const isInvalid = fieldState.invalid;

  return (
    <FormFieldContainer
      label={label}
      className={fieldClassName}
      errorLabel={fieldState.error?.message}
      inputId={inputId}
      legend={legend}
    >
      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <DatePicker
            {...rest}
            id={inputId}
            selected={field.value ? (parseLocalIsoDate(field.value) ?? undefined) : undefined}
            color={isInvalid ? 'error' : rest.color}
            size={size}
            triggerClassName={cn('w-full', rest.triggerClassName)}
            triggerDisabled={disabled}
            onSelect={date => field.onChange(date instanceof Date ? serializeLocalIsoDate(date) : undefined)}
          />
        )}
      />
    </FormFieldContainer>
  );
};
