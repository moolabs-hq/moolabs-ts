/** Generated API client for tag Events. */
import { Configuration } from '../configuration';
import { type ApiResponse, type RequestOptions } from '../runtime';
import type { Event } from '../models';
export declare class EventsApi {
    protected readonly configuration: Configuration;
    constructor(configuration?: Configuration);
    ingestEvents(event: Event, options?: RequestOptions): Promise<ApiResponse<void>>;
}
