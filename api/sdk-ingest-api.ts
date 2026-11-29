/** Generated API client for tag SdkIngest. */

import { Configuration } from '../configuration';
import { executeRequest, type ApiResponse, type RequestOptions } from '../runtime';
import type {
    SDKBatchIngestRequest,
    SDKBatchIngestResponse,
} from '../models';

export class SdkIngestApi {
    protected readonly configuration: Configuration;

    constructor(configuration?: Configuration) {
        this.configuration = configuration ?? new Configuration();
    }

    async ingestSdkSpans(sdkBatchIngestRequest: SDKBatchIngestRequest, options?: RequestOptions): Promise<ApiResponse<SDKBatchIngestResponse>> {
        return executeRequest<SDKBatchIngestResponse>(this.configuration, {
            method: "POST",
            path: "/api/v1/ingest/batch",
            body: sdkBatchIngestRequest,
            contentType: "application/json",
            options,
        });
    }
}
