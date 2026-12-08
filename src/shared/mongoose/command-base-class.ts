import ServiceBase from './service-base-class';
import { ActionState } from '../types';
import { flattenError, keyof, z, ZodError } from 'zod';
import mongoose from 'mongoose';

export default class CommandBase extends ServiceBase {
  static zodErrorToActionState<T>(zodError: ZodError<T>): ActionState<T> {
    const flattenError = z.flattenError(zodError);
    // if (flattenError.fieldErrors !== undefined) {
    //   fieldErrors = flattenError.fieldErrors;
    // }
    return {
      status: 'error',
      message: flattenError.formErrors.join(','),
      fieldErrors: flattenError.fieldErrors,
    };
  }
  static mongoErrorToActionState<T>(
    err: unknown,
    // entity: Record<string, Record<string, string> | string>,
  ): ActionState<T> {
    const fieldErrors: { [P in keyof T]?: string[] | undefined } = {};
    // console.log(`err ${JSON.stringify(err)}`);
    // console.log(`err.name ${(err as Error).name}`);
    if (err instanceof mongoose.Error.ValidationError) {
      // console.log(`instanceOf checked passed `);
      for (const [path, issue] of Object.entries(err.errors)) {
        // console.log(`iteration happens, path & issue ${path} ${issue}`);
        // if (
        //   issue instanceof mongoose.Error.ValidatorError ||
        //   issue instanceof mongoose.Error.CastError
        // ) {
        fieldErrors[path as keyof T]?.push(issue.message);
        // } else {
        //   errMsg.push(`${err.name} : ${err.message}`);
        // }
      }
      // console.log(`fieldErrors : ${JSON.stringify(fieldErrors)}`);
      // console.log(err);
      return {
        status: 'error',
        kind: 'Data Validation Error(s)',
        // message: err.message,
        fieldErrors: fieldErrors,
      };
    }
    if (err instanceof mongoose.mongo.MongoServerError) {
      if (err.code === 11000) {
        const keysAndValues = Object.entries(err.errorResponse.keyValue).map(
          ([key, value]) => `${key}:${value}`,
          //   {
          //   if (typeof entity[key] == 'object' && 'label' in entity[key]) {
          //     return `${entity[key].label}:${value}`;
          //   } else {
          //     `${entity[key]}:${value}`;
          //   }
          // },
        );
        return {
          status: 'error',
          kind: 'Duplicate Document Error',
          message: `An another document exists with the key(s):value(s) -  ${keysAndValues}`,
        };
      }
      if (err.code == 121) {
        return {
          status: 'error',
          kind: err.errmsg,
          message: `${JSON.stringify(err.errInfo?.details.clausesNotSatisfied)}`,
        };
      }
      return {
        status: 'error',
        kind: 'Database Server Error',
        message: `${err.message}`,
      };
    }
    if (err instanceof mongoose.Error.DocumentNotFoundError) {
      return {
        status: 'error',
        kind: err.name,
        message: err.message,
      };
    }
    if (err instanceof Error) {
      return {
        status: 'error',
        kind: 'JavaScript Error',
        message: `${err}`,
      };
    }
    return {
      status: 'error',
      kind: 'Unknown Error',
      message: `Some unknown error occured : ${JSON.stringify(err)}`,
    };
  }
}
