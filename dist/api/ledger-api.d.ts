/** Generated API client for tag Ledger. */
import { Configuration } from '../configuration';
import { type ApiResponse, type RequestOptions } from '../runtime';
import type { BatchWalletStateRequest, BatchWalletStateResponse } from '../models';
export declare class LedgerApi {
    protected readonly configuration: Configuration;
    constructor(configuration?: Configuration);
    getWalletState(walletId: string, tenantId?: string, poolId?: string, asOf?: string, consistency?: string, effectiveAsOf?: string, recordedAsOf?: string, consistentView?: boolean, options?: RequestOptions): Promise<ApiResponse<unknown>>;
    getWalletStatesBatch(batchWalletStateRequest: BatchWalletStateRequest, options?: RequestOptions): Promise<ApiResponse<BatchWalletStateResponse>>;
    getLedgerBalance(poolId: string, walletId: string, asOfEffectiveAt: string, tenantId?: string, asOfRecordedAt?: string, options?: RequestOptions): Promise<ApiResponse<unknown>>;
}
