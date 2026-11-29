/**
 * Capability → backing-class routing map for the normalized Moolabs SDK.
 *
 * TypeScript port of sdks/dx/python/moolabs/_dx_routing.py — cross-language
 * parity asserted by the automated parity job (BE Task H). Drift between
 * Python and TypeScript here fails the build.
 *
 * See _dx_routing.py for full design notes; this file is intentionally a
 * one-to-one mirror.
 */

export interface BackingClass {
    readonly apiClass: string;   // e.g. "EventsApi" — must match an actual generated module
    readonly backend: Backend;
}

export type Backend = 'bff' | 'meter' | 'arc' | 'acute';

/**
 * Backend → subdomain prefix. Customer's `baseUrl` is the root domain
 * (default "moolabs.com"); the SDK prepends `https://{subdomain}.` per call.
 * Customer code never types any of these subdomain strings.
 *
 * 'acute' added per sdk-cost-capability-acute-backing US-008 (T-11) —
 * drives the cost capability direct to `acute.{baseUrl}` instead of the
 * BFF cost-ingest-proxy router.
 */
export const SUBDOMAIN_MAP: Readonly<Record<Backend, string>> = {
    bff:   'api',
    meter: 'meter',
    arc:   'arc',
    acute: 'acute',
} as const;

/**
 * Region → ingest-host subdomain. Retained for cross-language parity and
 * as forward-compat metadata for discovery-returned regional URLs. The SDK
 * no longer composes `https://ingest.{regionCode}.{baseUrl}` locally —
 * regional URL selection is BFF's responsibility (F2 chain step 2
 * discovery). When discovery is unavailable or fails, the SDK falls through
 * directly to `meter.{baseUrl}/api/v1/events` (see `_dx_urls.ts` step 4
 * and contracts §3.5 historical note).
 *
 * Mirrors BFF's REGION_INGEST_MAP in
 * services/moolabs-app/bff/app/api/v1/tenant_config.py. Drift would still
 * surface as wrong-region ingest in discovery responses; values are kept
 * identical by convention. Update both sides together.
 */
export const REGION_INGEST_MAP: Readonly<Record<string, string>> = {
    'us-east-1':      'us',
    'us-west-2':      'us',
    'ap-southeast-1': 'ap',
    'eu-west-1':      'eu',
} as const;

/** Fallback region when the SDK has no other signal (today: always us-east). */
export const DEFAULT_REGION = 'us-east-1';


/**
 * Capability → backing classes. The 11 customer-facing namespaces frozen
 * by contracts §3.2. `portal` intentionally excluded (UI-only, O3 closure).
 *
 * O4 verified zero method-name collisions across all multi-class
 * capabilities (enumerated against moolabs-py@main). Sub-accessor pattern
 * remains a documented contingency for Arc but is not exercised today.
 */
export const CAPABILITY_MAP: Readonly<Record<string, readonly BackingClass[]>> = {
    usage: [
        { apiClass: 'EventsApi', backend: 'meter' },
    ],
    customers: [
        { apiClass: 'CustomersApi', backend: 'meter' },
        { apiClass: 'SubjectsApi',  backend: 'meter' },
    ],
    subscriptions: [
        { apiClass: 'MeterSubscriptionsApi', backend: 'meter' },
    ],
    entitlements: [
        { apiClass: 'EntitlementsApi', backend: 'meter' },
    ],
    wallets: [
        { apiClass: 'WalletsApi', backend: 'bff' },
    ],
    credits: [
        { apiClass: 'LedgerApi', backend: 'bff' },
    ],
    cost: [
        { apiClass: 'CostEventsApi', backend: 'acute' },
        { apiClass: 'SdkIngestApi',  backend: 'acute' },
    ],
} as const;


/**
 * Ordered list of public runtime capabilities for stable iteration.
 */
export const CAPABILITY_ORDER: readonly string[] = [
    'usage',
    'customers',
    'subscriptions',
    'entitlements',
    'wallets',
    'credits',
    'cost',
] as const;


/**
 * Runtime self-consistency check — invoked at module load. Mirrors
 * _dx_routing.py's _validate_routing(): fail fast on backend / order /
 * empty-capability drift so a config bug surfaces at import, not on a
 * mysterious method call.
 */
function validateRouting(): void {
    const validBackends = new Set(Object.keys(SUBDOMAIN_MAP));
    const capSet = new Set(Object.keys(CAPABILITY_MAP));
    const orderSet = new Set(CAPABILITY_ORDER);

    if (capSet.size !== orderSet.size) {
        throw new Error(
            `CAPABILITY_MAP (${capSet.size}) vs CAPABILITY_ORDER (${orderSet.size}) size drift`
        );
    }
    for (const c of capSet) {
        if (!orderSet.has(c)) {
            throw new Error(`capability ${c} in CAPABILITY_MAP but not CAPABILITY_ORDER`);
        }
    }
    for (const c of orderSet) {
        if (!capSet.has(c)) {
            throw new Error(`capability ${c} in CAPABILITY_ORDER but not CAPABILITY_MAP`);
        }
    }
    for (const [capability, classes] of Object.entries(CAPABILITY_MAP)) {
        if (classes.length === 0) {
            throw new Error(
                `capability ${capability} has no backing classes — every namespace must back at least one class`
            );
        }
        for (const bc of classes) {
            if (!validBackends.has(bc.backend)) {
                throw new Error(
                    `capability ${capability} class ${bc.apiClass} declares backend ${bc.backend!}` +
                    ` which is not in SUBDOMAIN_MAP (known: ${[...validBackends].sort().join(', ')})`
                );
            }
        }
    }
}

validateRouting();
