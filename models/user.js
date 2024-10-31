import mongoose from 'mongoose'

const UsersSchema = new mongoose.Schema({
  name: {
    type: String,
    required: false,
  },
  class: {
    type: String,
    required: false,
  },
  isSmart: {
    type: Boolean,
    required: false,
  },
})

const userModel = mongoose.model('User', UsersSchema)
export default userModel
