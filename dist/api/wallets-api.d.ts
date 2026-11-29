/** Generated API client for tag Wallets. */
import { Configuration } from '../configuration';
import { type ApiResponse, type RequestOptions } from '../runtime';
import type { BatchWalletsBySubjectsRequest, WalletResponse } from '../models';
export declare class WalletsApi {
    protected readonly configuration: Configuration;
    constructor(configuration?: Configuration);
    resolveTenantAndPool(subjectId: string, options?: RequestOptions): Promise<ApiResponse<unknown>>;
    listWalletsBySubjectsV1(batchWalletsBySubjectsRequest: BatchWalletsBySubjectsRequest, options?: RequestOptions): Promise<ApiResponse<unknown>>;
    getWallet(walletId: string, options?: RequestOptions): Promise<ApiResponse<WalletResponse>>;
}
