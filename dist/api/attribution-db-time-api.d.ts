/** Generated API client for tag AttributionDbTime. */
import { Configuration } from '../configuration';
import { type ApiResponse, type RequestOptions } from '../runtime';
import type { DbTimeEvidenceBatchRequest, DbTimeEvidenceBatchResponse } from '../models';
export declare class AttributionDbTimeApi {
    protected readonly configuration: Configuration;
    constructor(configuration?: Configuration);
    ingestDbTimeBatchApiV1(dbTimeEvidenceBatchRequest: DbTimeEvidenceBatchRequest, options?: RequestOptions): Promise<ApiResponse<DbTimeEvidenceBatchResponse>>;
}
