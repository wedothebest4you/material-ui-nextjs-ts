import { ActionState, CommandBase } from '@/src/shared';
import { Type } from './zschema';

export default class Service extends CommandBase {
  static async createOrUpdate(input: unknown): Promise<ActionState<Type>> {
    return { status: 'idle' };
  }
}
