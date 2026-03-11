"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ASYNC_OPTIONS_TYPE = exports.OPTIONS_TYPE = exports.MODULE_OPTIONS_TOKEN = void 0;
__exportStar(require("./nest-supabase.module"), exports);
__exportStar(require("./nest-supabase.service"), exports);
__exportStar(require("./nest-supabase-options.interface"), exports);
var nest_supabase_module_definition_1 = require("./nest-supabase.module-definition");
Object.defineProperty(exports, "MODULE_OPTIONS_TOKEN", { enumerable: true, get: function () { return nest_supabase_module_definition_1.MODULE_OPTIONS_TOKEN; } });
Object.defineProperty(exports, "OPTIONS_TYPE", { enumerable: true, get: function () { return nest_supabase_module_definition_1.OPTIONS_TYPE; } });
Object.defineProperty(exports, "ASYNC_OPTIONS_TYPE", { enumerable: true, get: function () { return nest_supabase_module_definition_1.ASYNC_OPTIONS_TYPE; } });
//# sourceMappingURL=index.js.map