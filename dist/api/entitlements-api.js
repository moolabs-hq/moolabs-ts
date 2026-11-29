"use strict";
/** Generated API client for tag Entitlements. */
Object.defineProperty(exports, "__esModule", { value: true });
exports.EntitlementsApi = void 0;
const configuration_1 = require("../configuration");
const runtime_1 = require("../runtime");
class EntitlementsApi {
    constructor(configuration) {
        this.configuration = configuration ?? new configuration_1.Configuration();
    }
    async getCustomerAccess(customerIdOrKey, options) {
        return (0, runtime_1.executeRequest)(this.configuration, {
            method: "GET",
            path: "/api/v1/customers/{customerIdOrKey}/access",
            pathParams: { "customerIdOrKey": customerIdOrKey },
            options,
        });
    }
    async getCustomerEntitlementValue(customerIdOrKey, featureKey, time, options) {
        return (0, runtime_1.executeRequest)(this.configuration, {
            method: "GET",
            path: "/api/v1/customers/{customerIdOrKey}/entitlements/{featureKey}/value",
            pathParams: { "customerIdOrKey": customerIdOrKey, "featureKey": featureKey },
            queryParams: { "time": time },
            options,
        });
    }
    async getEntitlementValue(subjectIdOrKey, entitlementIdOrFeatureKey, time, options) {
        return (0, runtime_1.executeRequest)(this.configuration, {
            method: "GET",
            path: "/api/v1/subjects/{subjectIdOrKey}/entitlements/{entitlementIdOrFeatureKey}/value",
            pathParams: { "subjectIdOrKey": subjectIdOrKey, "entitlementIdOrFeatureKey": entitlementIdOrFeatureKey },
            queryParams: { "time": time },
            options,
        });
    }
    async getCustomerEntitlementValueV2(customerIdOrKey, entitlementIdOrFeatureKey, time, options) {
        return (0, runtime_1.executeRequest)(this.configuration, {
            method: "GET",
            path: "/api/v2/customers/{customerIdOrKey}/entitlements/{entitlementIdOrFeatureKey}/value",
            pathParams: { "customerIdOrKey": customerIdOrKey, "entitlementIdOrFeatureKey": entitlementIdOrFeatureKey },
            queryParams: { "time": time },
            options,
        });
    }
}
exports.EntitlementsApi = EntitlementsApi;
