"use strict";
/** Generated API client for tag AttributionSignals. */
Object.defineProperty(exports, "__esModule", { value: true });
exports.AttributionSignalsApi = void 0;
const configuration_1 = require("../configuration");
const runtime_1 = require("../runtime");
class AttributionSignalsApi {
    constructor(configuration) {
        this.configuration = configuration ?? new configuration_1.Configuration();
    }
    async ingestSignals(attributionSignalRequest, options) {
        return (0, runtime_1.executeRequest)(this.configuration, {
            method: "POST",
            path: "/api/v1/attribution/signals",
            body: attributionSignalRequest,
            contentType: "application/json",
            options,
        });
    }
}
exports.AttributionSignalsApi = AttributionSignalsApi;
