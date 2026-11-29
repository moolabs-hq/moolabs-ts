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
export declare class ApiError extends Error {
    readonly status: number;
    readonly statusText: string;
    readonly body: string;
    readonly response: {
        status: number;
        data: unknown;
    };
    constructor(status: number, statusText: string, body: string, data?: unknown);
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
export declare function executeRequest<T>(config: Configuration, params: CallParams): Promise<ApiResponse<T>>;
