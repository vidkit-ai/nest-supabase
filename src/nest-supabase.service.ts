import { Inject, Injectable } from "@nestjs/common";
import {
  createClient,
  SupabaseClient,
} from "@supabase/supabase-js";
import type { NestSupabaseModuleOptions } from "./nest-supabase-options.interface";
import { MODULE_OPTIONS_TOKEN } from "./nest-supabase.module-definition";

/**
 * Nest service wrapping the Supabase JavaScript client.
 * Inject NestSupabaseService and use .client or the exposed namespaces for database, auth, storage, functions, and realtime.
 * @see https://supabase.com/docs/reference/javascript/select
 */
@Injectable()
export class NestSupabaseService {
  readonly client: SupabaseClient;

  constructor(
    @Inject(MODULE_OPTIONS_TOKEN) options: NestSupabaseModuleOptions,
  ) {
    this.client = createClient(
      options.supabaseUrl,
      options.supabaseKey,
      options.options,
    );
  }

  /**
   * Database (Postgres) API: .from(table).select(), .schema(), .rpc(), etc.
   */
  get database(): SupabaseClient {
    return this.client;
  }

  /**
   * Auth API: sign in, sign out, session, user management.
   * Typed as the client's auth namespace to avoid exporting SDK-internal types.
   */
  get auth(): SupabaseClient["auth"] {
    return this.client.auth;
  }

  /**
   * Edge Functions API: invoke serverless functions.
   */
  get functions(): SupabaseClient["functions"] {
    return this.client.functions;
  }

  /**
   * Realtime API: channels, broadcast, presence, postgres changes.
   */
  get realtime(): SupabaseClient["realtime"] {
    return this.client.realtime;
  }

  /**
   * Storage API: buckets, upload, download, signed URLs.
   */
  get storage(): SupabaseClient["storage"] {
    return this.client.storage;
  }

  /**
   * Full Supabase client (database, auth, storage, functions, realtime).
   * Use .from('tableName').select() for SELECT queries.
   * @example
   * const { data, error } = await this.client.from('characters').select();
   * const { data } = await this.client.from('users').select('id, name');
   */
  getClient(): SupabaseClient {
    return this.client;
  }
}
