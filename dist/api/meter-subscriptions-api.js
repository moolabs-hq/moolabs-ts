"use strict";
/** Generated API client for tag MeterSubscriptions. */
Object.defineProperty(exports, "__esModule", { value: true });
exports.MeterSubscriptionsApi = void 0;
const configuration_1 = require("../configuration");
const runtime_1 = require("../runtime");
class MeterSubscriptionsApi {
    constructor(configuration) {
        this.configuration = configuration ?? new configuration_1.Configuration();
    }
    async listSubscriptions(customerId, quoteOriginKey, status, order, orderBy, page, pageSize, options) {
        return (0, runtime_1.executeRequest)(this.configuration, {
            method: "GET",
            path: "/api/v1/subscriptions",
            queryParams: { "customerId": customerId, "quoteOriginKey": quoteOriginKey, "status": status, "order": order, "orderBy": orderBy, "page": page, "pageSize": pageSize },
            options,
        });
    }
    async createSubscription(subscriptionCreate, idempotencyKey, options) {
        return (0, runtime_1.executeRequest)(this.configuration, {
            method: "POST",
            path: "/api/v1/subscriptions",
            headerParams: { "Idempotency-Key": idempotencyKey !== undefined ? String(idempotencyKey) : undefined },
            body: subscriptionCreate,
            contentType: "application/json",
            options,
        });
    }
    async getSubscription(subscriptionId, at, options) {
        return (0, runtime_1.executeRequest)(this.configuration, {
            method: "GET",
            path: "/api/v1/subscriptions/{subscriptionId}",
            pathParams: { "subscriptionId": subscriptionId },
            queryParams: { "at": at },
            options,
        });
    }
    async editSubscription(subscriptionId, subscriptionEdit, options) {
        return (0, runtime_1.executeRequest)(this.configuration, {
            method: "PATCH",
            path: "/api/v1/subscriptions/{subscriptionId}",
            pathParams: { "subscriptionId": subscriptionId },
            body: subscriptionEdit,
            contentType: "application/json",
            options,
        });
    }
}
exports.MeterSubscriptionsApi = MeterSubscriptionsApi;
