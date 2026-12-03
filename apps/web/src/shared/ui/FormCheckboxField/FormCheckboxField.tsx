'use client';

import type { ReactNode } from 'react';
import { type FieldValues, useFormContext, type UseControllerProps } from 'react-hook-form';

import { cn } from '../../lib/classnames';
import { Checkbox, type CheckboxProps } from '../Checkbox';
import { FormFieldContainer } from '../FormFieldContainer';

export type FormCheckboxFieldProps<T extends FieldValues> = Pick<UseControllerProps<T>, 'name'> & {
  legend?: ReactNode;
  label?: ReactNode;
  description?: ReactNode;
} & Omit<CheckboxProps, 'name' | 'checked' | 'defaultChecked' | 'onChange' | 'onBlur'>;

export const FormCheckboxField = <T extends FieldValues>(props: FormCheckboxFieldProps<T>) => {
  const { id, label, name, disabled, legend, size, ...rest } = props;

  const { formState, getFieldState, register } = useFormContext<T>();
  const { ref, name: registeredName, onBlur, onChange } = register(name);

  const inputId = id ?? registeredName;
  const fieldState = getFieldState(name, formState);
  const isInvalid = fieldState.invalid;

  return (
    <FormFieldContainer label={label} errorLabel={fieldState.error?.message} inputId={inputId} legend={legend}>
      <Checkbox
        {...rest}
        ref={ref}
        id={inputId}
        name={registeredName}
        disabled={disabled}
        className={cn(rest.className)}
        aria-invalid={isInvalid}
        color={isInvalid ? 'error' : rest.color}
        size={size}
        onBlur={onBlur}
        onChange={onChange}
      />
    </FormFieldContainer>
  );
};
