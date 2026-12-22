import { MakeModel } from '@/src/shared';
import schema, { type Type } from './mschema';
import classOrg, { type ClassType } from './domain';
import { loadClassCustom } from '@/src/shared';
import mongoose from 'mongoose';
import { pojo } from '../general/pojo';

type CombinedModel = MakeModel<Type, ClassType>;
loadClassCustom(classOrg, schema);

delete mongoose.models[pojo.entity];
const Model = mongoose.model<any, CombinedModel>(pojo.entity, schema);
export default Model;
