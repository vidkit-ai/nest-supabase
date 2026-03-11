# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [1.0.0] - 2026-03-10

### Added

- NestJS dynamic module for [Supabase](https://supabase.com) using [@supabase/supabase-js](https://www.npmjs.com/package/@supabase/supabase-js)
- `NestSupabaseModule.forRoot()` and `NestSupabaseModule.forRootAsync()` via ConfigurableModuleBuilder
- `NestSupabaseService` with injectable Supabase client (`client` / `getClient()`)
- Full [JavaScript select API](https://supabase.com/docs/reference/javascript/select): `.from(table).select()`, filters, modifiers, relations
- Optional `isGlobal` module registration
- Options: `supabaseUrl`, `supabaseKey`, optional `options` (SupabaseClientOptions)

[Unreleased]: https://github.com/vidkit-ai/nest-supabase/compare/v1.0.0...HEAD
[1.0.0]: https://github.com/vidkit-ai/nest-supabase/releases/tag/v1.0.0
