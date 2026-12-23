import { Terms as BrowserTerms } from "../../browser/index.js";
import type { DirectoryObject } from "@gesslar/toolkit";
/**
 * Node-enhanced Terms with file reference support.
 * Extends the browser version with ref:// file loading capabilities and uses Node Sass for errors.
 */
export default class Terms extends BrowserTerms {
    /**
     * Parses terms data, handling file references
     *
     * @param {string|Record<string, unknown>} termsData - Terms data or reference
     * @param {DirectoryObject} [directoryObject] - Directory context for file resolution
     * @returns {Promise<Record<string, unknown>>} Parsed terms data
     */
    static parse(termsData: string | Record<string, unknown>, directoryObject?: DirectoryObject): Promise<Record<string, unknown>>;
}
//# sourceMappingURL=Terms.d.ts.map