import mongoose from 'mongoose';

/**
 * @typedef {Object} DisputeCase
 * @property {ObjectId} landRecord - Reference to the LandRecord involved in the dispute
 * @property {Array<ObjectId>} parties - Array of User references (all parties involved)
 * @property {String} caseNumber - Unique case number from government/court
 * @property {String} status - Status of the dispute ('open', 'closed', 'pending', 'resolved', 'dismissed')
 * @property {String} type - Type of dispute ('ownership', 'boundary', 'inheritance', 'fraud', etc.)
 * @property {String} court - Name of the court or authority
 * @property {Date} filedAt - Date the dispute was filed
 * @property {Date} resolvedAt - Date the dispute was resolved (if any)
 * @property {String} summary - Short summary/description of the dispute
 * @property {Array<ObjectId>} relatedSearchLogs - Array of SearchLog references
 * @property {Array<Object>} updates - Timeline of updates/actions on the case
 * @property {Date} createdAt - Timestamp
 * @property {Date} updatedAt - Timestamp
 */

const disputeCaseSchema = new mongoose.Schema(
  {
    landRecord: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'LandRecord',
      required: true,
      index: true
    },
    parties: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
      }
    ],
    caseNumber: {
      type: String,
      required: true,
      unique: true,
      trim: true
    },
    status: {
      type: String,
      enum: ['open', 'closed', 'pending', 'resolved', 'dismissed'],
      default: 'open',
      index: true
    },
    type: {
      type: String,
      enum: ['ownership', 'boundary', 'inheritance', 'fraud', 'other'],
      default: 'other'
    },
    court: {
      type: String,
      default: null,
      trim: true
    },
    filedAt: {
      type: Date,
      required: true,
      default: Date.now
    },
    resolvedAt: {
      type: Date,
      default: null
    },
    summary: {
      type: String,
      maxlength: 1000,
      trim: true
    },
    relatedSearchLogs: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'SearchLog'
      }
    ],
    updates: [
      {
        date: { type: Date, default: Date.now },
        action: { type: String, required: true },
        by: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        note: { type: String, trim: true }
      }
    ]
  },
  {
    timestamps: true,
    versionKey: false
  }
);

disputeCaseSchema.index({ landRecord: 1, status: 1 });

disputeCaseSchema.index({ caseNumber: 1 });

const DisputeCase = mongoose.model('DisputeCase', disputeCaseSchema);

export default DisputeCase;
