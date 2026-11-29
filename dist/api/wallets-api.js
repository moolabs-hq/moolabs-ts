"use strict";
/** Generated API client for tag Wallets. */
Object.defineProperty(exports, "__esModule", { value: true });
exports.WalletsApi = void 0;
const configuration_1 = require("../configuration");
const runtime_1 = require("../runtime");
class WalletsApi {
    constructor(configuration) {
        this.configuration = configuration ?? new configuration_1.Configuration();
    }
    async resolveTenantAndPool(subjectId, options) {
        return (0, runtime_1.executeRequest)(this.configuration, {
            method: "GET",
            path: "/v1/wallets/resolve",
            queryParams: { "subject_id": subjectId },
            options,
        });
    }
    async listWalletsBySubjectsV1(batchWalletsBySubjectsRequest, options) {
        return (0, runtime_1.executeRequest)(this.configuration, {
            method: "POST",
            path: "/v1/wallets/by-subjects",
            body: batchWalletsBySubjectsRequest,
            contentType: "application/json",
            options,
        });
    }
    async getWallet(walletId, options) {
        return (0, runtime_1.executeRequest)(this.configuration, {
            method: "GET",
            path: "/v1/wallets/{wallet_id}",
            pathParams: { "wallet_id": walletId },
            options,
        });
    }
}
exports.WalletsApi = WalletsApi;
