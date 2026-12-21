import { z } from 'zod';
import { pojo } from '../general/pojo';
import { secureString } from '@/src/shared/client';

const dto = z.object({
  name: secureString().max(pojo.name.length, pojo.name.maxLengthText),
  code: secureString().max(pojo.code.length, pojo.code.maxLengthText),
  id: z.string().optional(),
});

export default dto;
export type Type = z.infer<typeof dto>;
