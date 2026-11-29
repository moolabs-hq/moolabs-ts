"use strict";
/** Generated Moolabs TypeScript SDK (moolabs-ts). */
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.stripPath = exports.resolveEffectiveBaseUrl = exports.deriveHost = exports.CAPABILITY_ORDER = exports.CAPABILITY_MAP = exports.DEFAULT_REGION = exports.REGION_INGEST_MAP = exports.SUBDOMAIN_MAP = exports.WebhookVerifier = exports.NetworkError = exports.RetryableError = exports.RateLimitError = exports.ValidationError = exports.NotFoundError = exports.AuthorizationError = exports.AuthenticationError = exports.MoolabsError = exports.Page = exports.IngestBufferFull = exports.IngestBuffer = exports.pascalToKebab = exports.Moolabs = exports.WalletsApi = exports.TenantConfigApi = exports.SubjectsApi = exports.SdkIngestApi = exports.MeterSubscriptionsApi = exports.LedgerApi = exports.EventsApi = exports.EntitlementsApi = exports.CustomersApi = exports.CostEventsApi = exports.AttributionSignalsApi = exports.AttributionDbTimeApi = exports.ApiError = exports.Configuration = void 0;
var configuration_1 = require("./configuration");
Object.defineProperty(exports, "Configuration", { enumerable: true, get: function () { return configuration_1.Configuration; } });
var runtime_1 = require("./runtime");
Object.defineProperty(exports, "ApiError", { enumerable: true, get: function () { return runtime_1.ApiError; } });
__exportStar(require("./models"), exports);
var attribution_db_time_api_1 = require("./api/attribution-db-time-api");
Object.defineProperty(exports, "AttributionDbTimeApi", { enumerable: true, get: function () { return attribution_db_time_api_1.AttributionDbTimeApi; } });
var attribution_signals_api_1 = require("./api/attribution-signals-api");
Object.defineProperty(exports, "AttributionSignalsApi", { enumerable: true, get: function () { return attribution_signals_api_1.AttributionSignalsApi; } });
var cost_events_api_1 = require("./api/cost-events-api");
Object.defineProperty(exports, "CostEventsApi", { enumerable: true, get: function () { return cost_events_api_1.CostEventsApi; } });
var customers_api_1 = require("./api/customers-api");
Object.defineProperty(exports, "CustomersApi", { enumerable: true, get: function () { return customers_api_1.CustomersApi; } });
var entitlements_api_1 = require("./api/entitlements-api");
Object.defineProperty(exports, "EntitlementsApi", { enumerable: true, get: function () { return entitlements_api_1.EntitlementsApi; } });
var events_api_1 = require("./api/events-api");
Object.defineProperty(exports, "EventsApi", { enumerable: true, get: function () { return events_api_1.EventsApi; } });
var ledger_api_1 = require("./api/ledger-api");
Object.defineProperty(exports, "LedgerApi", { enumerable: true, get: function () { return ledger_api_1.LedgerApi; } });
var meter_subscriptions_api_1 = require("./api/meter-subscriptions-api");
Object.defineProperty(exports, "MeterSubscriptionsApi", { enumerable: true, get: function () { return meter_subscriptions_api_1.MeterSubscriptionsApi; } });
var sdk_ingest_api_1 = require("./api/sdk-ingest-api");
Object.defineProperty(exports, "SdkIngestApi", { enumerable: true, get: function () { return sdk_ingest_api_1.SdkIngestApi; } });
var subjects_api_1 = require("./api/subjects-api");
Object.defineProperty(exports, "SubjectsApi", { enumerable: true, get: function () { return subjects_api_1.SubjectsApi; } });
var tenant_config_api_1 = require("./api/tenant-config-api");
Object.defineProperty(exports, "TenantConfigApi", { enumerable: true, get: function () { return tenant_config_api_1.TenantConfigApi; } });
var wallets_api_1 = require("./api/wallets-api");
Object.defineProperty(exports, "WalletsApi", { enumerable: true, get: function () { return wallets_api_1.WalletsApi; } });
// ── DX wrapper exports (appended by generate.sh) ──
var _dx_client_1 = require("./_dx_client");
Object.defineProperty(exports, "Moolabs", { enumerable: true, get: function () { return _dx_client_1.Moolabs; } });
Object.defineProperty(exports, "pascalToKebab", { enumerable: true, get: function () { return _dx_client_1.pascalToKebab; } });
var _dx_buffer_1 = require("./_dx_buffer");
Object.defineProperty(exports, "IngestBuffer", { enumerable: true, get: function () { return _dx_buffer_1.IngestBuffer; } });
Object.defineProperty(exports, "IngestBufferFull", { enumerable: true, get: function () { return _dx_buffer_1.IngestBufferFull; } });
var _dx_pagination_1 = require("./_dx_pagination");
Object.defineProperty(exports, "Page", { enumerable: true, get: function () { return _dx_pagination_1.Page; } });
var _dx_errors_1 = require("./_dx_errors");
Object.defineProperty(exports, "MoolabsError", { enumerable: true, get: function () { return _dx_errors_1.MoolabsError; } });
Object.defineProperty(exports, "AuthenticationError", { enumerable: true, get: function () { return _dx_errors_1.AuthenticationError; } });
Object.defineProperty(exports, "AuthorizationError", { enumerable: true, get: function () { return _dx_errors_1.AuthorizationError; } });
Object.defineProperty(exports, "NotFoundError", { enumerable: true, get: function () { return _dx_errors_1.NotFoundError; } });
Object.defineProperty(exports, "ValidationError", { enumerable: true, get: function () { return _dx_errors_1.ValidationError; } });
Object.defineProperty(exports, "RateLimitError", { enumerable: true, get: function () { return _dx_errors_1.RateLimitError; } });
Object.defineProperty(exports, "RetryableError", { enumerable: true, get: function () { return _dx_errors_1.RetryableError; } });
Object.defineProperty(exports, "NetworkError", { enumerable: true, get: function () { return _dx_errors_1.NetworkError; } });
var _dx_webhooks_1 = require("./_dx_webhooks");
Object.defineProperty(exports, "WebhookVerifier", { enumerable: true, get: function () { return _dx_webhooks_1.WebhookVerifier; } });
var _dx_routing_1 = require("./_dx_routing");
Object.defineProperty(exports, "SUBDOMAIN_MAP", { enumerable: true, get: function () { return _dx_routing_1.SUBDOMAIN_MAP; } });
Object.defineProperty(exports, "REGION_INGEST_MAP", { enumerable: true, get: function () { return _dx_routing_1.REGION_INGEST_MAP; } });
Object.defineProperty(exports, "DEFAULT_REGION", { enumerable: true, get: function () { return _dx_routing_1.DEFAULT_REGION; } });
Object.defineProperty(exports, "CAPABILITY_MAP", { enumerable: true, get: function () { return _dx_routing_1.CAPABILITY_MAP; } });
Object.defineProperty(exports, "CAPABILITY_ORDER", { enumerable: true, get: function () { return _dx_routing_1.CAPABILITY_ORDER; } });
var _dx_urls_1 = require("./_dx_urls");
Object.defineProperty(exports, "deriveHost", { enumerable: true, get: function () { return _dx_urls_1.deriveHost; } });
Object.defineProperty(exports, "resolveEffectiveBaseUrl", { enumerable: true, get: function () { return _dx_urls_1.resolveEffectiveBaseUrl; } });
Object.defineProperty(exports, "stripPath", { enumerable: true, get: function () { return _dx_urls_1.stripPath; } });
