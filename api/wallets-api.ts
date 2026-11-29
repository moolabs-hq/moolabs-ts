/** Generated API client for tag Wallets. */

import { Configuration } from '../configuration';
import { executeRequest, type ApiResponse, type RequestOptions } from '../runtime';
import type {
    BatchWalletsBySubjectsRequest,
    WalletResponse,
} from '../models';

export class WalletsApi {
    protected readonly configuration: Configuration;

    constructor(configuration?: Configuration) {
        this.configuration = configuration ?? new Configuration();
    }

    async resolveTenantAndPool(subjectId: string, options?: RequestOptions): Promise<ApiResponse<unknown>> {
        return executeRequest<unknown>(this.configuration, {
            method: "GET",
            path: "/v1/wallets/resolve",
            queryParams: { "subject_id": subjectId },
            options,
        });
    }

    async listWalletsBySubjectsV1(batchWalletsBySubjectsRequest: BatchWalletsBySubjectsRequest, options?: RequestOptions): Promise<ApiResponse<unknown>> {
        return executeRequest<unknown>(this.configuration, {
            method: "POST",
            path: "/v1/wallets/by-subjects",
            body: batchWalletsBySubjectsRequest,
            contentType: "application/json",
            options,
        });
    }

    async getWallet(walletId: string, options?: RequestOptions): Promise<ApiResponse<WalletResponse>> {
        return executeRequest<WalletResponse>(this.configuration, {
            method: "GET",
            path: "/v1/wallets/{wallet_id}",
            pathParams: { "wallet_id": walletId },
            options,
        });
    }
}
