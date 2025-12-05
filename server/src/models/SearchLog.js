import mongoose from 'mongoose';

/**
 * @typedef {Object} SearchLog
 * @property {ObjectId} user - Reference to the User who performed the search
 * @property {String} queryType - Type of search (e.g. 'owner', 'dispute', 'risk', 'mutation', 'transfer', 'other')
 * @property {Object} queryParams - Parameters used for the search (e.g. land ID, mouza, etc.)
 * @property {Boolean} success - Whether the search was successful
 * @property {Object} resultSummary - Summary of the result (e.g. owner name, dispute status)
 * @property {Array<ObjectId>} relatedLandRecords - Array of LandRecord references
 * @property {Array<ObjectId>} relatedDisputes - Array of DisputeCase references
 * @property {String} ip - IP address of the requester
 * @property {String} device - Device info (user-agent, optional)
 * @property {String} location - Geolocation (optional, if available)
 * @property {Date} searchedAt - Timestamp of the search
 * @property {String} status - Status of the log ('success', 'error', 'pending')
 */

const searchLogSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    queryType: {
      type: String,
      enum: ['owner', 'dispute', 'risk', 'mutation', 'transfer', 'other'],
      required: true,
    },
    queryParams: {
      type: mongoose.Schema.Types.Mixed,
      required: true,
    },
    success: {
      type: Boolean,
      default: false,
    },
    resultSummary: {
      type: mongoose.Schema.Types.Mixed,
      default: null,
    },
    relatedLandRecords: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'LandRecord',
      }
    ],
    relatedDisputes: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'DisputeCase',
      }
    ],
    ip: {
      type: String,
      default: null,
    },
    device: {
      type: String,
      default: null,
    },
    location: {
      type: String,
      default: null,
    },
    searchedAt: {
      type: Date,
      default: Date.now,
      index: true,
    },
    status: {
      type: String,
      enum: ['success', 'error', 'pending'],
      default: 'pending',
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

searchLogSchema.index({ user: 1, searchedAt: -1 });
searchLogSchema.index({ queryType: 1 });

const SearchLog = mongoose.model('SearchLog', searchLogSchema);

export default SearchLog;
