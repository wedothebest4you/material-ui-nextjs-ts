'use client';

import tenatReducerAction from './action';
import { startTransition, useActionState, useEffect, useMemo } from 'react';
import {
  useForm,
  FormProvider,
  type SubmitHandler,
  FieldErrors,
  DefaultValues,
} from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { TenantDTO, TenantKeys, tenantDTO } from './zod_schema';
import TENANT, { plan, planEnumLabels, statusEnum } from '../schema';
import { StdTextField, StdTextFieldSelect } from '@/shared/client';
import { CrudFormUIParams } from '@/src/shared';
import MastersActionspace from '../../masters-actionspace';

export default function TenantFormUI({
  action,
  entityId,
  data,
}: CrudFormUIParams<TenantDTO>) {
  const formDefaults: DefaultValues<TenantDTO> =
    action === 'add'
      ? {
          id: undefined,
          name: undefined,
          code: undefined,
          plan: undefined,
          status: statusEnum.ACTIVE,
          userLimit: undefined,
        }
      : {
          id: entityId,
          name: data.name,
          code: data.code,
          plan: data.plan,
          status: data.status,
          // status: action === 'delete' ? statusEnum.DISABLED : data.status,
          userLimit: data.userLimit,
        };

  const [state, dispacthAction, isPending] = useActionState(
    tenatReducerAction,
    { status: 'idle' },
  );

  const serverErrors = useMemo(() => {
    if (state.status == 'error' && state.fieldErrors) {
      const errors: FieldErrors = {};
      for (const [name, message] of Object.entries(state.fieldErrors)) {
        errors[name] = {
          type: 'server',
          message: message.join(','),
        };
      }
      return errors;
    }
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
      {/* <Container maxWidth="sm"> */}
      <form
        onInput={clearSavedMessage}
        onClick={clearSavedMessage}
        noValidate
        onSubmit={methods.handleSubmit(onSubmit)}
      >
        <MastersActionspace
          state={state}
          action={action}
          isDirty={methods.formState.isDirty}
        >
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
            disabled={action !== 'delete'}
            // defaultValue="Active"
          ></StdTextFieldSelect>
        </MastersActionspace>
      </form>
      {/* </Container> */}
    </FormProvider>
  );
}
