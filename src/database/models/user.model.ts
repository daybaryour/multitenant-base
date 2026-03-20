import mongoose, { Model, Document } from 'mongoose';
import { tenantPlugin } from '../plugins/tenant.plugin';

export interface IUser extends Document {
  email: string;
  password: string;
  tenantId: string;
}

const schema = new mongoose.Schema({
  email: { type: String, required: true },
  password: { type: String, required: true },
  tenantId: { type: String, required: true },
}, { timestamps: true });

schema.plugin(tenantPlugin);

export const User: Model<IUser> = mongoose.model<IUser>('User', schema);