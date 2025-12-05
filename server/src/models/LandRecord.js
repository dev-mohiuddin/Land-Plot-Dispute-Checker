import mongoose from 'mongoose'

/**
 * @typedef {Object} LandRecord
 * @property {ObjectId} owner - Reference to the User who owns the land
 * @property {String} khatianNo - Khatian number (unique land record)
 * @property {String} dagNo - Dag number (plot number)
 * @property {String} mouza - Mouza name/code
 * @property {String} district - District name
 * @property {String} upazila - Upazila name
 * @property {String} landType - Type of land (e.g. agricultural, residential)
 * @property {Number} area - Area in decimals
 * @property {Date} registrationDate - Date of registration
 * @property {Date} mutationDate - Date of last mutation
 * @property {String} mutationStatus - Mutation status (e.g. 'mutated', 'pending')
 * @property {Array<ObjectId>} disputes - References to DisputeCase documents
 * @property {Array<ObjectId>} history - References to SearchLog documents
 * @property {String} status - Current status ('active', 'disputed', 'transferred')
 * @property {Date} createdAt
 * @property {Date} updatedAt
 */

const landRecordSchema = new mongoose.Schema(
  {
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true
    },
    khatianNo: {
      type: String,
      required: true,
      trim: true,
      index: true
    },
    dagNo: {
      type: String,
      required: true,
      trim: true,
      index: true
    },
    mouza: {
      type: String,
      required: true,
      trim: true
    },
    district: {
      type: String,
      required: true,
      trim: true
    },
    upazila: {
      type: String,
      required: true,
      trim: true
    },
    landType: {
      type: String,
      enum: ['agricultural', 'residential', 'commercial', 'other'],
      default: 'other'
    },
    area: {
      type: Number,
      required: true
    },
    registrationDate: {
      type: Date,
      default: null
    },
    mutationDate: {
      type: Date,
      default: null
    },
    mutationStatus: {
      type: String,
      enum: ['mutated', 'pending', 'not_mutated'],
      default: 'not_mutated'
    },
    disputes: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'DisputeCase'
      }
    ],
    history: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'SearchLog'
      }
    ],
    status: {
      type: String,
      enum: ['active', 'disputed', 'transferred'],
      default: 'active'
    }
  },
  {
    timestamps: true,
    versionKey: false
  }
)

landRecordSchema.index({ khatianNo: 1, dagNo: 1, mouza: 1 })

const LandRecord = mongoose.model('LandRecord', landRecordSchema)

export default LandRecord
