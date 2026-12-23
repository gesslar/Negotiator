import {Data, FileObject, Sass, Valid} from "@gesslar/toolkit"
import {Terms as BrowserTerms} from "../../browser/index.js"

/**
 * @import {DirectoryObject} from "@gesslar/toolkit"
 */

const refex = /^ref:\/\/(?<file>.*)$/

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
  static async parse(termsData, directoryObject) {
    if(Data.isType(termsData, "String")) {
      const {file} = refex.exec(termsData)?.groups ?? {}

      if(file) {
        if(!directoryObject) {
          throw Sass.new("DirectoryObject is required when using file references (ref://)")
        }

        Valid.type(directoryObject, "DirectoryObject")

        const fo = new FileObject(file, directoryObject)

        termsData = await fo.loadData()
      }
    }

    return super.parse(termsData)
  }
}
