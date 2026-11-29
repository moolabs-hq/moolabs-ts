/**
 * Native-fetch HTTP transport shared by generated Moolabs API classes.
 */

import { Configuration } from './configuration';

export interface RequestOptions {
    headers?: Record<string, string>;
    signal?: AbortSignal;
}

export interface ApiResponse<T> {
    data: T;
    status: number;
    headers: Headers;
}

export class ApiError extends Error {
    public readonly status: number;
    public readonly statusText: string;
    public readonly body: string;
    public readonly response: { status: number; data: unknown };

    constructor(status: number, statusText: string, body: string, data?: unknown) {
        super(`HTTP ${status} ${statusText}${body ? `: ${body.slice(0, 500)}` : ''}`);
        this.name = 'ApiError';
        this.status = status;
        this.statusText = statusText;
        this.body = body;
        this.response = { status, data: data ?? body };
    }
}

export interface CallParams {
    method: string;
    path: string;
    pathParams?: Record<string, string | number | boolean>;
    queryParams?: Record<string, unknown>;
    nonExplodedQueryParams?: readonly string[];
    headerParams?: Record<string, string | undefined>;
    body?: unknown;
    contentType?: string;
    options?: RequestOptions;
}

export async function executeRequest<T>(
    config: Configuration,
    params: CallParams,
): Promise<ApiResponse<T>> {
    let resolvedPath = params.path;
    if (params.pathParams) {
        for (const [key, val] of Object.entries(params.pathParams)) {
            const raw = String(val);
            if (raw === '' || raw === '.' || raw === '..') {
                throw new Error(
                    `path parameter '${key}' must not be empty or dot-segment ('${raw}')`,
                );
            }
            resolvedPath = resolvedPath.replace(
                `{${key}}`,
                encodeURIComponent(raw),
            );
        }
    }

    const url = new URL(`${config.basePath}${resolvedPath}`);
    const nonExploded = new Set(params.nonExplodedQueryParams ?? []);
    if (params.queryParams) {
        for (const [key, val] of Object.entries(params.queryParams)) {
            if (val === undefined || val === null) continue;
            if (Array.isArray(val)) {
                if (nonExploded.has(key)) {
                    url.searchParams.set(key, val.map((item) => String(item)).join(','));
                } else {
                    for (const item of val) {
                        url.searchParams.append(key, String(item));
                    }
                }
            } else {
                url.searchParams.set(key, String(val));
            }
        }
    }

    const headers: Record<string, string> = {
        Accept: 'application/json',
        ...config.headers,
    };
    const auth = await config.getAuthHeader();
    if (auth) {
        headers.Authorization = auth;
    }
    if (params.headerParams) {
        for (const [key, val] of Object.entries(params.headerParams)) {
            if (val !== undefined) headers[key] = val;
        }
    }
    if (params.options?.headers) {
        Object.assign(headers, params.options.headers);
    }

    let bodyPayload: string | undefined;
    if (params.body !== undefined) {
        headers['Content-Type'] = params.contentType ?? 'application/json';
        bodyPayload = JSON.stringify(params.body);
    }

    const fetchFn = config.fetch ?? globalThis.fetch;
    const resp = await fetchFn(url.toString(), {
        method: params.method,
        headers,
        body: bodyPayload,
        signal: params.options?.signal,
    });

    const contentType = resp.headers.get('content-type') ?? '';
    const isJson = contentType.toLowerCase().includes('json');

    if (!resp.ok) {
        const text = await resp.text().catch(() => '');
        let parsed: unknown = text;
        if (isJson && text) {
            try {
                parsed = JSON.parse(text);
            } catch {
                parsed = text;
            }
        }
        throw new ApiError(resp.status, resp.statusText, text, parsed);
    }

    if (resp.status === 204) {
        return { data: undefined as unknown as T, status: resp.status, headers: resp.headers };
    }
    const text = await resp.text();
    if (!text) {
        return { data: undefined as unknown as T, status: resp.status, headers: resp.headers };
    }
    const data = isJson ? (JSON.parse(text) as T) : (text as unknown as T);
    return { data, status: resp.status, headers: resp.headers };
}
