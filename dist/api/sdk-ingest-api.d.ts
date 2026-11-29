/** Generated API client for tag SdkIngest. */
import { Configuration } from '../configuration';
import { type ApiResponse, type RequestOptions } from '../runtime';
import type { SDKBatchIngestRequest, SDKBatchIngestResponse } from '../models';
export declare class SdkIngestApi {
    protected readonly configuration: Configuration;
    constructor(configuration?: Configuration);
    ingestSdkSpans(sdkBatchIngestRequest: SDKBatchIngestRequest, options?: RequestOptions): Promise<ApiResponse<SDKBatchIngestResponse>>;
}
