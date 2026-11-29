"use strict";
/** Generated API client for tag Subjects. */
Object.defineProperty(exports, "__esModule", { value: true });
exports.SubjectsApi = void 0;
const configuration_1 = require("../configuration");
const runtime_1 = require("../runtime");
class SubjectsApi {
    constructor(configuration) {
        this.configuration = configuration ?? new configuration_1.Configuration();
    }
    async listSubjects(options) {
        return (0, runtime_1.executeRequest)(this.configuration, {
            method: "GET",
            path: "/api/v1/subjects",
            options,
        });
    }
    async upsertSubject(subjectUpsert, options) {
        return (0, runtime_1.executeRequest)(this.configuration, {
            method: "POST",
            path: "/api/v1/subjects",
            body: subjectUpsert,
            contentType: "application/json",
            options,
        });
    }
    async getSubject(subjectIdOrKey, options) {
        return (0, runtime_1.executeRequest)(this.configuration, {
            method: "GET",
            path: "/api/v1/subjects/{subjectIdOrKey}",
            pathParams: { "subjectIdOrKey": subjectIdOrKey },
            options,
        });
    }
}
exports.SubjectsApi = SubjectsApi;
