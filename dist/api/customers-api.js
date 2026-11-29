"use strict";
/** Generated API client for tag Customers. */
Object.defineProperty(exports, "__esModule", { value: true });
exports.CustomersApi = void 0;
const configuration_1 = require("../configuration");
const runtime_1 = require("../runtime");
class CustomersApi {
    constructor(configuration) {
        this.configuration = configuration ?? new configuration_1.Configuration();
    }
    async createCustomer(customerCreate, options) {
        return (0, runtime_1.executeRequest)(this.configuration, {
            method: "POST",
            path: "/api/v1/customers",
            body: customerCreate,
            contentType: "application/json",
            options,
        });
    }
    async listCustomers(page, pageSize, order, orderBy, includeDeleted, key, keys, name, primaryEmail, subject, planKey, expand, options) {
        return (0, runtime_1.executeRequest)(this.configuration, {
            method: "GET",
            path: "/api/v1/customers",
            queryParams: { "page": page, "pageSize": pageSize, "order": order, "orderBy": orderBy, "includeDeleted": includeDeleted, "key": key, "keys": keys, "name": name, "primaryEmail": primaryEmail, "subject": subject, "planKey": planKey, "expand": expand },
            nonExplodedQueryParams: ["keys"],
            options,
        });
    }
    async getCustomer(customerIdOrKey, expand, options) {
        return (0, runtime_1.executeRequest)(this.configuration, {
            method: "GET",
            path: "/api/v1/customers/{customerIdOrKey}",
            pathParams: { "customerIdOrKey": customerIdOrKey },
            queryParams: { "expand": expand },
            options,
        });
    }
    async updateCustomer(customerIdOrKey, customerReplaceUpdate, options) {
        return (0, runtime_1.executeRequest)(this.configuration, {
            method: "PUT",
            path: "/api/v1/customers/{customerIdOrKey}",
            pathParams: { "customerIdOrKey": customerIdOrKey },
            body: customerReplaceUpdate,
            contentType: "application/json",
            options,
        });
    }
    async listCustomerSubscriptions(customerIdOrKey, status, order, orderBy, page, pageSize, options) {
        return (0, runtime_1.executeRequest)(this.configuration, {
            method: "GET",
            path: "/api/v1/customers/{customerIdOrKey}/subscriptions",
            pathParams: { "customerIdOrKey": customerIdOrKey },
            queryParams: { "status": status, "order": order, "orderBy": orderBy, "page": page, "pageSize": pageSize },
            options,
        });
    }
}
exports.CustomersApi = CustomersApi;
