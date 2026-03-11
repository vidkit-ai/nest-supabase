import { Module } from '@nestjs/common';
import { NestSupabaseService } from './nest-supabase.service';
import { ConfigurableModuleClass } from './nest-supabase.module-definition';

@Module({
  providers: [NestSupabaseService],
  exports: [NestSupabaseService],
})
export class NestSupabaseModule extends ConfigurableModuleClass {}
