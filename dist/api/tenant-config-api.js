"use strict";
/** Generated API client for tag TenantConfig. */
Object.defineProperty(exports, "__esModule", { value: true });
exports.TenantConfigApi = void 0;
const configuration_1 = require("../configuration");
const runtime_1 = require("../runtime");
class TenantConfigApi {
    constructor(configuration) {
        this.configuration = configuration ?? new configuration_1.Configuration();
    }
    async getTenantConfig(options) {
        return (0, runtime_1.executeRequest)(this.configuration, {
            method: "GET",
            path: "/v1/tenant/config",
            options,
        });
    }
}
exports.TenantConfigApi = TenantConfigApi;
