/** Generated API client for tag Entitlements. */

import { Configuration } from '../configuration';
import { executeRequest, type ApiResponse, type RequestOptions } from '../runtime';
import type {
    CustomerAccess,
    EntitlementValue,
} from '../models';

export class EntitlementsApi {
    protected readonly configuration: Configuration;

    constructor(configuration?: Configuration) {
        this.configuration = configuration ?? new Configuration();
    }

    async getCustomerAccess(customerIdOrKey: string, options?: RequestOptions): Promise<ApiResponse<CustomerAccess>> {
        return executeRequest<CustomerAccess>(this.configuration, {
            method: "GET",
            path: "/api/v1/customers/{customerIdOrKey}/access",
            pathParams: { "customerIdOrKey": customerIdOrKey },
            options,
        });
    }

    async getCustomerEntitlementValue(customerIdOrKey: string, featureKey: string, time?: string, options?: RequestOptions): Promise<ApiResponse<EntitlementValue>> {
        return executeRequest<EntitlementValue>(this.configuration, {
            method: "GET",
            path: "/api/v1/customers/{customerIdOrKey}/entitlements/{featureKey}/value",
            pathParams: { "customerIdOrKey": customerIdOrKey, "featureKey": featureKey },
            queryParams: { "time": time },
            options,
        });
    }

    async getEntitlementValue(subjectIdOrKey: string, entitlementIdOrFeatureKey: string, time?: string, options?: RequestOptions): Promise<ApiResponse<EntitlementValue>> {
        return executeRequest<EntitlementValue>(this.configuration, {
            method: "GET",
            path: "/api/v1/subjects/{subjectIdOrKey}/entitlements/{entitlementIdOrFeatureKey}/value",
            pathParams: { "subjectIdOrKey": subjectIdOrKey, "entitlementIdOrFeatureKey": entitlementIdOrFeatureKey },
            queryParams: { "time": time },
            options,
        });
    }

    async getCustomerEntitlementValueV2(customerIdOrKey: string, entitlementIdOrFeatureKey: string, time?: string, options?: RequestOptions): Promise<ApiResponse<EntitlementValue>> {
        return executeRequest<EntitlementValue>(this.configuration, {
            method: "GET",
            path: "/api/v2/customers/{customerIdOrKey}/entitlements/{entitlementIdOrFeatureKey}/value",
            pathParams: { "customerIdOrKey": customerIdOrKey, "entitlementIdOrFeatureKey": entitlementIdOrFeatureKey },
            queryParams: { "time": time },
            options,
        });
    }
}
