"use strict";
/** Generated API client for tag CostEvents. */
Object.defineProperty(exports, "__esModule", { value: true });
exports.CostEventsApi = void 0;
const configuration_1 = require("../configuration");
const runtime_1 = require("../runtime");
class CostEventsApi {
    constructor(configuration) {
        this.configuration = configuration ?? new configuration_1.Configuration();
    }
    async ingestEvent(costEventIngest, options) {
        return (0, runtime_1.executeRequest)(this.configuration, {
            method: "POST",
            path: "/api/v1/cost/ingest",
            body: costEventIngest,
            contentType: "application/json",
            options,
        });
    }
    async ingestEventsBatch(batchIngestRequest, options) {
        return (0, runtime_1.executeRequest)(this.configuration, {
            method: "POST",
            path: "/api/v1/cost/ingest/batch",
            body: batchIngestRequest,
            contentType: "application/json",
            options,
        });
    }
    async submitAdjustment(costAdjustmentCreate, options) {
        return (0, runtime_1.executeRequest)(this.configuration, {
            method: "POST",
            path: "/api/v1/cost/adjustments",
            body: costAdjustmentCreate,
            contentType: "application/json",
            options,
        });
    }
}
exports.CostEventsApi = CostEventsApi;
