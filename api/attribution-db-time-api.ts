/** Generated API client for tag AttributionDbTime. */

import { Configuration } from '../configuration';
import { executeRequest, type ApiResponse, type RequestOptions } from '../runtime';
import type {
    DbTimeEvidenceBatchRequest,
    DbTimeEvidenceBatchResponse,
} from '../models';

export class AttributionDbTimeApi {
    protected readonly configuration: Configuration;

    constructor(configuration?: Configuration) {
        this.configuration = configuration ?? new Configuration();
    }

    async ingestDbTimeBatchApiV1(dbTimeEvidenceBatchRequest: DbTimeEvidenceBatchRequest, options?: RequestOptions): Promise<ApiResponse<DbTimeEvidenceBatchResponse>> {
        return executeRequest<DbTimeEvidenceBatchResponse>(this.configuration, {
            method: "POST",
            path: "/api/v1/attribution/db-time/evidence-batches",
            body: dbTimeEvidenceBatchRequest,
            contentType: "application/json",
            options,
        });
    }
}
