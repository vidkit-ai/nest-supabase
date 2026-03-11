export * from './nest-supabase.module';
export * from './nest-supabase.service';
export * from './nest-supabase-options.interface';
export {
  MODULE_OPTIONS_TOKEN,
  OPTIONS_TYPE,
  ASYNC_OPTIONS_TYPE,
} from './nest-supabase.module-definition';

// Re-export Supabase client types for consumers (e.g. typing .from().select())
export type { SupabaseClient } from '@supabase/supabase-js';
