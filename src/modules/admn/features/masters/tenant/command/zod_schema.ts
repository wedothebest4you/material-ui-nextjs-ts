import { z } from 'zod';
import { secureString, secureNumber } from '@/src/shared/client';
import TENANT, { planEnum, statusEnum, userLimitEnum } from '../schema';

export const tenantDTO = z.object({
  // Trim and convert to uppercase immediately at the edge
  name: secureString().max(TENANT.name.length, TENANT.name.maxLength),

  code: secureString().max(TENANT.code.length, TENANT.code.maxLength),

  plan: z.enum(TENANT.plan.enum.value, TENANT.plan.enum.message),

  // planId: z.enum(planIdEnum, TENANT.plan.enum.message),
  // userLimit: z.union([
  //   z.literal(userLimitEnum.BASIC, 'error'),
  //   z.literal(userLimitEnum.STANDARD, 'error'),
  //   z.literal(userLimitEnum.UNLIMITED, 'error'),
  // ]),
  userLimit: z.union(
    [
      z.literal(TENANT.userLimit.enum.value[0]),
      z.literal(TENANT.userLimit.enum.value[1]),
      z.literal(TENANT.userLimit.enum.value[2]),
    ],
    TENANT.userLimit.enum.message,
  ),

  status: z.enum(TENANT.status.enum.value, TENANT.status.enum.message),

  // userLimit: z.union(
  //   TENANT.userLimit.enum.value.map((v) => z.literal(v)),
  //   TENANT.userLimit.enum.message,
  // ),
  id: z.string().optional(),
});

// Infer TypeScript Type for application use
export type TenantDTO = z.infer<typeof tenantDTO>;
export type TenantKeys = keyof TenantDTO;
