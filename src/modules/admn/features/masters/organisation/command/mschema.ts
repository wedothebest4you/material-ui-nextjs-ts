import { pojo } from '../general/pojo';
import { SchemaDefinition, InferSchemaType } from 'mongoose';
import { createCommandSchema } from '@/src/shared';

const obj = {
  name: {
    type: String,
    required: pojo.name.required,
  },
  code: {
    type: String,
    required: pojo.name.required,
  },
} as const satisfies SchemaDefinition;

const schema = createCommandSchema(obj);
type Type = InferSchemaType<typeof schema>;

export default schema;
export { type Type };
