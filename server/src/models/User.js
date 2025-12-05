import mongoose from 'mongoose'

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 100
    },
    phone: {
      type: String,
      unique: true,
      sparse: true,
      trim: true,
      match: /^01[3-9]\d{8}$/
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      unique: true,
      sparse: true
    },
    password: {
      type: String,
      required: function () {
        return this.provider === 'email'
      },
      select: false
    },
    provider: {
      type: String,
      enum: ['email', 'google'],
      default: 'email'
    },
    googleId: {
      type: String,
      select: false,
      default: null
    },
    role: {
      type: String,
      enum: ['user', 'admin'],
      default: 'user'
    },
    searchHistory: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'SearchLog'
      }
    ],
    status: {
      type: String,
      enum: ['active', 'inactive', 'banned', 'pending'],
      default: 'active'
    },
    lastLogin: {
      type: Date,
      default: null
    },
    profile: {
      avatar: { type: String, default: null },
      address: { type: String, default: null },
      nid: { type: String, default: null }
    },
    isVerified: {
      type: Boolean,
      default: false
    }
  },
  {
    timestamps: true,
    versionKey: false
  }
)

userSchema.index({ phone: 1 })
userSchema.index({ email: 1 })
userSchema.index({ googleId: 1 })

userSchema.pre('save', async function (next) {
  if (!this.password || !this.isModified('password')) return next()
  try {
    const bcryptUtil = await import('#utils/bcryptUtil.js')
    this.password = await bcryptUtil.hashPassword(this.password)
    next()
  } catch (err) {
    next(err)
  }
})

const User = mongoose.model('User', userSchema)

export default User
