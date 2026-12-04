import {
  MakeQueryWithHelpersFind,
  MakeQueryWithHelpersFindOne,
  MakeHydratedDocument,
  OverrideType,
  SchemaSortDocument,
  FieldOperator,
  SchemaFilterQuery,
  SchemaProjection,
  CommandBase,
} from '@/src/shared';

import TENANT, { plan } from '../schema';
import Tenant from './model';
import { TenantSchemaType } from './mg_schema';
import { TenantDTO } from './zod_schema';
import { MongooseError } from 'mongoose';
import { connection } from 'next/server';

type TenantModel = typeof Tenant;

type TenantDocument = MakeHydratedDocument<
  TenantSchemaType,
  typeof TenantClass
>;

type TenantQueryWithHelpersFind = MakeQueryWithHelpersFind<
  TenantSchemaType,
  typeof TenantClass
>;
type TenantQueryWithHelpersFindOne = MakeQueryWithHelpersFindOne<
  TenantSchemaType,
  typeof TenantClass
>;

export class TenantClass extends CommandBase {
  async saveTenant(this: TenantDocument) {
    // console.log('save method');
    return await this.save();
  }

  async nameValidator(
    this: TenantDocument,
    value: string,
  ): Promise<{
    isValid: boolean;
    message?: string;
  }> {
    // console.log('name validator runs.');
    // If the name hasn't been changed, skip the DB query entirely for performance
    if (!this.isModified('name')) {
      return {
        isValid: true,
      };
    }
    // Use a case-insensitive regular expression for an exact match anchor
    const caseInsensitiveName = new RegExp(`^${value}$`, 'i');
    // Query the database looking for a duplicate name

    const existingDocs = await this.model(this.$model().modelName)
      .find({
        name: caseInsensitiveName,
      })
      .select('_id') // Optimize query performance by returning only the ID
      .lean(); // Skip Mongoose hydration overhead
    const duplicate = existingDocs.length > 0;
    if (duplicate) {
      // console.log(`existingDocs ${existingDocs.length}`);
      return {
        isValid: false,
        message:
          '{VALUE} is in use for an existing Tenant, please try another name',
      };

      // throw new Error(
      //   '{VALUE} is in use for an existing Tenant, please try another name',
      // );
    }
    return {
      isValid: true,
    };
  }

  async codeValidator(
    this: TenantDocument,
    value: string,
  ): Promise<{
    isValid: boolean;
    message?: string;
  }> {
    if (!this.isModified('code')) {
      return {
        isValid: true,
      };
    }

    const existingDocs = await this.model(this.$model().modelName)
      .find({
        code: value,
      })
      .select('_id') // Optimize query performance by returning only the ID
      .lean(); // Skip Mongoose hydration overhead

    const duplicate = existingDocs.length > 0;
    if (duplicate) {
      return {
        isValid: false,
        message:
          '{VALUE} is in use for an existing Tenant, please try another code',
      };
    }
    return {
      isValid: true,
    };
  }

  // get userLimit(): string | number {
  //   // const self = this as TenantDocument;
  //   return this.userLimit;
  // }

  // set userLimit(item: string | number) {
  //   //ToDo: typing issue, temporarily handling by the utility OverrideType
  //   const self = this as TenantDocument;
  //   self.userLimit = item;
  // }

  async onPreValidate(this: TenantDocument) {
    this.userLimit =
      plan[plan.findIndex((i) => i.value === this.plan)].userLimit;
  }

  static async createOrUpdateTenant(this: TenantModel, tenant: TenantDTO) {
    if (!tenant.id) {
      return await this.createTenant(tenant);
    } else {
      return await this.updateTenant(tenant.id, tenant);
    }
  }

  static async createTenant(tenant: TenantDTO) {
    const doc = new Tenant(tenant);
    doc.loadDTO(tenant);
    return await doc.saveTenant();
  }

  static async updateTenant(this: TenantModel, id: string, tenant: TenantDTO) {
    const doc = await this.find().byTenantId(id);
    doc.loadDTO(tenant);
    return await doc.saveTenant();
  }

  static async getTenant(this: TenantModel, id: string) {
    await connection();
    return this.find().byTenantId(id);
  }

  byTenantId(this: TenantQueryWithHelpersFind, id: string) {
    return this.findById(id).byNotFound(`tenantId = ${id}`).exec();
  }

  byNotFound(this: TenantQueryWithHelpersFindOne, queryName: string) {
    return this.orFail(Error(`Retrieval failed for the query : ${queryName}`));
    // return this.orFail(
    //   TenantClass.customError.createCustomError(
    //     500,
    //     'Retrieval failed',
    //     `Retrieval failed for the query : ${queryName}`,
    //   ),
    //);
  }

  loadDTO(this: TenantDocument, dto: TenantDTO) {
    this.name = dto.name;
    this.code = dto.code;
    this.plan = dto.plan;
    this.status = dto.status;
  }
}
