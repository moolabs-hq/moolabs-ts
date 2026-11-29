/** Generated API client for tag MeterSubscriptions. */

import { Configuration } from '../configuration';
import { executeRequest, type ApiResponse, type RequestOptions } from '../runtime';
import type {
    Subscription,
    SubscriptionCreate,
    SubscriptionEdit,
    SubscriptionEditResult,
    SubscriptionExpanded,
    SubscriptionPaginatedResponse,
} from '../models';

export class MeterSubscriptionsApi {
    protected readonly configuration: Configuration;

    constructor(configuration?: Configuration) {
        this.configuration = configuration ?? new Configuration();
    }

    async listSubscriptions(customerId?: string, quoteOriginKey?: string, status?: unknown[], order?: string, orderBy?: string, page?: number, pageSize?: number, options?: RequestOptions): Promise<ApiResponse<SubscriptionPaginatedResponse>> {
        return executeRequest<SubscriptionPaginatedResponse>(this.configuration, {
            method: "GET",
            path: "/api/v1/subscriptions",
            queryParams: { "customerId": customerId, "quoteOriginKey": quoteOriginKey, "status": status, "order": order, "orderBy": orderBy, "page": page, "pageSize": pageSize },
            options,
        });
    }

    async createSubscription(subscriptionCreate: SubscriptionCreate, idempotencyKey?: string, options?: RequestOptions): Promise<ApiResponse<Subscription>> {
        return executeRequest<Subscription>(this.configuration, {
            method: "POST",
            path: "/api/v1/subscriptions",
            headerParams: { "Idempotency-Key": idempotencyKey !== undefined ? String(idempotencyKey) : undefined },
            body: subscriptionCreate,
            contentType: "application/json",
            options,
        });
    }

    async getSubscription(subscriptionId: string, at?: string, options?: RequestOptions): Promise<ApiResponse<SubscriptionExpanded>> {
        return executeRequest<SubscriptionExpanded>(this.configuration, {
            method: "GET",
            path: "/api/v1/subscriptions/{subscriptionId}",
            pathParams: { "subscriptionId": subscriptionId },
            queryParams: { "at": at },
            options,
        });
    }

    async editSubscription(subscriptionId: string, subscriptionEdit: SubscriptionEdit, options?: RequestOptions): Promise<ApiResponse<SubscriptionEditResult>> {
        return executeRequest<SubscriptionEditResult>(this.configuration, {
            method: "PATCH",
            path: "/api/v1/subscriptions/{subscriptionId}",
            pathParams: { "subscriptionId": subscriptionId },
            body: subscriptionEdit,
            contentType: "application/json",
            options,
        });
    }
}
