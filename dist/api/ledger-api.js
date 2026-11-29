"use strict";
/** Generated API client for tag Ledger. */
Object.defineProperty(exports, "__esModule", { value: true });
exports.LedgerApi = void 0;
const configuration_1 = require("../configuration");
const runtime_1 = require("../runtime");
class LedgerApi {
    constructor(configuration) {
        this.configuration = configuration ?? new configuration_1.Configuration();
    }
    async getWalletState(walletId, tenantId, poolId, asOf, consistency, effectiveAsOf, recordedAsOf, consistentView, options) {
        return (0, runtime_1.executeRequest)(this.configuration, {
            method: "GET",
            path: "/v1/ledger/state",
            queryParams: { "wallet_id": walletId, "tenant_id": tenantId, "pool_id": poolId, "as_of": asOf, "consistency": consistency, "effective_as_of": effectiveAsOf, "recorded_as_of": recordedAsOf, "consistent_view": consistentView },
            options,
        });
    }
    async getWalletStatesBatch(batchWalletStateRequest, options) {
        return (0, runtime_1.executeRequest)(this.configuration, {
            method: "POST",
            path: "/v1/ledger/state/batch",
            body: batchWalletStateRequest,
            contentType: "application/json",
            options,
        });
    }
    async getLedgerBalance(poolId, walletId, asOfEffectiveAt, tenantId, asOfRecordedAt, options) {
        return (0, runtime_1.executeRequest)(this.configuration, {
            method: "GET",
            path: "/v1/ledger/balance",
            queryParams: { "tenant_id": tenantId, "pool_id": poolId, "wallet_id": walletId, "as_of_effective_at": asOfEffectiveAt, "as_of_recorded_at": asOfRecordedAt },
            options,
        });
    }
}
exports.LedgerApi = LedgerApi;
