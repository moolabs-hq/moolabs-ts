/** Generated API client for tag TenantConfig. */

import { Configuration } from '../configuration';
import { executeRequest, type ApiResponse, type RequestOptions } from '../runtime';
import type {
    TenantConfigResponse,
} from '../models';

export class TenantConfigApi {
    protected readonly configuration: Configuration;

    constructor(configuration?: Configuration) {
        this.configuration = configuration ?? new Configuration();
    }

    async getTenantConfig(options?: RequestOptions): Promise<ApiResponse<TenantConfigResponse>> {
        return executeRequest<TenantConfigResponse>(this.configuration, {
            method: "GET",
            path: "/v1/tenant/config",
            options,
        });
    }
}
