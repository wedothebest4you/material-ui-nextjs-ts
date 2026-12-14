import Tenant from './model';
import { TenantDTO, tenantDTO, TenantKeys } from './zod_schema';
import { TenantSchemaType } from './mg_schema';
import { CommandBase, type ActionState } from '@/src/shared';
import mongoose from 'mongoose';
import TENANT from '../schema';
import { MongoServerError } from 'mongodb';
import { updateTag } from 'next/cache';
import { notFound } from 'next/navigation';

// console.log('mongoose version', mongoose.version);
// import ServiceBase from '@/src/shared/mongoose/service-base-class';

// export default class TenantService extends ServiceBase {
export default class TenantService extends CommandBase {
  static async createOrUpdateTenant(
    tenantInput: unknown,
  ): Promise<ActionState<TenantDTO>> {
    // if (!(tenant instanceof FormData)) {
    //   throw ServiceBase.customError.createCustomError(
    //     400,
    //     'Invalid input',
    //     'The form input conatains invalid data',
    //   );
    //   // throw Error('Invalid formData');
    // }
    // const rawData = Object.fromEntries(tenant.entries());
    if (!tenantInput) {
      return { status: 'idle' };
    }
    const cleanData = tenantDTO.safeParse(tenantInput);
    // console.log(`service composer ${cleanData.success}`);

    if (!cleanData.success) {
      // const fieldErrors: Partial<Record<TenantKeys, string>> = {};
      // for (const issue of cleanData.error.issues) {
      //   const name = issue.path[0] as TenantKeys;
      //   fieldErrors[name] = issue.message;
      // }
      // console.log(fieldErrors);
      return this.zodErrorToActionState(cleanData.error);
    }
    try {
      await Tenant.createOrUpdateTenant(cleanData.data);
      // const doc = await new Tenant(cleanData.data).save();

      // console.log(`doc ${doc} ${doc.collection.name}`);
      updateTag(TENANT.queryViewName);
      return { status: 'success', message: 'Data Saved Successfully' };
    } catch (err) {
      return this.mongoErrorToActionState<TenantSchemaType>(err);
    }
  }

  static async getTenant(id: string) {
    const doc = await Tenant.getTenant(id);
    return doc;
  }
}
