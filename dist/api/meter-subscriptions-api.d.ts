/** Generated API client for tag MeterSubscriptions. */
import { Configuration } from '../configuration';
import { type ApiResponse, type RequestOptions } from '../runtime';
import type { Subscription, SubscriptionCreate, SubscriptionEdit, SubscriptionEditResult, SubscriptionExpanded, SubscriptionPaginatedResponse } from '../models';
export declare class MeterSubscriptionsApi {
    protected readonly configuration: Configuration;
    constructor(configuration?: Configuration);
    listSubscriptions(customerId?: string, quoteOriginKey?: string, status?: unknown[], order?: string, orderBy?: string, page?: number, pageSize?: number, options?: RequestOptions): Promise<ApiResponse<SubscriptionPaginatedResponse>>;
    createSubscription(subscriptionCreate: SubscriptionCreate, idempotencyKey?: string, options?: RequestOptions): Promise<ApiResponse<Subscription>>;
    getSubscription(subscriptionId: string, at?: string, options?: RequestOptions): Promise<ApiResponse<SubscriptionExpanded>>;
    editSubscription(subscriptionId: string, subscriptionEdit: SubscriptionEdit, options?: RequestOptions): Promise<ApiResponse<SubscriptionEditResult>>;
}
