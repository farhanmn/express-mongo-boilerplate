import Sample from '#models/sample.js'
import User from '#models/user.js'

class sampleServices {
  static async getAll() {
    try {
      const sample = await Sample.find().limit(5)
      return sample
    } catch (error) {
      throw new Error('Error fetching sample: ' + error.message)
    }
  }

  static async getUsers() {
    try {
      const users = await User.find()
      return users
    } catch (error) {
      throw new Error('Error fetching users: ' + error.message)
    }
  }

  static async createUser(data) {
    try {
      const user = await User.create(data)
      return user
    } catch (error) {
      throw new Error('Error creating user: ' + error.message)
    }
  }
}

export default sampleServices
