/** Generated API client for tag AttributionSignals. */

import { Configuration } from '../configuration';
import { executeRequest, type ApiResponse, type RequestOptions } from '../runtime';
import type {
    AttributionSignalRequest,
    AttributionSignalResponse,
} from '../models';

export class AttributionSignalsApi {
    protected readonly configuration: Configuration;

    constructor(configuration?: Configuration) {
        this.configuration = configuration ?? new Configuration();
    }

    async ingestSignals(attributionSignalRequest: AttributionSignalRequest, options?: RequestOptions): Promise<ApiResponse<AttributionSignalResponse>> {
        return executeRequest<AttributionSignalResponse>(this.configuration, {
            method: "POST",
            path: "/api/v1/attribution/signals",
            body: attributionSignalRequest,
            contentType: "application/json",
            options,
        });
    }
}
