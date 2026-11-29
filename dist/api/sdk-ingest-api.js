"use strict";
/** Generated API client for tag SdkIngest. */
Object.defineProperty(exports, "__esModule", { value: true });
exports.SdkIngestApi = void 0;
const configuration_1 = require("../configuration");
const runtime_1 = require("../runtime");
class SdkIngestApi {
    constructor(configuration) {
        this.configuration = configuration ?? new configuration_1.Configuration();
    }
    async ingestSdkSpans(sdkBatchIngestRequest, options) {
        return (0, runtime_1.executeRequest)(this.configuration, {
            method: "POST",
            path: "/api/v1/ingest/batch",
            body: sdkBatchIngestRequest,
            contentType: "application/json",
            options,
        });
    }
}
exports.SdkIngestApi = SdkIngestApi;
