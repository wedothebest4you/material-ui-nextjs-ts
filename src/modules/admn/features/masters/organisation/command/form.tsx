'use client';

import { useActionState } from 'react';
import reducerAction from './action';
import { Type } from './zschema';
import { CrudFormUIParams } from '@/src/shared';

export default function Form({
  action,
  entityId,
  data,
}: CrudFormUIParams<Type>) {
  // add form defaults here
  const [state, dispatchAction, isPending] = useActionState(reducerAction, {
    status: 'idle',
  });
  return <form></form>;
}
