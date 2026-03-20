//Queue Service (tenant aware)

import { asyncContext } from "../middleware/context.middleware";    
import { createEmailQueue } from "../queues/email.queue";

export const queueService = {
    async sendEmail(data) {
        const tenantId = asyncContext.getStore()?.tenantId;

        const queue = createEmailQueue(tenantId);

        await queue.add("send-email", data);
    }
}