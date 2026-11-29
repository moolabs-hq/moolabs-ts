/** Generated API client for tag Subjects. */
import { Configuration } from '../configuration';
import { type ApiResponse, type RequestOptions } from '../runtime';
import type { Subject, SubjectUpsert } from '../models';
export declare class SubjectsApi {
    protected readonly configuration: Configuration;
    constructor(configuration?: Configuration);
    listSubjects(options?: RequestOptions): Promise<ApiResponse<Array<Subject>>>;
    upsertSubject(subjectUpsert: Array<SubjectUpsert>, options?: RequestOptions): Promise<ApiResponse<Array<Subject>>>;
    getSubject(subjectIdOrKey: string, options?: RequestOptions): Promise<ApiResponse<Subject>>;
}
