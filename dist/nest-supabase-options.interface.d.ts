import type { SupabaseClientOptions } from '@supabase/supabase-js';
/**
 * Options for NestSupabaseModule.
 * Passed to createClient from @supabase/supabase-js.
 * @see https://supabase.com/docs/reference/javascript/initializing
 */
export interface NestSupabaseModuleOptions {
    /**
     * Supabase project URL from the project dashboard.
     */
    supabaseUrl: string;
    /**
     * Supabase anon/public key or service role key from the project dashboard.
     */
    supabaseKey: string;
    /**
     * Optional Supabase client options (e.g. auth, global fetch, schema).
     * @see https://supabase.com/docs/reference/javascript/initializing#options
     */
    options?: SupabaseClientOptions<any>;
}
//# sourceMappingURL=nest-supabase-options.interface.d.ts.map