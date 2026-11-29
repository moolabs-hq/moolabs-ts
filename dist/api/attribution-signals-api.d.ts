/** Generated API client for tag AttributionSignals. */
import { Configuration } from '../configuration';
import { type ApiResponse, type RequestOptions } from '../runtime';
import type { AttributionSignalRequest, AttributionSignalResponse } from '../models';
export declare class AttributionSignalsApi {
    protected readonly configuration: Configuration;
    constructor(configuration?: Configuration);
    ingestSignals(attributionSignalRequest: AttributionSignalRequest, options?: RequestOptions): Promise<ApiResponse<AttributionSignalResponse>>;
}
