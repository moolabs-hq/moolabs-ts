/** Generated API client for tag Entitlements. */
import { Configuration } from '../configuration';
import { type ApiResponse, type RequestOptions } from '../runtime';
import type { CustomerAccess, EntitlementValue } from '../models';
export declare class EntitlementsApi {
    protected readonly configuration: Configuration;
    constructor(configuration?: Configuration);
    getCustomerAccess(customerIdOrKey: string, options?: RequestOptions): Promise<ApiResponse<CustomerAccess>>;
    getCustomerEntitlementValue(customerIdOrKey: string, featureKey: string, time?: string, options?: RequestOptions): Promise<ApiResponse<EntitlementValue>>;
    getEntitlementValue(subjectIdOrKey: string, entitlementIdOrFeatureKey: string, time?: string, options?: RequestOptions): Promise<ApiResponse<EntitlementValue>>;
    getCustomerEntitlementValueV2(customerIdOrKey: string, entitlementIdOrFeatureKey: string, time?: string, options?: RequestOptions): Promise<ApiResponse<EntitlementValue>>;
}
