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

export class Configuration {
    public basePath: string;
    public accessToken?: string | (() => string | Promise<string>);
    public apiKey?: string | (() => string | Promise<string>);
    public headers: Record<string, string>;
    public fetch?: typeof fetch;

    constructor(param: ConfigurationParameters = {}) {
        this.basePath = (param.basePath ?? 'https://api.moolabs.com').replace(/\/+$/, '');
        this.accessToken = param.accessToken;
        this.apiKey = param.apiKey;
        this.headers = { ...(param.headers ?? {}) };
        this.fetch = param.fetch;
    }

    async getAuthHeader(): Promise<string | undefined> {
        const raw = this.accessToken ?? this.apiKey;
        if (raw === undefined) return undefined;
        const token = typeof raw === 'function' ? await raw() : raw;
        if (!token) return undefined;
        return token.startsWith('Bearer ') ? token : `Bearer ${token}`;
    }
}
