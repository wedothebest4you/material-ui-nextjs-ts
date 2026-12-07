'use client';

import { Stack, Typography, TextField, MenuItem } from '@mui/material';
import ServerActionSubmit from '../../master-form-header';
import tenatReducerAction from './action';
import { startTransition, useActionState, useEffect, useMemo } from 'react';
import {
  useForm,
  FormProvider,
  type SubmitHandler,
  FieldErrors,
} from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { TenantDTO, tenantDTO, TenantKeys } from './zod_schema';
import TENANT, { plan, planEnumLabels } from '../schema';
import StdTextField from '../controlled_std_text_field';
import StdTextFieldSelect from '../controlled_std_text_field_select';
import { CrudFormUIParams } from '@/src/shared';

export default function TenantFormUI({
  action,
  entityId,
  data,
}: CrudFormUIParams<TenantDTO>) {
  const formDefaults =
    action === 'add'
      ? {
          status: TENANT.status.enum.value[0],
        }
      : {
          id: entityId,
          name: data.name,
          code: data.code,
          plan: data.plan,
          status:
            action === 'delete' ? TENANT.status.enum.value[1] : data.status,
          userLimit: data.userLimit,
        };

  const [state, dispacthAction, isPending] = useActionState(
    tenatReducerAction,
    { status: 'idle' },
  );

  const serverErrors = useMemo(() => {
    if (state.status !== 'error' || !state.fieldErrors) return undefined;
    const errors: FieldErrors<TenantDTO> = {};
    for (const [name, message] of Object.entries(state.fieldErrors)) {
      errors[name as TenantKeys] = { type: 'server', message };
    }
    return errors;
  }, [state]);

  const methods = useForm<TenantDTO>({
    defaultValues: formDefaults,
    resolver: zodResolver(tenantDTO),
    mode: 'onBlur',
    shouldFocusError: true,
    errors: serverErrors,
  });

  const onSubmit: SubmitHandler<TenantDTO> = (data) =>
    startTransition(() => dispacthAction(data));

  useEffect(() => {
    if (state.status === 'success') {
      // if (state.status === 'success' && methods.formState.isSubmitSuccessful) {
      methods.reset(formDefaults);
    }
  }, [state.status]);

  const clearSavedMessage = () => {
    if (state.status === 'success') {
      startTransition(() => {
        dispacthAction(null);
      });
    }
  };

  return (
    <FormProvider {...methods}>
      <form
        onInput={clearSavedMessage}
        noValidate
        onSubmit={methods.handleSubmit(onSubmit)}
      >
        <Stack direction="row" spacing={3} sx={{ ml: 4 }}>
          <Typography variant="h4">{action} Tenant</Typography>
          {<ServerActionSubmit action={action} />}
        </Stack>
        <Stack spacing={3} sx={{ mt: 3, ml: 5 }}>
          {state.status === 'error' && state.kind && (
            <>
              <Typography variant="subtitle1" color="error">
                {state.kind}
              </Typography>
              <Typography variant="subtitle2" color="error">
                {state.message}
              </Typography>
            </>
          )}
          {state.status !== 'error' && state.message && (
            <Typography variant="subtitle1" color="primary">
              {state.message}
            </Typography>
          )}

          <StdTextField
            name="name"
            label={TENANT.name.label}
            helperText={TENANT.name.helpText}
            required
            action={action}
          />
          <StdTextField
            name="code"
            label={TENANT.code.label}
            helperText={TENANT.name.helpText}
            required
            action={action}
          />
          <StdTextFieldSelect
            name="plan"
            label={TENANT.plan.label}
            options={{
              data: plan,
              labels: planEnumLabels,
            }}
            required
            action={action}
            onChange={(event) => {
              const index = plan.findIndex(
                (i) => i.value === event.target.value,
              );
              // methods.setValue('userLimit', TENANT.userLimit.enum.value[index]);
              methods.setValue('userLimit', plan[index].userLimit, {
                shouldValidate: true,
              });
              // errors[name as TenantKeys] = { type: 'server', message };
            }}
          ></StdTextFieldSelect>
          <StdTextField
            name="userLimit"
            label={TENANT.userLimit.label}
            disabled
            required
            action={action}
          />
          <StdTextFieldSelect
            name="status"
            label={TENANT.status.label}
            options={TENANT.status.enum.value}
            required
            disabled
            // defaultValue="Active"
          ></StdTextFieldSelect>
        </Stack>
      </form>
    </FormProvider>
  );
}
