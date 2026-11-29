/** Generated API client for tag Events. */

import { Configuration } from '../configuration';
import { executeRequest, type ApiResponse, type RequestOptions } from '../runtime';
import type {
    Event,
} from '../models';

export class EventsApi {
    protected readonly configuration: Configuration;

    constructor(configuration?: Configuration) {
        this.configuration = configuration ?? new Configuration();
    }

    async ingestEvents(event: Event, options?: RequestOptions): Promise<ApiResponse<void>> {
        return executeRequest<void>(this.configuration, {
            method: "POST",
            path: "/api/v1/events",
            body: event,
            contentType: "application/cloudevents+json",
            options,
        });
    }
}
