/** Generated API client for tag Customers. */

import { Configuration } from '../configuration';
import { executeRequest, type ApiResponse, type RequestOptions } from '../runtime';
import type {
    Customer,
    CustomerCreate,
    CustomerPaginatedResponse,
    CustomerReplaceUpdate,
    SubscriptionPaginatedResponse,
} from '../models';

export class CustomersApi {
    protected readonly configuration: Configuration;

    constructor(configuration?: Configuration) {
        this.configuration = configuration ?? new Configuration();
    }

    async createCustomer(customerCreate: CustomerCreate, options?: RequestOptions): Promise<ApiResponse<Customer>> {
        return executeRequest<Customer>(this.configuration, {
            method: "POST",
            path: "/api/v1/customers",
            body: customerCreate,
            contentType: "application/json",
            options,
        });
    }

    async listCustomers(page?: number, pageSize?: number, order?: string, orderBy?: string, includeDeleted?: boolean, key?: string, keys?: unknown[], name?: string, primaryEmail?: string, subject?: string, planKey?: string, expand?: unknown[], options?: RequestOptions): Promise<ApiResponse<CustomerPaginatedResponse>> {
        return executeRequest<CustomerPaginatedResponse>(this.configuration, {
            method: "GET",
            path: "/api/v1/customers",
            queryParams: { "page": page, "pageSize": pageSize, "order": order, "orderBy": orderBy, "includeDeleted": includeDeleted, "key": key, "keys": keys, "name": name, "primaryEmail": primaryEmail, "subject": subject, "planKey": planKey, "expand": expand },
            nonExplodedQueryParams: ["keys"],
            options,
        });
    }

    async getCustomer(customerIdOrKey: string, expand?: unknown[], options?: RequestOptions): Promise<ApiResponse<Customer>> {
        return executeRequest<Customer>(this.configuration, {
            method: "GET",
            path: "/api/v1/customers/{customerIdOrKey}",
            pathParams: { "customerIdOrKey": customerIdOrKey },
            queryParams: { "expand": expand },
            options,
        });
    }

    async updateCustomer(customerIdOrKey: string, customerReplaceUpdate: CustomerReplaceUpdate, options?: RequestOptions): Promise<ApiResponse<Customer>> {
        return executeRequest<Customer>(this.configuration, {
            method: "PUT",
            path: "/api/v1/customers/{customerIdOrKey}",
            pathParams: { "customerIdOrKey": customerIdOrKey },
            body: customerReplaceUpdate,
            contentType: "application/json",
            options,
        });
    }

    async listCustomerSubscriptions(customerIdOrKey: string, status?: unknown[], order?: string, orderBy?: string, page?: number, pageSize?: number, options?: RequestOptions): Promise<ApiResponse<SubscriptionPaginatedResponse>> {
        return executeRequest<SubscriptionPaginatedResponse>(this.configuration, {
            method: "GET",
            path: "/api/v1/customers/{customerIdOrKey}/subscriptions",
            pathParams: { "customerIdOrKey": customerIdOrKey },
            queryParams: { "status": status, "order": order, "orderBy": orderBy, "page": page, "pageSize": pageSize },
            options,
        });
    }
}
