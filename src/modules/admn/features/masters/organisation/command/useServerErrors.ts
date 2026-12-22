import { ActionState } from '@/src/shared';
import { useMemo } from 'react';
import { FieldErrors } from 'react-hook-form';

const memoisedServerErrors = useMemo(
  () =>
    <T extends { [key: string]: any }>(state: ActionState<T>) => {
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
      } else {
        return undefined;
      }
    },
  [],
);
