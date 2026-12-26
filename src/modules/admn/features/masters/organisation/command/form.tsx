'use client';

import { startTransition, useActionState } from 'react';
import reducerAction from './action';
import dto, { Type } from './zschema';
import { CrudFormUIParams } from '@/src/shared';
import { useForm, FormProvider, SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { createFormHelpers } from './formHelpers';
import MastersActionspace from '../../masters-actionspace';
import { StdTextField } from '@/src/shared/client';
import { pojo } from '../general/pojo';

export default function Form({
  action,
  entityId,
  data,
}: CrudFormUIParams<Type>) {
  // add form defaults here
  const [state, dispatchAction, isPending] = useActionState(reducerAction, {
    status: 'idle',
  });

  const formHelpers = createFormHelpers<Type>();
  const formDefaults = formHelpers.getDefaults(action, dto, data);
  const clearSavedMessage = formHelpers.clearSavedMessage.bind(
    null,
    state,
    dispatchAction,
  );

  const formMethods = useForm<Type>({
    defaultValues: formDefaults,
    resolver: zodResolver(dto),
    mode: 'onBlur',
    shouldFocusError: true,
    errors: formHelpers.useServerErrors(state),
  });

  formHelpers.useResetForm(state, formMethods.reset, formDefaults);

  return (
    <FormProvider {...formMethods}>
      <form
        onInput={clearSavedMessage}
        onClick={clearSavedMessage}
        noValidate
        onSubmit={formMethods.handleSubmit((data) =>
          formHelpers.onSubmit(data, dispatchAction),
        )}
      >
        <MastersActionspace
          state={state}
          action={action}
          isDirty={formMethods.formState.isDirty}
        >
          <StdTextField
            name="name"
            label={pojo.name.label}
            required
            action={action}
          />
        </MastersActionspace>
      </form>
    </FormProvider>
  );
}
