"use strict";
/** Generated API client for tag Events. */
Object.defineProperty(exports, "__esModule", { value: true });
exports.EventsApi = void 0;
const configuration_1 = require("../configuration");
const runtime_1 = require("../runtime");
class EventsApi {
    constructor(configuration) {
        this.configuration = configuration ?? new configuration_1.Configuration();
    }
    async ingestEvents(event, options) {
        return (0, runtime_1.executeRequest)(this.configuration, {
            method: "POST",
            path: "/api/v1/events",
            body: event,
            contentType: "application/cloudevents+json",
            options,
        });
    }
}
exports.EventsApi = EventsApi;
