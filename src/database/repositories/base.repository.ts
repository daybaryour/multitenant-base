import { Model, Document, QueryFilter } from "mongoose";
import { asyncContext } from "../../middleware/context.middleware";

export class BaseRepository<T extends Document> {
    constructor(private model: Model<T>) {}

    private getTenantId(): string {
      const store = asyncContext.getStore();
      if (!store?.tenantId) { throw new Error('No tenant context'); }
      return store.tenantId;
    }

    async find(query: QueryFilter<T> = {}) {
        return this.model.find({
            ...query,
            tenantId: this.getTenantId()
        });
    }

    create(data: Partial<T>) {
        return this.model.create({
            ...data,
            tenantId: this.getTenantId()
        });
    }
}