import { SupabaseClient } from "@supabase/supabase-js";
import type { NestSupabaseModuleOptions } from "./nest-supabase-options.interface";
/**
 * Nest service wrapping the Supabase JavaScript client.
 * Inject NestSupabaseService and use .client or the exposed namespaces for database, auth, storage, functions, and realtime.
 * @see https://supabase.com/docs/reference/javascript/select
 */
export declare class NestSupabaseService {
    readonly client: SupabaseClient;
    constructor(options: NestSupabaseModuleOptions);
    /**
     * Database (Postgres) API: .from(table).select(), .schema(), .rpc(), etc.
     */
    get database(): SupabaseClient;
    /**
     * Auth API: sign in, sign out, session, user management.
     * Typed as the client's auth namespace to avoid exporting SDK-internal types.
     */
    get auth(): SupabaseClient["auth"];
    /**
     * Edge Functions API: invoke serverless functions.
     */
    get functions(): SupabaseClient["functions"];
    /**
     * Realtime API: channels, broadcast, presence, postgres changes.
     */
    get realtime(): SupabaseClient["realtime"];
    /**
     * Storage API: buckets, upload, download, signed URLs.
     */
    get storage(): SupabaseClient["storage"];
    /**
     * Full Supabase client (database, auth, storage, functions, realtime).
     * Use .from('tableName').select() for SELECT queries.
     * @example
     * const { data, error } = await this.client.from('characters').select();
     * const { data } = await this.client.from('users').select('id, name');
     */
    getClient(): SupabaseClient;
}
//# sourceMappingURL=nest-supabase.service.d.ts.map