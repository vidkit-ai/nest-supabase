"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.NestSupabaseService = void 0;
const common_1 = require("@nestjs/common");
const supabase_js_1 = require("@supabase/supabase-js");
const nest_supabase_module_definition_1 = require("./nest-supabase.module-definition");
/**
 * Nest service wrapping the Supabase JavaScript client.
 * Inject NestSupabaseService and use .client or the exposed namespaces for database, auth, storage, functions, and realtime.
 * @see https://supabase.com/docs/reference/javascript/select
 */
let NestSupabaseService = class NestSupabaseService {
    constructor(options) {
        this.client = (0, supabase_js_1.createClient)(options.supabaseUrl, options.supabaseKey, options.options);
    }
    /**
     * Database (Postgres) API: .from(table).select(), .schema(), .rpc(), etc.
     */
    get database() {
        return this.client;
    }
    /**
     * Auth API: sign in, sign out, session, user management.
     * Typed as the client's auth namespace to avoid exporting SDK-internal types.
     */
    get auth() {
        return this.client.auth;
    }
    /**
     * Edge Functions API: invoke serverless functions.
     */
    get functions() {
        return this.client.functions;
    }
    /**
     * Realtime API: channels, broadcast, presence, postgres changes.
     */
    get realtime() {
        return this.client.realtime;
    }
    /**
     * Storage API: buckets, upload, download, signed URLs.
     */
    get storage() {
        return this.client.storage;
    }
    /**
     * Full Supabase client (database, auth, storage, functions, realtime).
     * Use .from('tableName').select() for SELECT queries.
     * @example
     * const { data, error } = await this.client.from('characters').select();
     * const { data } = await this.client.from('users').select('id, name');
     */
    getClient() {
        return this.client;
    }
};
exports.NestSupabaseService = NestSupabaseService;
exports.NestSupabaseService = NestSupabaseService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(nest_supabase_module_definition_1.MODULE_OPTIONS_TOKEN)),
    __metadata("design:paramtypes", [Object])
], NestSupabaseService);
//# sourceMappingURL=nest-supabase.service.js.map