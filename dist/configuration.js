"use strict";
/**
 * Configuration for generated Moolabs TypeScript API classes.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.Configuration = void 0;
class Configuration {
    constructor(param = {}) {
        this.basePath = (param.basePath ?? 'https://api.moolabs.com').replace(/\/+$/, '');
        this.accessToken = param.accessToken;
        this.apiKey = param.apiKey;
        this.headers = { ...(param.headers ?? {}) };
        this.fetch = param.fetch;
    }
    async getAuthHeader() {
        const raw = this.accessToken ?? this.apiKey;
        if (raw === undefined)
            return undefined;
        const token = typeof raw === 'function' ? await raw() : raw;
        if (!token)
            return undefined;
        return token.startsWith('Bearer ') ? token : `Bearer ${token}`;
    }
}
exports.Configuration = Configuration;
