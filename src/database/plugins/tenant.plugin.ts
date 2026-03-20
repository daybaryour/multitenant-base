//Tenant enforcement plugin for mongoose

import { Schema, Query } from "mongoose";

export const tenantPlugin = (schema: Schema) => {
    // Add tenantId field to the schema
    schema.add({ tenantId: { type: String, required: true, index: true } });
    
    // Pre-save hook to ensure tenantId is set
    schema.pre(/^find/, function (this: Query<any, any>, next: any) {
        if (!this.getQuery().tenantId) {
            throw new Error('Tenant ID is required for all queries');
        }
        next();
    });
    
    // // Static method to find documents by tenantId
    // schema.statics.findByTenant = function (tenantId: string, filter: any = {}) {
    //     return this.find({ tenantId, ...filter });
    // };
    
    // // Static method to find one document by tenantId
    // schema.statics.findOneByTenant = function (tenantId: string, filter: any = {}) {
    //     return this.findOne({ tenantId, ...filter });
    // };
}