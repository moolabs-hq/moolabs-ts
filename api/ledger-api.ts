/** Generated API client for tag Ledger. */

import { Configuration } from '../configuration';
import { executeRequest, type ApiResponse, type RequestOptions } from '../runtime';
import type {
    BatchWalletStateRequest,
    BatchWalletStateResponse,
} from '../models';

export class LedgerApi {
    protected readonly configuration: Configuration;

    constructor(configuration?: Configuration) {
        this.configuration = configuration ?? new Configuration();
    }

    async getWalletState(walletId: string, tenantId?: string, poolId?: string, asOf?: string, consistency?: string, effectiveAsOf?: string, recordedAsOf?: string, consistentView?: boolean, options?: RequestOptions): Promise<ApiResponse<unknown>> {
        return executeRequest<unknown>(this.configuration, {
            method: "GET",
            path: "/v1/ledger/state",
            queryParams: { "wallet_id": walletId, "tenant_id": tenantId, "pool_id": poolId, "as_of": asOf, "consistency": consistency, "effective_as_of": effectiveAsOf, "recorded_as_of": recordedAsOf, "consistent_view": consistentView },
            options,
        });
    }

    async getWalletStatesBatch(batchWalletStateRequest: BatchWalletStateRequest, options?: RequestOptions): Promise<ApiResponse<BatchWalletStateResponse>> {
        return executeRequest<BatchWalletStateResponse>(this.configuration, {
            method: "POST",
            path: "/v1/ledger/state/batch",
            body: batchWalletStateRequest,
            contentType: "application/json",
            options,
        });
    }

    async getLedgerBalance(poolId: string, walletId: string, asOfEffectiveAt: string, tenantId?: string, asOfRecordedAt?: string, options?: RequestOptions): Promise<ApiResponse<unknown>> {
        return executeRequest<unknown>(this.configuration, {
            method: "GET",
            path: "/v1/ledger/balance",
            queryParams: { "tenant_id": tenantId, "pool_id": poolId, "wallet_id": walletId, "as_of_effective_at": asOfEffectiveAt, "as_of_recorded_at": asOfRecordedAt },
            options,
        });
    }
}
