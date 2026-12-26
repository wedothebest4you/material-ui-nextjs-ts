import { ActionState } from '@/src/shared';
import { startTransition, useEffect, useMemo } from 'react';
import {
  DefaultValues,
  FieldErrors,
  UseFormReset,
  type SubmitHandler,
} from 'react-hook-form';
import { CrudActions } from '@/src/shared';

export function createFormHelpers<T extends { [key: string]: any }>() {
  const useServerErrors = (state: ActionState<T>) => {
    return useMemo(() => {
      // if (state.status !== 'error' || !state.fieldErrors) return undefined;
      if (state.status === 'error' && state.fieldErrors) {
        const errors: FieldErrors = {};
        for (const [name, message] of Object.entries(state.fieldErrors)) {
          errors[name] = {
            type: 'server',
            message: message?.join(','),
          };
        }
        return errors;
      }
    }, [state]);
  };

  const useResetForm = (
    state: ActionState<T>,
    reset: UseFormReset<T>,
    defaults: DefaultValues<T>,
  ) => {
    return useEffect(() => {
      if (state.status === 'success') {
        reset(defaults);
      }
    }, [state.status]);
  };

  const onSubmit = (data: T, dispatchAction: (payload: T | null) => void) => {
    return () => startTransition(() => dispatchAction(data));
  };

  const clearSavedMessage = (
    state: ActionState<T>,
    dispatchAction: (payload: T | null) => void,
  ) => {
    if (state.status === 'success') {
      startTransition(() => {
        dispatchAction(null);
      });
    }
  };

  const getDefaults = (
    action: CrudActions,
    dto: { [key: string]: any },
    payload: T | undefined,
  ) => {
    const defaults = {
      ...(action === 'add'
        ? Object.fromEntries(Object.keys(dto).map((key) => [key, undefined]))
        : {}),
      ...payload,
    };
    return defaults;
  };

  return {
    useServerErrors,
    useResetForm,
    clearSavedMessage,
    onSubmit,
    getDefaults,
  };
}
