/** Generated API client for tag TenantConfig. */
import { Configuration } from '../configuration';
import { type ApiResponse, type RequestOptions } from '../runtime';
import type { TenantConfigResponse } from '../models';
export declare class TenantConfigApi {
    protected readonly configuration: Configuration;
    constructor(configuration?: Configuration);
    getTenantConfig(options?: RequestOptions): Promise<ApiResponse<TenantConfigResponse>>;
}
