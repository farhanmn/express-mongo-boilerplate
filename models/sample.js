import mongoose from 'mongoose'

const SampleSchema = new mongoose.Schema(
  {
    saleDate: {
      type: Date,
      required: false,
    },
    items: {
      type: Array,
      required: false,
    },
    storeLocation: {
      type: String,
      required: true,
    },
    customer: {
      type: Object,
    },
    couponUsed: {
      type: Boolean,
      required: true,
    },
    purchaseMethod: {
      type: String,
      default: 'Online',
      enum: ['Online', 'Phone', 'In store'],
    },
    created_at: {
      type: Date,
      default: Date.now,
    },
    updated_at: {
      type: Date,
      default: Date.now,
    },
  },
  { collection: 'sample' }
)

SampleSchema.pre('save', async function (next) {
  try {
    const currentDate = new Date()
    this.updated_at = currentDate

    if (!this.created_at) {
      this.created_at = currentDate
    }

    next()
  } catch (err) {
    next(err)
  }
})

const sampleModel = mongoose.model('Sample', SampleSchema)
export default sampleModel
