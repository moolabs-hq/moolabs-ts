"use strict";
/** Generated API client for tag AttributionDbTime. */
Object.defineProperty(exports, "__esModule", { value: true });
exports.AttributionDbTimeApi = void 0;
const configuration_1 = require("../configuration");
const runtime_1 = require("../runtime");
class AttributionDbTimeApi {
    constructor(configuration) {
        this.configuration = configuration ?? new configuration_1.Configuration();
    }
    async ingestDbTimeBatchApiV1(dbTimeEvidenceBatchRequest, options) {
        return (0, runtime_1.executeRequest)(this.configuration, {
            method: "POST",
            path: "/api/v1/attribution/db-time/evidence-batches",
            body: dbTimeEvidenceBatchRequest,
            contentType: "application/json",
            options,
        });
    }
}
exports.AttributionDbTimeApi = AttributionDbTimeApi;
