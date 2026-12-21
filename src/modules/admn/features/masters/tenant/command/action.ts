'use server';
import { type ActionState } from '@/src/shared';
import TenantService from './service';
import { TenantDTO, TenantKeys } from './zod_schema';

export default async function tenatReducerAction(
  prevState: ActionState<TenantDTO>,
  tenantInput: TenantDTO | null,
): Promise<ActionState<TenantDTO>> {
  // try {
  //   return TenantService.createOrUpdateTenant(tenantInput);
  // } catch (error) {
  //   return {
  //     status: 'error',
  //     message: 'Failed to create the Tenant',
  //   };
  // }
  return await TenantService.createOrUpdateTenant(tenantInput);
}
