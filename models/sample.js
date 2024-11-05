import mongoose from 'mongoose'
import moment from 'moment'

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

const formatDate = (date, format = 'YYYY-MM-DD HH:mm:ss') => {
  return moment(date).format(format)
}

SampleSchema.methods.toJSON = function () {
  const { _id, ...sample } = this.toObject()

  sample.saleDate = formatDate(sample.saleDate)
  sample.created_at = formatDate(sample.created_at)
  sample.updated_at = formatDate(sample.updated_at)

  sample.id = _id
  return sample
}

const sampleModel = mongoose.model('Sample', SampleSchema)
export default sampleModel
