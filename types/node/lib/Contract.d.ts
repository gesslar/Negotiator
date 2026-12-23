import { Contract as BrowserContract } from "../../browser/index.js";
import type Terms from "./Terms.js";
/**
 * @import Terms from "./Terms.js"
 */
/**
 * Node-enhanced Contract with file reference support.
 * Extends the browser version to allow node-specific preprocessing
 * (e.g., resolving ref:// file schemas) before negotiation.
 */
export default class Contract extends BrowserContract {
    /**
     * Negotiates a contract between provider and consumer terms.
     * Node version — override point for file-based schema resolution.
     *
     * @param {Terms|Record<string, unknown>} providerTerms - What the provider offers (Terms instance or plain definition)
     * @param {Terms|Record<string, unknown>} consumerTerms - What the consumer expects (Terms instance or plain definition)
     * @param {Record<string, any>} options - Configuration options
     * @param {Function} [options.debug] - Debug function
     * @returns {Promise<Contract>} Negotiated contract
     */
    static negotiate(providerTerms: Terms | Record<string, unknown>, consumerTerms: Terms | Record<string, unknown>, { debug }?: Record<string, any>): Promise<Contract>;
}
//# sourceMappingURL=Contract.d.ts.map