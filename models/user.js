import mongoose from 'mongoose'

const UsersSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    maxLength: [20, 'Name cannot be longer than 20 characters'],
  },
  class: {
    type: String,
    required: false,
    maxLength: 2,
  },
  isSmart: {
    type: Boolean,
    required: false,
  },
})

UsersSchema.methods.toJSON = function () {
  const { _id, ...users } = this.toObject()

  users.id = _id
  return users
}

const userModel = mongoose.model('User', UsersSchema)
export default userModel
