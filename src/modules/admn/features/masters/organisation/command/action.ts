'user server';

import { ActionState } from '@/src/shared';
import { Type } from './zschema';
import Service from './service';

export default async function reducer(
  prevState: ActionState<Type>,
  input: Type | null,
): Promise<ActionState<Type>> {
  return await Service.createOrUpdate(input);
}
