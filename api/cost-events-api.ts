/** Generated API client for tag CostEvents. */

import { Configuration } from '../configuration';
import { executeRequest, type ApiResponse, type RequestOptions } from '../runtime';
import type {
    BatchIngestRequest,
    CostAdjustmentCreate,
    CostAdjustmentResponse,
    CostEventIngest,
    CostEventResponse,
} from '../models';

export class CostEventsApi {
    protected readonly configuration: Configuration;

    constructor(configuration?: Configuration) {
        this.configuration = configuration ?? new Configuration();
    }

    async ingestEvent(costEventIngest: CostEventIngest, options?: RequestOptions): Promise<ApiResponse<CostEventResponse>> {
        return executeRequest<CostEventResponse>(this.configuration, {
            method: "POST",
            path: "/api/v1/cost/ingest",
            body: costEventIngest,
            contentType: "application/json",
            options,
        });
    }

    async ingestEventsBatch(batchIngestRequest: BatchIngestRequest, options?: RequestOptions): Promise<ApiResponse<unknown>> {
        return executeRequest<unknown>(this.configuration, {
            method: "POST",
            path: "/api/v1/cost/ingest/batch",
            body: batchIngestRequest,
            contentType: "application/json",
            options,
        });
    }

    async submitAdjustment(costAdjustmentCreate: CostAdjustmentCreate, options?: RequestOptions): Promise<ApiResponse<CostAdjustmentResponse>> {
        return executeRequest<CostAdjustmentResponse>(this.configuration, {
            method: "POST",
            path: "/api/v1/cost/adjustments",
            body: costAdjustmentCreate,
            contentType: "application/json",
            options,
        });
    }
}
