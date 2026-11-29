/** Generated Moolabs TypeScript SDK (moolabs-ts). */

export { Configuration, type ConfigurationParameters } from './configuration';
export { ApiError, type ApiResponse, type RequestOptions } from './runtime';
export * from './models';
export { AttributionDbTimeApi } from './api/attribution-db-time-api';
export { AttributionSignalsApi } from './api/attribution-signals-api';
export { CostEventsApi } from './api/cost-events-api';
export { CustomersApi } from './api/customers-api';
export { EntitlementsApi } from './api/entitlements-api';
export { EventsApi } from './api/events-api';
export { LedgerApi } from './api/ledger-api';
export { MeterSubscriptionsApi } from './api/meter-subscriptions-api';
export { SdkIngestApi } from './api/sdk-ingest-api';
export { SubjectsApi } from './api/subjects-api';
export { TenantConfigApi } from './api/tenant-config-api';
export { WalletsApi } from './api/wallets-api';

// ── DX wrapper exports (appended by generate.sh) ──
export { Moolabs, pascalToKebab } from './_dx_client';
export type { MoolabsOptions, LoggerFn } from './_dx_client';
export { IngestBuffer, IngestBufferFull } from './_dx_buffer';
export type { IngestBufferConfig } from './_dx_buffer';
export { Page } from './_dx_pagination';
export {
    MoolabsError,
    AuthenticationError,
    AuthorizationError,
    NotFoundError,
    ValidationError,
    RateLimitError,
    RetryableError,
    NetworkError,
} from './_dx_errors';
export type {
    MoolabsErrorOptions,
    ValidationErrorOptions,
    RateLimitErrorOptions,
} from './_dx_errors';
export { WebhookVerifier } from './_dx_webhooks';
export type { WebhookVerifierConfig } from './_dx_webhooks';
export {
    SUBDOMAIN_MAP,
    REGION_INGEST_MAP,
    DEFAULT_REGION,
    CAPABILITY_MAP,
    CAPABILITY_ORDER,
} from './_dx_routing';
export type { BackingClass, Backend } from './_dx_routing';
export { deriveHost, resolveEffectiveBaseUrl, stripPath } from './_dx_urls';
export type { Namespace, EventsNamespace } from './_dx_namespaces';
