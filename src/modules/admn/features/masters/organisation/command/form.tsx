'use client';

import { startTransition, useActionState } from 'react';
import reducerAction from './action';
import dto, { Type } from './zschema';
import { CrudFormUIParams } from '@/src/shared';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { createFormHelpers } from './formHelpers';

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

  const formMethods = useForm<Type>({
    defaultValues: {},
    resolver: zodResolver(dto),
    mode: 'onBlur',
    shouldFocusError: true,
    errors: formHelpers.useServerErrors(state),
  });

  formHelpers.useResetForm(state, formMethods.reset, {});

  return <form></form>;
}
