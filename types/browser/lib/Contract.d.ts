import type Terms from "./Terms.js";
import type { ValidateFunction } from "ajv";
/**
 * @import Terms from "./Terms.js"
 * @import {ValidateFunction} from "ajv"
 */
/**
 * Contract represents a successful negotiation between Terms.
 * It handles validation and compatibility checking between what
 * one action provides and what another accepts.
 */
export default class Contract {
    #private;
    /**
     * Negotiates a contract between provider and consumer terms
     *
     * @param {Terms|Record<string, unknown>} providerTerms - What the provider offers (Terms instance or plain definition)
     * @param {Terms|Record<string, unknown>} consumerTerms - What the consumer expects (Terms instance or plain definition)
     * @param {Record<string, any>} options - Configuration options
     * @param {Function} [options.debug] - Debug function
     * @returns {Promise<Contract>} Negotiated contract
     */
    static negotiate(providerTerms: Terms | Record<string, unknown>, consumerTerms: Terms | Record<string, unknown>, { debug }?: Record<string, any>): Promise<Contract>;
    /**
     * Creates a contract from terms with schema validation
     *
     * @param {string} name - Contract identifier
     * @param {Record<string, unknown>} termsDefinition - The terms definition
     * @param {ValidateFunction} [validator] - Optional AJV schema validator function with .errors property
     * @param {Function} [debug] - Debug function
     * @returns {Contract} New contract instance
     */
    static fromTerms(name: string, termsDefinition: Record<string, unknown>, validator?: ValidateFunction, debug?: Function): Contract;
    /**
     * Validates data against this contract
     *
     * @param {Record<string, unknown>} data - Data to validate
     * @returns {boolean} True if valid
     * @throws {Sass} If validation fails or contract not negotiated
     */
    validate(data: Record<string, unknown>): boolean;
    /**
     * Check if contract negotiation was successful
     *
     * @returns {boolean} True if negotiated
     */
    get isNegotiated(): boolean;
    /**
     * Get the provider terms (if any)
     *
     * @returns {Terms|Record<string, unknown>|null} Provider terms
     */
    get providerTerms(): Terms | Record<string, unknown> | null;
    /**
     * Get the consumer terms (if any)
     *
     * @returns {Terms|Record<string, unknown>|null} Consumer terms
     */
    get consumerTerms(): Terms | Record<string, unknown> | null;
    /**
     * Get the contract validator
     *
     * @returns {(data: Record<string, unknown>) => boolean|null} The contract validator function
     */
    get validator(): (data: Record<string, unknown>) => boolean | null;
}
//# sourceMappingURL=Contract.d.ts.map