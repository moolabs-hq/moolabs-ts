/** Generated API client for tag CostEvents. */
import { Configuration } from '../configuration';
import { type ApiResponse, type RequestOptions } from '../runtime';
import type { BatchIngestRequest, CostAdjustmentCreate, CostAdjustmentResponse, CostEventIngest, CostEventResponse } from '../models';
export declare class CostEventsApi {
    protected readonly configuration: Configuration;
    constructor(configuration?: Configuration);
    ingestEvent(costEventIngest: CostEventIngest, options?: RequestOptions): Promise<ApiResponse<CostEventResponse>>;
    ingestEventsBatch(batchIngestRequest: BatchIngestRequest, options?: RequestOptions): Promise<ApiResponse<unknown>>;
    submitAdjustment(costAdjustmentCreate: CostAdjustmentCreate, options?: RequestOptions): Promise<ApiResponse<CostAdjustmentResponse>>;
}
