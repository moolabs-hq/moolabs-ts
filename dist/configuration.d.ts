/**
 * Configuration for generated Moolabs TypeScript API classes.
 */
export interface ConfigurationParameters {
    basePath?: string;
    accessToken?: string | (() => string | Promise<string>);
    apiKey?: string | (() => string | Promise<string>);
    headers?: Record<string, string>;
    fetch?: typeof fetch;
}
export declare class Configuration {
    basePath: string;
    accessToken?: string | (() => string | Promise<string>);
    apiKey?: string | (() => string | Promise<string>);
    headers: Record<string, string>;
    fetch?: typeof fetch;
    constructor(param?: ConfigurationParameters);
    getAuthHeader(): Promise<string | undefined>;
}
