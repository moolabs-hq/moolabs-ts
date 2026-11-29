/** Generated API client for tag Customers. */
import { Configuration } from '../configuration';
import { type ApiResponse, type RequestOptions } from '../runtime';
import type { Customer, CustomerCreate, CustomerPaginatedResponse, CustomerReplaceUpdate, SubscriptionPaginatedResponse } from '../models';
export declare class CustomersApi {
    protected readonly configuration: Configuration;
    constructor(configuration?: Configuration);
    createCustomer(customerCreate: CustomerCreate, options?: RequestOptions): Promise<ApiResponse<Customer>>;
    listCustomers(page?: number, pageSize?: number, order?: string, orderBy?: string, includeDeleted?: boolean, key?: string, keys?: unknown[], name?: string, primaryEmail?: string, subject?: string, planKey?: string, expand?: unknown[], options?: RequestOptions): Promise<ApiResponse<CustomerPaginatedResponse>>;
    getCustomer(customerIdOrKey: string, expand?: unknown[], options?: RequestOptions): Promise<ApiResponse<Customer>>;
    updateCustomer(customerIdOrKey: string, customerReplaceUpdate: CustomerReplaceUpdate, options?: RequestOptions): Promise<ApiResponse<Customer>>;
    listCustomerSubscriptions(customerIdOrKey: string, status?: unknown[], order?: string, orderBy?: string, page?: number, pageSize?: number, options?: RequestOptions): Promise<ApiResponse<SubscriptionPaginatedResponse>>;
}
