/** Generated API client for tag Subjects. */

import { Configuration } from '../configuration';
import { executeRequest, type ApiResponse, type RequestOptions } from '../runtime';
import type {
    Subject,
    SubjectUpsert,
} from '../models';

export class SubjectsApi {
    protected readonly configuration: Configuration;

    constructor(configuration?: Configuration) {
        this.configuration = configuration ?? new Configuration();
    }

    async listSubjects(options?: RequestOptions): Promise<ApiResponse<Array<Subject>>> {
        return executeRequest<Array<Subject>>(this.configuration, {
            method: "GET",
            path: "/api/v1/subjects",
            options,
        });
    }

    async upsertSubject(subjectUpsert: Array<SubjectUpsert>, options?: RequestOptions): Promise<ApiResponse<Array<Subject>>> {
        return executeRequest<Array<Subject>>(this.configuration, {
            method: "POST",
            path: "/api/v1/subjects",
            body: subjectUpsert,
            contentType: "application/json",
            options,
        });
    }

    async getSubject(subjectIdOrKey: string, options?: RequestOptions): Promise<ApiResponse<Subject>> {
        return executeRequest<Subject>(this.configuration, {
            method: "GET",
            path: "/api/v1/subjects/{subjectIdOrKey}",
            pathParams: { "subjectIdOrKey": subjectIdOrKey },
            options,
        });
    }
}
